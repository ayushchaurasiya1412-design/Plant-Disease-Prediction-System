import datetime
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.database import Base

def _utcnow():
    """Return current UTC time — always timezone-aware (Z suffix in ISO format)."""
    return datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None)  # store naive UTC

class PredictionHistory(Base):
    __tablename__ = "prediction_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)
    image_filename = Column(String(255), nullable=False)
    predicted_disease = Column(String(150), nullable=False, index=True)
    disease_type = Column(String(50), nullable=False) # Bacterial, Fungal, Viral, Pest, Healthy
    confidence_score = Column(Float, nullable=False)
    is_healthy = Column(Boolean, default=False)
    created_at = Column(DateTime, default=_utcnow, index=True)

    # Relationship back to User
    user = relationship("User", back_populates="predictions")
