from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter(prefix="/chat", tags=["AI Plant Doctor Chat"])

class ChatRequest(BaseModel):
    message: str
    disease_context: Optional[str] = None
    language: Optional[str] = "en"   # "en" or "hi"

class ChatResponse(BaseModel):
    reply: str
    suggested_actions: List[str] = []

# ─────────────────────────────────────────────────────────────────────────────
# Agronomist knowledge base — each topic has EN + HI reply and actions
# ─────────────────────────────────────────────────────────────────────────────
AGRI_KNOWLEDGE = {
    "early_blight": {
        "keywords": ["early blight", "bullseye", "dark spots", "alternaria",
                     "अर्ली ब्लाइट", "काले धब्बे", "पुराने पत्ते"],
        "reply_en": (
            "Early Blight (Alternaria solani) causes brown bullseye-pattern lesions on older leaves. "
            "It thrives in warm, humid conditions (24–29°C). Remove infected leaves immediately, "
            "ensure good airflow, and apply copper-based fungicide (Mancozeb 75% WP at 2.5g/L)."
        ),
        "reply_hi": (
            "अर्ली ब्लाइट (Alternaria solani) पुराने पत्तों पर भूरे गोल धब्बे बनाता है। "
            "यह गर्म, नम मौसम (24–29°C) में फैलता है। संक्रमित पत्तियाँ तुरंत हटाएं, "
            "हवा के लिए पौधों में दूरी रखें और Mancozeb 75% WP (2.5 ग्राम प्रति लीटर) का छिड़काव करें।"
        ),
        "actions_en": [
            "Remove and destroy infected lower leaves; never compost them.",
            "Apply Mancozeb 75% WP (2.5 g/L water) every 7–10 days starting at first sign.",
            "Mulch the soil around plants to stop soil-splash spore spread.",
            "Avoid overhead irrigation — use drip irrigation at the soil level."
        ],
        "actions_hi": [
            "संक्रमित निचली पत्तियाँ तोड़कर नष्ट करें — कभी खाद में न डालें।",
            "Mancozeb 75% WP (2.5 ग्राम/लीटर पानी) हर 7–10 दिन पर छिड़कें।",
            "मिट्टी पर मल्च करें ताकि बारिश से फंगस न फैले।",
            "ऊपर से पानी न दें — ड्रिप सिंचाई का उपयोग करें।"
        ]
    },

    "late_blight": {
        "keywords": ["late blight", "phytophthora", "water lesion", "brown patches",
                     "लेट ब्लाइट", "पानी के दाग", "फाइटोफ्थोरा"],
        "reply_en": (
            "Late Blight (Phytophthora infestans) is a fast-spreading water mold causing large oily "
            "gray-green patches that turn brown overnight. It can destroy an entire crop in days. "
            "Act immediately with systemic fungicides like Metalaxyl + Mancozeb."
        ),
        "reply_hi": (
            "लेट ब्लाइट (Phytophthora infestans) एक तेज़ी से फैलने वाला जल-फफूंद है जो पत्तियों पर "
            "बड़े तैलीय, हरे-भूरे धब्बे बनाता है। यह 2-3 दिन में पूरी फसल बर्बाद कर सकता है। "
            "Metalaxyl + Mancozeb कवकनाशी का तुरंत उपयोग करें।"
        ),
        "actions_en": [
            "Immediately isolate or remove severely infected plants to stop spread.",
            "Apply Metalaxyl + Mancozeb (Ridomil Gold MZ) 2.5g/L water as a foliar spray.",
            "Spray copper oxychloride (3g/L) as a protective preventive measure.",
            "Avoid working in wet fields to prevent mechanical spread of spores."
        ],
        "actions_hi": [
            "गंभीर रूप से संक्रमित पौधों को तुरंत अलग करें या हटा दें।",
            "Metalaxyl + Mancozeb (Ridomil Gold MZ, 2.5 ग्राम/लीटर) का पत्ती पर छिड़काव करें।",
            "Copper Oxychloride (3 ग्राम/लीटर) से सुरक्षात्मक छिड़काव करें।",
            "गीले खेत में काम न करें — इससे फंगस और फैलती है।"
        ]
    },

    "bacterial_spot": {
        "keywords": ["bacterial spot", "water-soaked", "yellow halo", "streptocycline",
                     "बैक्टीरियल स्पॉट", "पीला घेरा", "पानी जैसे दाग"],
        "reply_en": (
            "Bacterial Spot (Xanthomonas vesicatoria) causes small water-soaked spots with yellow halos. "
            "It spreads through rain splash and infected transplants. Use copper hydroxide combined "
            "with Streptocycline bactericide for effective control."
        ),
        "reply_hi": (
            "बैक्टीरियल स्पॉट (Xanthomonas vesicatoria) से पत्तियों पर पानी जैसे छोटे धब्बे बनते हैं "
            "जिनके चारों ओर पीला घेरा होता है। यह बारिश और संक्रमित पौधों से फैलता है। "
            "Copper Hydroxide + Streptocycline का मिश्रण सबसे प्रभावी उपाय है।"
        ),
        "actions_en": [
            "Apply Copper Hydroxide (2g/L) + Streptocycline (1g/10L water) spray.",
            "Do not work in the field when leaves are wet to prevent spread.",
            "Use certified disease-free seeds and treated transplants.",
            "Rotate crops away from tomato family for 2 full seasons."
        ],
        "actions_hi": [
            "Copper Hydroxide (2 ग्राम/लीटर) + Streptocycline (1 ग्राम/10 लीटर) का छिड़काव करें।",
            "जब पत्तियाँ गीली हों तो खेत में काम न करें।",
            "केवल प्रमाणित बीज और उपचारित पौध का उपयोग करें।",
            "2 सीज़न तक टमाटर परिवार से अलग फसल लगाएं।"
        ]
    },

    "leaf_mold": {
        "keywords": ["leaf mold", "yellow patches", "mold", "cladosporium",
                     "लीफ मोल्ड", "पीले धब्बे", "फफूंदी"],
        "reply_en": (
            "Leaf Mold (Cladosporium fulvum) first shows yellow patches on upper leaf surfaces with "
            "olive-brown mold underneath. It thrives in high humidity greenhouses. "
            "Improve ventilation and spray Chlorothalonil or copper fungicides."
        ),
        "reply_hi": (
            "लीफ मोल्ड (Cladosporium fulvum) पत्तियों के ऊपर पीले धब्बे और नीचे जैतून-भूरी फफूंदी बनाता है। "
            "यह ग्रीनहाउस में अधिक नमी में पनपता है। "
            "हवा बेहतर करें और Chlorothalonil या तांबा आधारित कवकनाशी छिड़कें।"
        ),
        "actions_en": [
            "Improve greenhouse ventilation — target humidity below 85%.",
            "Remove and destroy infected leaves to reduce spore load.",
            "Apply Chlorothalonil 75% WP (2g/L) or Copper Oxychloride spray.",
            "Water plants only in the morning to allow leaves to dry during the day."
        ],
        "actions_hi": [
            "ग्रीनहाउस में हवा बेहतर करें — नमी 85% से नीचे रखें।",
            "संक्रमित पत्तियाँ तोड़कर नष्ट करें।",
            "Chlorothalonil 75% WP (2 ग्राम/लीटर) या Copper Oxychloride छिड़कें।",
            "केवल सुबह पानी दें ताकि दिन में पत्तियाँ सूख सकें।"
        ]
    },

    "spider_mites": {
        "keywords": ["spider mite", "mites", "webbing", "stippling",
                     "मकड़ी", "जाला", "सफेद जाला", "कीड़े"],
        "reply_en": (
            "Two-Spotted Spider Mites are tiny sap-sucking arachnids that cause yellow stippling "
            "and silk webs under leaves, especially in hot dry weather (>30°C). "
            "Start with strong water spray, then neem oil, then acaricide if severe."
        ),
        "reply_hi": (
            "दो-धब्बेदार मकड़ी के घुन (Spider Mites) बहुत छोटे कीट होते हैं जो पत्तियों का रस चूसते हैं "
            "और नीचे सफेद जाला बुनते हैं। गर्म, सूखे मौसम (>30°C) में तेज़ी से फैलते हैं। "
            "पहले तेज़ पानी की धार, फिर नीम तेल, गंभीर हो तो Acaricide इस्तेमाल करें।"
        ),
        "actions_en": [
            "Spray cold water forcefully on leaf undersides to dislodge mites.",
            "Apply Neem Oil (5ml/L + 2 drops soap) covering all leaf undersides.",
            "Use Spiromesifen 22.9% SC (1ml/L) for severe infestations.",
            "Avoid excess nitrogen fertilizer — it triggers mite population explosion."
        ],
        "actions_hi": [
            "पत्तियों की नीचे की सतह पर तेज़ ठंडे पानी की धार मारें।",
            "नीम तेल (5 मिली/लीटर + 2 बूंद साबुन) से पत्तियों के नीचे अच्छी तरह छिड़काव करें।",
            "गंभीर संक्रमण हो तो Spiromesifen 22.9% SC (1 मिली/लीटर) उपयोग करें।",
            "अधिक नाइट्रोजन खाद से बचें — इससे घुन तेज़ी से बढ़ते हैं।"
        ]
    },

    "septoria": {
        "keywords": ["septoria", "tiny spots", "dark border", "leaf spot",
                     "सेप्टोरिया", "छोटे धब्बे"],
        "reply_en": (
            "Septoria Leaf Spot causes many small circular spots with dark borders and tan centers "
            "on lower leaves. It spreads via water splash. Remove infected foliage and apply "
            "chlorothalonil or mancozeb fungicide preventively."
        ),
        "reply_hi": (
            "Septoria Leaf Spot से निचली पत्तियों पर गहरे किनारों वाले छोटे-छोटे गोल धब्बे बनते हैं। "
            "यह पानी के छींटों से फैलता है। संक्रमित पत्तियाँ हटाएं और Mancozeb या "
            "Chlorothalonil का छिड़काव करें।"
        ),
        "actions_en": [
            "Remove infected lower leaves immediately at first sign.",
            "Apply Mancozeb 75% WP (2g/L) or Chlorothalonil every 10 days.",
            "Use mulch around base to prevent soil-splash spore transfer.",
            "Stake plants to improve airflow and reduce leaf wetness duration."
        ],
        "actions_hi": [
            "पहले लक्षण पर संक्रमित निचली पत्तियाँ तुरंत हटाएं।",
            "Mancozeb 75% WP (2 ग्राम/लीटर) हर 10 दिन पर छिड़कें।",
            "मिट्टी पर मल्च बिछाएं ताकि मिट्टी के छींटे से फंगस न फैले।",
            "पौधे को सहारा दें — हवा बेहतर होगी और पत्तियाँ जल्दी सूखेंगी।"
        ]
    },
    
    "target_spot": {
        "keywords": ["target spot", "concentric", "corynespora",
                     "टारगेट स्पॉट", "केंद्रीय धब्बे"],
        "reply_en": (
            "Target Spot (Corynespora cassiicola) creates brown lesions with concentric rings "
            "resembling a target. It affects leaves, stems, and fruits. Reduce humidity, "
            "improve airflow, and apply protectant fungicides."
        ),
        "reply_hi": (
            "टारगेट स्पॉट (Corynespora cassiicola) पत्तियों, तनों और फलों पर गोल-गोल वलयों वाले "
            "भूरे धब्बे बनाता है। नमी कम करें, हवा बेहतर करें और सुरक्षात्मक कवकनाशी छिड़कें।"
        ),
        "actions_en": [
            "Remove infected plant material and dispose safely.",
            "Apply Azoxystrobin + Difenoconazole (Amistar Top, 1ml/L) spray.",
            "Prune lower leaves to reduce canopy humidity.",
            "Avoid overhead irrigation — switch to drip irrigation."
        ],
        "actions_hi": [
            "संक्रमित पौध सामग्री हटाएं और सुरक्षित तरीके से नष्ट करें।",
            "Azoxystrobin + Difenoconazole (Amistar Top, 1 मिली/लीटर) छिड़कें।",
            "निचली पत्तियाँ छाँटें ताकि नमी कम हो।",
            "ऊपर से पानी देना बंद करें — ड्रिप सिंचाई अपनाएं।"
        ]
    },

    "yellow_leaf_curl": {
        "keywords": ["yellow leaf curl", "ylcv", "curl", "whitefly", "virus",
                     "पीली पत्ती", "सफेद मक्खी", "कर्ल"],
        "reply_en": (
            "Tomato Yellow Leaf Curl Virus (TYLCV) is spread by whiteflies. "
            "Leaves curl upward, turn yellow, and plants become stunted. "
            "There is no cure — remove infected plants and control whiteflies to prevent spread."
        ),
        "reply_hi": (
            "टमाटर Yellow Leaf Curl Virus (TYLCV) सफेद मक्खी (Whitefly) से फैलता है। "
            "पत्तियाँ ऊपर की तरफ मुड़ जाती हैं, पीली पड़ जाती हैं और पौधे छोटे रह जाते हैं। "
            "इसका कोई इलाज नहीं — संक्रमित पौधे हटाएं और सफेद मक्खी नियंत्रण करें।"
        ),
        "actions_en": [
            "Immediately remove and destroy infected plants — no chemical cure exists.",
            "Spray Imidacloprid 17.8% SL (0.5ml/L) to kill whitefly vectors.",
            "Install yellow sticky traps around the field to monitor and trap whiteflies.",
            "Plant virus-resistant tomato varieties like TY-resistant hybrids."
        ],
        "actions_hi": [
            "संक्रमित पौधों को तुरंत उखाड़कर नष्ट करें — कोई रासायनिक इलाज नहीं है।",
            "Imidacloprid 17.8% SL (0.5 मिली/लीटर) से सफेद मक्खी मारें।",
            "खेत के चारों तरफ पीले चिपचिपे ट्रैप लगाएं।",
            "TY-प्रतिरोधी संकर टमाटर की किस्में लगाएं।"
        ]
    },

    "mosaic_virus": {
        "keywords": ["mosaic", "mosaic virus", "mottled", "distorted leaves",
                     "मोज़ेक", "धारीदार पत्ते", "विषाणु"],
        "reply_en": (
            "Tomato Mosaic Virus (ToMV) causes mottled yellow-green patterns on leaves with "
            "puckering and distortion. It spreads through touch, tools, and infected seeds. "
            "No cure — sanitize tools and remove infected plants."
        ),
        "reply_hi": (
            "टमाटर मोज़ेक वायरस (ToMV) से पत्तियों पर पीले-हरे धारीदार पैटर्न और मुड़ाव आता है। "
            "यह हाथ, औज़ार और संक्रमित बीजों से फैलता है। "
            "कोई इलाज नहीं — औज़ार साफ रखें और संक्रमित पौधे हटाएं।"
        ),
        "actions_en": [
            "Remove and destroy infected plants immediately.",
            "Sanitize all tools with 10% bleach or 70% alcohol between plants.",
            "Wash hands before handling healthy plants after touching infected ones.",
            "Use certified virus-free seeds from reputable seed companies."
        ],
        "actions_hi": [
            "संक्रमित पौधे तुरंत हटाकर नष्ट करें।",
            "सभी औज़ारों को 10% ब्लीच या 70% अल्कोहल से साफ करें।",
            "संक्रमित पौधे छूने के बाद स्वस्थ पौधे छूने से पहले हाथ धोएं।",
            "प्रमाणित वायरस-मुक्त बीजों का ही उपयोग करें।"
        ]
    },

    "fertilizer": {
        "keywords": ["fertilizer", "npk", "urea", "compost", "nutrition", "nutrients", "manure",
                     "खाद", "उर्वरक", "नाइट्रोजन", "पोटाश"],
        "reply_en": (
            "Tomatoes need balanced nutrition across their lifecycle: High Nitrogen early for foliage, "
            "shifting to High Phosphorus & Potassium during flowering and fruiting."
        ),
        "reply_hi": (
            "टमाटर को उनके जीवन-चक्र में संतुलित पोषण की जरूरत होती है: शुरुआत में अधिक नाइट्रोजन "
            "और फूल-फल आने पर अधिक फॉस्फोरस व पोटाश।"
        ),
        "actions_en": [
            "Vegetative Stage: N-P-K 19-19-19 (5g/L) every 14 days + vermicompost.",
            "Flowering/Fruiting: N-P-K 13-0-45 or 0-52-34 to maximize fruit set.",
            "Add Calcium Nitrate (2g/L) to prevent Blossom End Rot.",
            "Apply micronutrient foliar spray (Boron + Zinc) at flower initiation."
        ],
        "actions_hi": [
            "वनस्पति अवस्था: N-P-K 19-19-19 (5 ग्राम/लीटर) हर 14 दिन + वर्मीकंपोस्ट।",
            "फूल/फल अवस्था: N-P-K 13-0-45 या 0-52-34 से फल की मात्रा बढ़ाएं।",
            "Blossom End Rot रोकने के लिए Calcium Nitrate (2 ग्राम/लीटर) दें।",
            "फूल आने पर Boron + Zinc का पत्ती पर छिड़काव करें।"
        ]
    },

    "watering": {
        "keywords": ["water", "irrigation", "how much water", "overwater", "drought",
                     "सिंचाई", "पानी", "कितना पानी"],
        "reply_en": (
            "Tomatoes need deep, consistent watering rather than frequent shallow sprinkling. "
            "Uneven watering causes fruit splitting and blossom end rot. "
            "Target 2–3 deep waterings per week at the base of the stem."
        ),
        "reply_hi": (
            "टमाटर को बार-बार हल्के पानी की जगह कम बार गहरा पानी चाहिए। "
            "असमान सिंचाई से फल फटते हैं और Blossom End Rot होता है। "
            "हफ्ते में 2–3 बार तने की जड़ में गहरा पानी दें।"
        ),
        "actions_en": [
            "Water deeply 2–3 times per week directly at the base of the stem.",
            "Keep soil consistently moist like a wrung-out sponge, never waterlogged.",
            "Always water early in the morning so leaf splashes dry in the sun.",
            "Use mulch to retain soil moisture and reduce evaporation."
        ],
        "actions_hi": [
            "हफ्ते में 2–3 बार तने की जड़ में गहरा पानी दें।",
            "मिट्टी हमेशा नम रहे — जलभराव न हो।",
            "सुबह पानी दें ताकि पत्तियाँ दिन में सूख सकें।",
            "मल्च बिछाएं — इससे नमी बनी रहेगी और वाष्पीकरण कम होगा।"
        ]
    },

    "healthy": {
        "keywords": ["healthy", "good plant", "no disease", "normal", "looks fine",
                     "स्वस्थ", "ठीक है", "कोई रोग नहीं"],
        "reply_en": (
            "Great news! Your plant appears healthy. Maintain consistent watering, balanced fertilization, "
            "and regular monitoring to keep it thriving all season."
        ),
        "reply_hi": (
            "बहुत अच्छा! आपका पौधा स्वस्थ दिखता है। नियमित सिंचाई, संतुलित खाद और "
            "समय-समय पर निरीक्षण से इसे पूरे सीज़न स्वस्थ रखें।"
        ),
        "actions_en": [
            "Continue balanced N-P-K fertilizer schedule every 14 days.",
            "Inspect leaves weekly for early signs of disease.",
            "Ensure good airflow — prune dense foliage periodically.",
            "Apply preventive neem oil spray once a month as a precaution."
        ],
        "actions_hi": [
            "हर 14 दिन पर संतुलित N-P-K खाद देते रहें।",
            "हर हफ्ते पत्तियों का निरीक्षण करें — शुरुआती लक्षण पर ही ध्यान दें।",
            "पत्तियाँ घनी हों तो छाँटें ताकि हवा अच्छी लगे।",
            "महीने में एक बार नीम तेल का छिड़काव करें — यह रोकथाम का उपाय है।"
        ]
    }
}

# ─────────────────────────────────────────────────────────────────────────────
# Default fallback responses
# ─────────────────────────────────────────────────────────────────────────────
DEFAULT_EN = ChatResponse(
    reply=(
        "Hello! I am your AI Plant Doctor. Ask me about tomato diseases (Early Blight, Late Blight, "
        "Bacterial Spot, Spider Mites), organic remedies, fertilizer schedules, or irrigation advice."
    ),
    suggested_actions=[
        "How do I prevent Early Blight bullseye spots?",
        "Best fertilizer schedule for tomato fruiting?",
        "How to treat spider mites organically?",
        "How often should I water tomato plants?"
    ]
)

DEFAULT_HI = ChatResponse(
    reply=(
        "नमस्ते! मैं आपका AI Plant Doctor हूँ। टमाटर की बीमारियों (अर्ली ब्लाइट, लेट ब्लाइट, "
        "बैक्टीरियल स्पॉट, मकड़ी घुन), जैविक उपचार, उर्वरक अनुसूची या सिंचाई के बारे में पूछें।"
    ),
    suggested_actions=[
        "अर्ली ब्लाइट से बचाव कैसे करें?",
        "टमाटर के लिए सबसे अच्छी खाद कौन सी है?",
        "मकड़ी के कीड़े जैविक तरीके से कैसे हटाएं?",
        "टमाटर को कितना पानी देना चाहिए?"
    ]
)


@router.post("", response_model=ChatResponse)
def chat_with_plant_doctor(req: ChatRequest):
    user_msg = req.message.lower().strip()
    lang = (req.language or "en").lower()
    is_hi = lang == "hi"

    # 1. Match against knowledge base
    for topic, data in AGRI_KNOWLEDGE.items():
        if any(kw in user_msg for kw in data["keywords"]):
            return ChatResponse(
                reply=data["reply_hi"] if is_hi else data["reply_en"],
                suggested_actions=data["actions_hi"] if is_hi else data["actions_en"]
            )

    # 2. Disease context from recent diagnosis
    if req.disease_context:
        ctx = req.disease_context.lower()
        mapping = [
            ("early", "early_blight"),
            ("late", "late_blight"),
            ("bacterial", "bacterial_spot"),
            ("mold", "leaf_mold"),
            ("mite", "spider_mites"),
            ("septoria", "septoria"),
            ("target", "target_spot"),
            ("yellow", "yellow_leaf_curl"),
            ("mosaic", "mosaic_virus"),
            ("healthy", "healthy"),
        ]
        for key, topic in mapping:
            if key in ctx and topic in AGRI_KNOWLEDGE:
                d = AGRI_KNOWLEDGE[topic]
                return ChatResponse(
                    reply=d["reply_hi"] if is_hi else d["reply_en"],
                    suggested_actions=d["actions_hi"] if is_hi else d["actions_en"]
                )

    # 3. Default fallback
    return DEFAULT_HI if is_hi else DEFAULT_EN
