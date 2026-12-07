from datetime import datetime, timezone
from typing import Optional, Any
from pydantic import BaseModel, field_serializer

class ClassProbability(BaseModel):
    index: int
    display_name: str
    folder_name: str
    disease_type: str
    is_healthy: bool
    confidence: float

class PredictionResult(BaseModel):
    predicted_index: int
    predicted_class: str
    folder_name: str
    disease_type: str
    is_healthy: bool
    confidence_score: float
    raw_confidence: float
    description: str
    symptoms: list[str]
    prevention: list[str]
    hindi_name: Optional[str] = None
    hindi_description: Optional[str] = None
    hindi_symptoms: list[str] = []
    hindi_prevention: list[str] = []
    all_predictions: list[ClassProbability] = []
    image_url: Optional[str] = None
    disclaimer: str
    is_valid_tomato_leaf: bool = True
    status: str = "success"  # "success" or "rejected"
    rejection_reason: Optional[str] = None
    rejection_reason_hi: Optional[str] = None
    guidance: list[str] = []
    hindi_guidance: list[str] = []

class PredictionHistoryOut(BaseModel):
    id: int
    image_filename: str
    image_url: str
    predicted_disease: str
    disease_type: str
    confidence_score: float
    is_healthy: bool
    created_at: datetime

    class Config:
        from_attributes = True

class DiseaseDistribution(BaseModel):
    name: str
    count: int
    percentage: float

class DashboardStats(BaseModel):
    total_predictions: int
    healthy_count: int
    diseased_count: int
    top_disease: Optional[str] = None
    recent_predictions: list[PredictionHistoryOut]
    disease_distribution: list[DiseaseDistribution]
