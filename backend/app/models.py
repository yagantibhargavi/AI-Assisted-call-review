from sqlalchemy import Column, Integer, String, Boolean, Text, JSON
from app.db import Base

class Call(Base):
    __tablename__ = "calls"

    id = Column(Integer, primary_key=True, index=True)

    goal = Column(String, nullable=False)
    transcript = Column(Text, nullable=False)

    system_outcome = Column(JSON, nullable=True)   # JSON as string
    final_outcome = Column(JSON, nullable=True)    # human-reviewed outcome

    requires_review = Column(Boolean, default=True)