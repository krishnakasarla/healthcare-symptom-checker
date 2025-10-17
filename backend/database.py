# database.py - Optional database models

from sqlalchemy import create_engine, Column, Integer, String, DateTime, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import os

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./symptom_checker.db")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class SymptomCheck(Base):
    """Model for storing symptom check history"""
    __tablename__ = "symptom_checks"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    symptoms = Column(Text, nullable=False)
    age_range = Column(String, nullable=True)
    gender = Column(String, nullable=True)
    duration = Column(String, nullable=True)
    analysis_result = Column(Text, nullable=False)  # JSON string

# Create tables
Base.metadata.create_all(bind=engine)

def get_db():
    """Database session dependency"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
