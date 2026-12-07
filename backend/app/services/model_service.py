import os
import json
import logging
from pathlib import Path
from typing import Optional, Any
import numpy as np

# Ensure KERAS_HOME is set prior to importing keras
from app.core.config import settings
os.environ["KERAS_HOME"] = settings.KERAS_HOME

import keras

logger = logging.getLogger("plant_disease.model_service")

class ModelService:
    _instance: Optional["ModelService"] = None
    _model: Optional[Any] = None
    _class_mapping: dict[int, dict[str, Any]] = {}

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(ModelService, cls).__new__(cls)
            cls._instance._load_resources()
        return cls._instance

    def _load_resources(self) -> None:
        """Load Keras model once and cache class mapping."""
        # 1. Load class mapping metadata
        if not settings.CLASS_INDICES_PATH.exists():
            raise FileNotFoundError(f"Class mapping file not found at {settings.CLASS_INDICES_PATH}")

        with open(settings.CLASS_INDICES_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
            self._class_mapping = {item["index"]: item for item in data.get("classes", [])}

        logger.info(f"Loaded {len(self._class_mapping)} classes from {settings.CLASS_INDICES_PATH}")

        # 2. Load trained Keras model
        if not settings.MODEL_PATH.exists():
            raise FileNotFoundError(f"Model file not found at {settings.MODEL_PATH}")

        logger.info(f"Loading trained CNN model from {settings.MODEL_PATH} ...")
        self._model = keras.models.load_model(str(settings.MODEL_PATH), compile=False)
        logger.info("CNN model loaded successfully into memory.")

    @property
    def model(self):
        if self._model is None:
            self._load_resources()
        return self._model

    @property
    def class_mapping(self) -> dict[int, dict[str, Any]]:
        return self._class_mapping

    def predict(self, input_tensor: np.ndarray) -> dict[str, Any]:
        """
        Runs model inference on the preprocessed image tensor (1, 160, 160, 3).
        Returns top prediction, confidence score, and distribution.
        """
        # Inference with training=False ensures data augmentation layers do not alter input
        raw_predictions = self.model(input_tensor, training=False)
        probabilities = np.array(raw_predictions[0]) # (10,)

        # Compute Penultimate Layer Features for Out-Of-Distribution (OOD) non-tomato leaf detection
        if not hasattr(self, "_feature_extractor") or self._feature_extractor is None:
            self._feature_extractor = keras.Model(inputs=self.model.inputs, outputs=self.model.get_layer("dense").output)
        dense_1 = self.model.get_layer("dense_1")
        w, b = dense_1.get_weights()
        feat = self._feature_extractor(input_tensor, training=False).numpy()[0]
        logits = np.dot(feat, w) + b
        energy = float(-np.log(np.sum(np.exp(logits))))
        feat_norm = float(np.linalg.norm(feat))

        # Highest confidence class index
        top_index = int(np.argmax(probabilities))
        confidence = float(probabilities[top_index])

        # Get details for the predicted class
        top_class_info = self._class_mapping.get(top_index, {
            "index": top_index,
            "display_name": f"Class {top_index}",
            "disease_type": "Unknown",
            "is_healthy": False,
            "description": "Information not available.",
            "symptoms": [],
            "prevention": []
        })

        # All classes sorted by confidence descending
        ranked_classes = []
        for idx in np.argsort(-probabilities):
            idx_int = int(idx)
            info = self._class_mapping.get(idx_int, {})
            ranked_classes.append({
                "index": idx_int,
                "display_name": info.get("display_name", f"Class {idx_int}"),
                "folder_name": info.get("folder_name", ""),
                "disease_type": info.get("disease_type", "Unknown"),
                "is_healthy": info.get("is_healthy", False),
                "confidence": round(float(probabilities[idx_int]) * 100, 2)
            })

        return {
            "predicted_index": top_index,
            "predicted_class": top_class_info.get("display_name"),
            "folder_name": top_class_info.get("folder_name"),
            "disease_type": top_class_info.get("disease_type"),
            "is_healthy": top_class_info.get("is_healthy"),
            "confidence_score": round(confidence * 100, 2),
            "raw_confidence": confidence,
            "description": top_class_info.get("description"),
            "symptoms": top_class_info.get("symptoms", []),
            "prevention": top_class_info.get("prevention", []),
            "hindi_name": top_class_info.get("hindi_name"),
            "hindi_description": top_class_info.get("hindi_description"),
            "hindi_symptoms": top_class_info.get("hindi_symptoms", []),
            "hindi_prevention": top_class_info.get("hindi_prevention", []),
            "all_predictions": ranked_classes,
            "energy": energy,
            "feat_norm": feat_norm,
            "disclaimer": "AI-generated estimate for informational purposes. Consult agricultural experts for definitive farm diagnosis."
        }

# Global singleton accessor
def get_model_service() -> ModelService:
    return ModelService()
