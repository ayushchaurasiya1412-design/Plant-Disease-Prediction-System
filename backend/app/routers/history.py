from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from sqlalchemy.orm import Session
from sqlalchemy import func, desc

from app.database import get_db
from app.models.user import User
from app.models.prediction import PredictionHistory
from app.schemas.prediction import PredictionHistoryOut, DashboardStats, DiseaseDistribution
from app.routers.auth import get_current_user, get_optional_user

router = APIRouter(prefix="/history", tags=["Prediction History & Analytics"])

def build_history_out(record: PredictionHistory, base_url: str) -> PredictionHistoryOut:
    return PredictionHistoryOut(
        id=record.id,
        image_filename=record.image_filename,
        image_url=f"{base_url}/uploads/{record.image_filename}",
        predicted_disease=record.predicted_disease,
        disease_type=record.disease_type,
        confidence_score=record.confidence_score,
        is_healthy=record.is_healthy,
        created_at=record.created_at
    )

@router.get("", response_model=list[PredictionHistoryOut])
def get_prediction_history(
    request: Request,
    limit: int = Query(50, ge=1, le=200),
    offset: int = Query(0, ge=0),
    search: Optional[str] = None,
    is_healthy: Optional[bool] = None,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    """Retrieve history of predictions with optional filters."""
    query = db.query(PredictionHistory)

    # If logged in, filter by user; otherwise show guest/general recent history
    if current_user:
        query = query.filter(PredictionHistory.user_id == current_user.id)

    if search:
        query = query.filter(PredictionHistory.predicted_disease.ilike(f"%{search}%"))

    if is_healthy is not None:
        query = query.filter(PredictionHistory.is_healthy == is_healthy)

    records = query.order_by(desc(PredictionHistory.created_at)).offset(offset).limit(limit).all()
    base_url = str(request.base_url).rstrip("/")
    return [build_history_out(r, base_url) for r in records]

@router.get("/stats", response_model=DashboardStats)
def get_dashboard_statistics(
    request: Request,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    """Get aggregated statistics for dashboard charts and metrics."""
    base_query = db.query(PredictionHistory)
    if current_user:
        base_query = base_query.filter(PredictionHistory.user_id == current_user.id)

    total_count = base_query.count()
    healthy_count = base_query.filter(PredictionHistory.is_healthy == True).count()
    diseased_count = total_count - healthy_count

    # Disease frequency breakdown
    breakdown = (
        db.query(
            PredictionHistory.predicted_disease,
            func.count(PredictionHistory.id).label("count")
        )
    )
    if current_user:
        breakdown = breakdown.filter(PredictionHistory.user_id == current_user.id)
    
    breakdown_list = breakdown.group_by(PredictionHistory.predicted_disease).order_by(desc("count")).all()

    distributions = []
    top_disease = None
    if breakdown_list:
        top_disease = breakdown_list[0][0]
        for name, count in breakdown_list:
            pct = round((count / total_count * 100), 1) if total_count > 0 else 0.0
            distributions.append(DiseaseDistribution(name=name, count=count, percentage=pct))

    # Top 5 recent predictions
    recent_records = base_query.order_by(desc(PredictionHistory.created_at)).limit(5).all()
    base_url = str(request.base_url).rstrip("/")
    recent_outs = [build_history_out(r, base_url) for r in recent_records]

    return DashboardStats(
        total_predictions=total_count,
        healthy_count=healthy_count,
        diseased_count=diseased_count,
        top_disease=top_disease,
        recent_predictions=recent_outs,
        disease_distribution=distributions
    )

@router.delete("/{prediction_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_prediction_history(
    prediction_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a specific prediction entry."""
    entry = db.query(PredictionHistory).filter(
        PredictionHistory.id == prediction_id,
        PredictionHistory.user_id == current_user.id
    ).first()
    if not entry:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Prediction record not found.")

    db.delete(entry)
    db.commit()
    return None
