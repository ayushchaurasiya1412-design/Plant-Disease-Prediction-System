from typing import Optional
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, status, Request
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.prediction import PredictionHistory
from app.schemas.prediction import PredictionResult
from app.routers.auth import get_optional_user
from app.utils.image_processing import validate_image_file, process_image, save_uploaded_image, validate_tomato_leaf_image
from app.services.model_service import get_model_service
from app.core.config import settings

router = APIRouter(prefix="/predict", tags=["Plant Disease Prediction"])

@router.post("", response_model=PredictionResult)
async def predict_plant_disease(
    request: Request,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user)
):
    """
    Accepts plant leaf image, validates that it is a tomato leaf,
    processes through CNN model if valid, saves record in database history,
    and returns detailed disease diagnosis.
    Rejects non-leaf and non-tomato images cleanly.
    """
    # 1. Validate MIME type
    validate_image_file(file)

    # 2. Read bytes and check file size (Max 10 MB)
    image_bytes = await file.read()
    if len(image_bytes) == 0:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Uploaded file is empty.")
    if len(image_bytes) > settings.MAX_IMAGE_SIZE_MB * 1024 * 1024:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Image size exceeds the maximum limit of {settings.MAX_IMAGE_SIZE_MB}MB."
        )

    # 3. Preprocess image into (1, 160, 160, 3) raw RGB array & Pillow Image
    img_tensor, pil_img = process_image(image_bytes)

    # 4. Save uploaded image to disk for static preview
    saved_filename = save_uploaded_image(pil_img, file.filename or "leaf.jpg")
    base_url = str(request.base_url).rstrip("/")
    image_url = f"{base_url}/uploads/{saved_filename}"

    # 5. Tomato Leaf Biometric & Color Validation
    is_valid_leaf, reason_en, reason_hi, details = validate_tomato_leaf_image(pil_img)
    if not is_valid_leaf:
        # Rejection: Do NOT save to database history, return structured rejection
        return PredictionResult(
            predicted_index=-1,
            predicted_class="Scan Rejected (Not a Tomato Leaf)",
            folder_name="rejected",
            disease_type="Invalid Scan",
            is_healthy=False,
            confidence_score=0.0,
            raw_confidence=0.0,
            description="The uploaded image was rejected because it does not appear to be a tomato leaf. This diagnostic system only accepts tomato plant leaves.",
            symptoms=[],
            prevention=[
                "Scan only genuine tomato leaves (healthy or diseased).",
                "Ensure the leaf is in clear focus with good lighting.",
                "Avoid capturing human faces, hands, clothes, or non-plant objects.",
                "Place the leaf against a plain or natural garden background."
            ],
            hindi_name="स्कैन अस्वीकृत (टमाटर की पत्ती नहीं है)",
            hindi_description="अपलोड की गई फोटो को अस्वीकार कर दिया गया है क्योंकि यह टमाटर की पत्ती नहीं है। यह प्रणाली केवल टमाटर की पत्तियों की बीमारी जांचने के लिए है।",
            hindi_symptoms=[],
            hindi_prevention=[
                "केवल टमाटर के पौधे की पत्ती की फोटो अपलोड करें।",
                "पत्ती को अच्छी रोशनी में और कैमरे के फोकस में रखें।",
                "फोटो में चेहरे, हाथ, कपड़े या अन्य वस्तुएं न लाएं।",
                "साफ पृष्ठभूमि या प्राकृतिक बगीचे में पत्ती की फोटो लें।"
            ],
            all_predictions=[],
            image_url=image_url,
            disclaimer="Only tomato leaves are supported for disease classification.",
            is_valid_tomato_leaf=False,
            status="rejected",
            rejection_reason=reason_en,
            rejection_reason_hi=reason_hi,
            guidance=[
                "Ensure you photograph a tomato leaf.",
                "Center the leaf in the frame so leaf details are sharp.",
                "Ensure sufficient natural or artificial lighting."
            ],
            hindi_guidance=[
                "सुनिश्चित करें कि आप टमाटर की पत्ती की फोटो ले रहे हैं।",
                "पत्ती को फ्रेम के केंद्र में रखें ताकि नसें और धब्बे स्पष्ट दिखें।",
                "पर्याप्त प्राकृतिक या कृत्रिम रोशनी सुनिश्चित करें।"
            ]
        )

    # 6. Run CNN Model Inference
    model_service = get_model_service()
    prediction_data = model_service.predict(img_tensor)

    raw_conf = float(prediction_data.get("raw_confidence", 0.0))
    energy = float(prediction_data.get("energy", 0.0))
    feat_norm = float(prediction_data.get("feat_norm", 0.0))

    # 7. Confidence & Out-Of-Distribution (OOD) Check for Non-Tomato Leaves
    # In-distribution tomato leaves have: raw_conf >= 0.50, energy <= -5.5, feat_norm >= 18.0
    if raw_conf < 0.50 or energy > -5.5 or feat_norm < 18.0:
        # Rejection: Other plant leaf species detected
        return PredictionResult(
            predicted_index=-1,
            predicted_class="Scan Rejected (Non-Tomato Leaf)",
            folder_name="rejected",
            disease_type="Invalid Scan",
            is_healthy=False,
            confidence_score=0.0,
            raw_confidence=raw_conf,
            description="The uploaded image appears to be from another plant species (not a tomato leaf). This system is strictly calibrated to analyze Tomato leaves only.",
            symptoms=[],
            prevention=[
                "Upload photos of genuine Tomato plant leaves only.",
                "Other plant leaves (such as mango, potato, apple, banana, papaya, rose, etc.) are strictly not supported.",
                "Ensure sharp focus on tomato leaflets with good natural lighting."
            ],
            hindi_name="स्कैन अस्वीकृत (गैर-टमाटर पत्ती)",
            hindi_description="अपलोड की गई फोटो किसी अन्य पौधे की पत्ती प्रतीत होती है (टमाटर की पत्ती नहीं है)। यह AI सिस्टम केवल टमाटर की पत्तियों के रोगों की जांच के लिए है।",
            hindi_symptoms=[],
            hindi_prevention=[
                "केवल टमाटर के पौधे की पत्ती की फोटो अपलोड करें।",
                "अन्य पौधों की पत्तियां (जैसे आम, आलू, सेब, केला, पपीता, गुलाब आदि) समर्थित नहीं हैं।",
                "टमाटर की पत्ती पर स्पष्ट फोकस और अच्छी रोशनी रखें।"
            ],
            all_predictions=[],
            image_url=image_url,
            disclaimer="Only tomato leaves can be analyzed. Other plant species are automatically rejected.",
            is_valid_tomato_leaf=False,
            status="rejected",
            rejection_reason="Non-Tomato leaf detected. The uploaded leaf belongs to another plant species (e.g. mango, potato, apple, banana, etc.). Only tomato leaves are accepted.",
            rejection_reason_hi="गैर-टमाटर पत्ती पहचानी गई। अपलोड की गई फोटो किसी अन्य पौधे की पत्ती (जैसे आम, आलू, सेब, केला आदि) है। केवल टमाटर की पत्ती की फोटो अपलोड करें।",
            guidance=[
                "Ensure you photograph a tomato leaf.",
                "Other plant species are automatically rejected to maintain diagnostic integrity.",
                "Center the leaf in the frame with leaf veins and spots in sharp focus."
            ],
            hindi_guidance=[
                "सुनिश्चित करें कि फोटो केवल टमाटर के पौधे की पत्ती की हो।",
                "गलत रिपोर्ट से बचने के लिए अन्य पौधों की पत्तियों को अस्वीकार कर दिया जाता है।",
                "पत्ती को फ्रेम के केंद्र में रखें और अच्छी रोशनी में फोटो लें।"
            ]
        )

    # 8. Persist Valid Prediction to Database PredictionHistory
    history_entry = PredictionHistory(
        user_id=current_user.id if current_user else None,
        image_filename=saved_filename,
        predicted_disease=prediction_data["predicted_class"],
        disease_type=prediction_data["disease_type"],
        confidence_score=prediction_data["confidence_score"],
        is_healthy=prediction_data["is_healthy"]
    )
    db.add(history_entry)
    db.commit()

    prediction_data["image_url"] = image_url
    prediction_data["is_valid_tomato_leaf"] = True
    prediction_data["status"] = "success"
    return PredictionResult(**prediction_data)
