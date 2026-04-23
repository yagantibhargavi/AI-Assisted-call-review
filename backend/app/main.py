from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI
from app.db import engine
from app.models import Base
from fastapi import Depends
from sqlalchemy.orm import Session
from app.llm import classify_call
from app import models, schemas
from app.db import get_db
import json
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for now (safe for local dev)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables
Base.metadata.create_all(bind=engine)

@app.get("/")
def root():
    return {"message": "AI-Assisted call review is running"}

@app.post("/calls")
def create_call(call: schemas.CallCreate, db: Session = Depends(get_db)):
    ai_result = classify_call(call.transcript, call.goal)

    new_call = models.Call(
    goal=call.goal,
    transcript=call.transcript,
    system_outcome=ai_result,
    requires_review=True,
)

    db.add(new_call)
    db.commit()
    db.refresh(new_call)

    return new_call

@app.put("/calls/{call_id}/review")
def review_call(call_id: int, review: schemas.CallReview, db: Session = Depends(get_db)):
    call = db.query(models.Call).filter(models.Call.id == call_id).first()

    if not call:
        return {"error": "Call not found"}

    call.final_outcome =review.final_outcome
    call.requires_review = review.requires_review

    db.commit()
    db.refresh(call)

    return call

@app.get("/calls")
def get_calls(db: Session = Depends(get_db)):
    calls = db.query(models.Call).all()
    return calls