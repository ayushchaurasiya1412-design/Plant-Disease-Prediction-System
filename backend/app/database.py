import logging
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from app.core.config import settings

logger = logging.getLogger("plant_disease.database")

Base = declarative_base()

# Determine database engine
# Primary: PostgreSQL
# Secondary: Local SQLite if PostgreSQL is unreachable (guarantees zero crash during local dev)
try:
    engine = create_engine(
        settings.DATABASE_URL,
        pool_pre_ping=True,
        pool_size=10,
        max_overflow=20,
        connect_args={"connect_timeout": 3} if "postgresql" in settings.DATABASE_URL else {}
    )
    # Test connection
    with engine.connect() as conn:
        logger.info("Connected to PostgreSQL successfully.")
except Exception as e:
    logger.warning(
        f"PostgreSQL connection to {settings.DATABASE_URL} failed: {e}. "
        "Falling back to SQLite (sqlite:///./plant_disease.db) for development."
    )
    fallback_url = "sqlite:///./plant_disease.db"
    engine = create_engine(fallback_url, connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    """FastAPI dependency for database session."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def init_db():
    """Create all database tables."""
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables initialized.")
