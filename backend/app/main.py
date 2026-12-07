import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.core.config import settings
from app.database import init_db, SessionLocal
from app.models.user import User
from app.core.security import hash_password
from app.services.model_service import get_model_service
from app.routers import auth, prediction, history, chat

def seed_demo_accounts():
    """Ensure standard demo accounts are pre-seeded in database."""
    db = SessionLocal()
    try:
        demo_users = [
            {"email": "demo@gmail.com", "full_name": "Agronomy Researcher", "password": "password123"},
            {"email": "student@example.com", "full_name": "Student Researcher", "password": "password123"},
        ]
        for u in demo_users:
            existing = db.query(User).filter(User.email == u["email"]).first()
            if not existing:
                new_user = User(
                    full_name=u["full_name"],
                    email=u["email"],
                    hashed_password=hash_password(u["password"]),
                    is_active=True
                )
                db.add(new_user)
        db.commit()
    except Exception as e:
        print(f"Warning: Demo account seed failed: {e}")
    finally:
        db.close()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize Database and Warm up ML Model
    print("Initializing Database tables...")
    init_db()
    print("Seeding demo accounts...")
    seed_demo_accounts()
    print("Loading CNN Plant Disease Detection Model...")
    get_model_service()
    print("Application startup complete. Ready for predictions!")
    yield
    # Shutdown
    print("Shutting down Plant Disease Detection API...")

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Professional AI-Based Plant Disease Detection System API with CNN inference, JWT auth, and PostgreSQL history.",
    version=settings.VERSION,
    lifespan=lifespan
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allows frontend on any local port (5173, 3000, etc.)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static file serving for leaf image previews
app.mount("/uploads", StaticFiles(directory=str(settings.UPLOAD_DIR)), name="uploads")

# Include Modular API Routers
app.include_router(auth.router, prefix=settings.API_V1_STR)
app.include_router(prediction.router, prefix=settings.API_V1_STR)
app.include_router(history.router, prefix=settings.API_V1_STR)
app.include_router(chat.router, prefix=settings.API_V1_STR)

@app.get("/")
def home():
    return {
        "project": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "status": "online",
        "documentation": "/docs"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "backend": "running",
        "model_loaded": True
    }