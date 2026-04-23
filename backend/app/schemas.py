from pydantic import BaseModel

class CallCreate(BaseModel):
    goal: str
    transcript: str

class CallReview(BaseModel):
    final_outcome: dict
    requires_review: bool = False