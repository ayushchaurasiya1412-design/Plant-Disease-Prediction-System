import io
import uuid
from pathlib import Path
from PIL import Image
import numpy as np
from fastapi import UploadFile, HTTPException, status
from app.core.config import settings

TARGET_IMAGE_SIZE = (160, 160)

def validate_image_file(file: UploadFile) -> None:
    """Check MIME type and basic file validation."""
    if file.content_type not in settings.ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid file type '{file.content_type}'. Allowed types: {', '.join(settings.ALLOWED_IMAGE_TYPES)}"
        )

def process_image(image_bytes: bytes) -> tuple[np.ndarray, Image.Image]:
    """
    Validates, loads, and preprocesses image bytes for CNN model.
    Important: The trained model best_cnn.keras contains an internal
    Rescaling(1/255.0) layer, so pixel values must remain in [0, 255] float32.
    """
    try:
        img = Image.open(io.BytesIO(image_bytes))
        img.verify() # Verify file integrity
        # Re-open after verify as per Pillow specification
        img = Image.open(io.BytesIO(image_bytes))
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is corrupted or not a valid image."
        )

    # Convert to RGB (handles RGBA, grayscale, CMYK, etc.)
    if img.mode != "RGB":
        img = img.convert("RGB")

    # Resize to model input dimensions (160x160) using Bilinear interpolation
    resized_img = img.resize(TARGET_IMAGE_SIZE, Image.Resampling.BILINEAR)

    # Convert to float32 NumPy array with shape (1, 160, 160, 3)
    # RAW pixels in [0, 255] range as model's Rescaling layer will divide by 255 internally!
    img_array = np.array(resized_img, dtype=np.float32)
    img_tensor = np.expand_dims(img_array, axis=0)

    return img_tensor, img

def validate_tomato_leaf_image(pil_img: Image.Image) -> tuple[bool, str, str, dict]:
    """
    Validates whether an image contains a plausible tomato leaf.
    Rejects:
    - Extremely low resolution images
    - Empty, solid colors, or blank documents/paper
    - Human faces, hands, or prominent skin tones
    - Predominantly non-plant images (blue sky, vehicles, artificial objects)
    - Images with no plant leaf foliage pixels
    
    Returns (is_valid, reason_en, reason_hi, details).
    """
    w, h = pil_img.size
    if w < 50 or h < 50:
        return (
            False,
            "Image resolution is too low. Please upload a clear photo of a tomato leaf.",
            "फोटो का आकार बहुत छोटा है। कृपया टमाटर की पत्ती की स्पष्ट फोटो अपलोड करें।",
            {"w": w, "h": h}
        )

    # Resize for uniform biometric color evaluation
    img_eval = pil_img.resize(TARGET_IMAGE_SIZE, Image.Resampling.BILINEAR)
    rgb = np.array(img_eval, dtype=np.float32)
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]

    # 1. Variance / Flatness check (detects solid colors, blank screens, plain paper)
    color_std = float(np.std(rgb))
    if color_std < 12.0:
        return (
            False,
            "Image appears blank, flat, or solid color. Please upload a clear photo of a tomato leaf.",
            "फोटो खाली या एक ही रंग की दिख रही है। कृपया टमाटर की पत्ती की स्पष्ट फोटो अपलोड करें।",
            {"color_std": round(color_std, 2)}
        )

    # Normalized RGB in [0, 1]
    r_n, g_n, b_n = r / 255.0, g / 255.0, b / 255.0
    cmax = np.maximum(np.maximum(r_n, g_n), b_n)
    cmin = np.minimum(np.minimum(r_n, g_n), b_n)
    delta = cmax - cmin + 1e-7

    # Hue in degrees [0, 360]
    hue = np.zeros_like(cmax)
    mask_r = (cmax == r_n)
    mask_g = (cmax == g_n)
    mask_b = (cmax == b_n)
    hue[mask_r] = (60 * ((g_n[mask_r] - b_n[mask_r]) / delta[mask_r]) + 360) % 360
    hue[mask_g] = (60 * ((b_n[mask_g] - r_n[mask_g]) / delta[mask_g]) + 120) % 360
    hue[mask_b] = (60 * ((r_n[mask_b] - g_n[mask_b]) / delta[mask_b]) + 240) % 360

    sat = np.zeros_like(cmax)
    sat[cmax > 0] = delta[cmax > 0] / cmax[cmax > 0]
    val = cmax

    total_pixels = TARGET_IMAGE_SIZE[0] * TARGET_IMAGE_SIZE[1]

    # Background mask: pure white/light grey or pure black
    bg_mask = ((val > 0.88) & (sat < 0.14)) | (val < 0.08)
    fg_mask = ~bg_mask
    fg_count = int(np.sum(fg_mask))

    # 2. Human skin detection (face / selfie / hands)
    skin_mask = (
        (r > 95) & (g > 40) & (b > 20) &
        ((cmax * 255 - cmin * 255) > 15) &
        (np.abs(r - g) > 15) &
        (r > g) & (g > b) &
        ((hue <= 28) | (hue >= 335))
    )
    skin_pct = float((np.sum(skin_mask) / total_pixels) * 100)
    if skin_pct > 30.0:
        return (
            False,
            "Human face or skin detected. Only tomato leaf images are accepted for disease diagnosis.",
            "फोटो में चेहरा या त्वचा पहचानी गई है। केवल टमाटर की पत्ती की फोटो स्वीकार्य है।",
            {"skin_pct": round(skin_pct, 1)}
        )

    # 3. Predominantly blue / non-plant (sky, clothes, vehicle, blue room)
    blue_mask = (hue >= 185) & (hue <= 265) & (sat >= 0.20) & (val >= 0.15)
    blue_pct = float((np.sum(blue_mask) / total_pixels) * 100)
    if blue_pct > 25.0:
        return (
            False,
            "Non-plant image detected (predominantly blue/sky). Please upload a tomato leaf image.",
            "गैर-पौधे वाली फोटो पहचानी गई (नीला रंग/आसमान)। कृपया केवल टमाटर की पत्ती की फोटो अपलोड करें।",
            {"blue_pct": round(blue_pct, 1)}
        )

    # 4. Plant foliage detection (chlorophyll green, chlorotic leaf yellow, necrotic brown spots)
    green_leaf = (hue >= 35) & (hue <= 175) & (sat >= 0.08) & (val >= 0.08) & (g >= r * 0.80) & (g >= b * 0.95)
    yellow_leaf = (hue >= 22) & (hue < 35) & (sat >= 0.15) & (val >= 0.18) & (g >= b * 1.1) & ~skin_mask
    brown_leaf = (hue >= 10) & (hue < 35) & (sat >= 0.10) & (val >= 0.08) & (val <= 0.70) & (g >= (b - 8)) & ~skin_mask

    foliage_mask = green_leaf | yellow_leaf | brown_leaf
    foliage_total_pct = float((np.sum(foliage_mask) / total_pixels) * 100)
    foliage_fg_pct = float((np.sum(foliage_mask & fg_mask) / (fg_count + 1e-7)) * 100) if fg_count > 0 else 0.0

    if foliage_total_pct < 10.0 and foliage_fg_pct < 20.0:
        return (
            False,
            "No plant foliage detected. Please upload a clear photo of a tomato leaf.",
            "फोटो में पौधे की पत्ती नहीं मिली। कृपया टमाटर की पत्ती की स्पष्ट और सीधी फोटो अपलोड करें।",
            {"foliage_pct": round(foliage_total_pct, 1), "fg_foliage_pct": round(foliage_fg_pct, 1)}
        )

    # 5. Glossy / Waxy Cuticle Check (Rejects waxy leaves like Mango, Citrus, Ficus, Guava, Rubber)
    # Waxy leaves reflect sharp specular highlights on the leaf surface (glare spots)
    bg = ((val > 0.88) & (sat < 0.14)) | (val < 0.08)
    glare = (val > 0.92) & (sat < 0.12) & ~bg
    foliage_count = int(np.sum(foliage_mask))
    glare_pct = float((np.sum(glare) / max(foliage_count, 1)) * 100)
    if glare_pct > 12.0:
        return (
            False,
            "Glossy or waxy non-tomato leaf detected (e.g. mango, citrus, ficus). Only tomato leaves are accepted.",
            "चमकदार या मोमी गैर-टमाटर पत्ती (जैसे आम, नींबू, अमरूद) पहचानी गई है। केवल टमाटर की पत्ती मान्य है।",
            {"glare_pct": round(glare_pct, 1)}
        )

    # 6. Leaf Aspect Ratio / Ribbon Blade Check (Rejects Banana, Corn, Grass, Sugarcane, Bamboo)
    y_indices, x_indices = np.where(foliage_mask)
    if len(y_indices) > 50:
        h_span = int(np.max(y_indices) - np.min(y_indices) + 1)
        w_span = int(np.max(x_indices) - np.min(x_indices) + 1)
        aspect = max(h_span, w_span) / max(min(h_span, w_span), 1)
        if aspect > 4.0:
            return (
                False,
                "Elongated ribbon/blade leaf detected (e.g. banana, corn, grass, sugarcane). Please upload a tomato leaf.",
                "लंबी पत्ती (जैसे केला, मक्का, घास या गन्ना) पहचानी गई है। केवल टमाटर की पत्ती की फोटो अपलोड करें।",
                {"aspect_ratio": round(float(aspect), 2)}
            )

    return (
        True,
        "Valid leaf image",
        "मान्य पत्ती",
        {"foliage_pct": round(foliage_total_pct, 1), "color_std": round(color_std, 1)}
    )

def save_uploaded_image(img: Image.Image, original_filename: str) -> str:
    """Saves the image to the uploads directory with a unique filename."""
    extension = Path(original_filename).suffix.lower()
    if extension not in [".jpg", ".jpeg", ".png", ".webp"]:
        extension = ".jpg"
    unique_filename = f"{uuid.uuid4().hex}{extension}"
    save_path = settings.UPLOAD_DIR / unique_filename
    img.save(save_path, quality=90)
    return unique_filename
