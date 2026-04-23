# AI-Assisted Call Review

## Overview
This project is an AI-assisted call review system that analyzes customer service call transcripts and predicts whether a call achieved its goal.

It includes:
- a FastAPI backend
- a React frontend
- SQLite for storage
- AI-generated outcomes plus human review

## How I approached the problem
I separated the system into two layers:
1. AI classification of the transcript against a business goal
2. Human review of uncertain or review-required outcomes

The backend receives a transcript and goal, calls the AI classifier, stores the predicted outcome, and marks the call for review. The frontend displays pending and reviewed calls so a user can confirm or override the result.

## How I defined and structured outcomes
I used a structured outcome object with:
- `primary_outcome`
- `confidence`
- `reasoning`

The main outcomes are:
- `SUCCESS`
- `REFUSED`
- `PARTIAL`

I store:
- `system_outcome` for the AI prediction
- `final_outcome` for the human-reviewed result
- `requires_review` to decide whether the call stays in the pending queue

## How the system handles ambiguity and uncertainty
Ambiguous calls are labeled as `PARTIAL` and assigned a lower confidence score. Examples include incomplete agreement, vague responses, or unresolved issues.

Instead of auto-finalizing uncertain calls, the system keeps them in the pending review queue so a human can decide the final outcome.

## How and where I used AI
AI is used in the backend classification layer. The model takes:
- the call goal
- the transcript

and returns:
- predicted outcome
- confidence
- reasoning

This lets the system provide not only a label but also a short explanation for why the transcript was classified that way.

## What tradeoffs I made
I made a few tradeoffs to keep the system focused and workable for a take-home:
- SQLite instead of a production database
- simple UI instead of advanced filtering/search
- lightweight review workflow instead of authentication/roles
- direct AI classification rather than a more complex pipeline

## Where the system would break or need improvement
The system would need improvement in:
- authentication and access control
- stronger validation and error handling
- more robust confidence calibration
- better handling of very noisy or contradictory transcripts
- pagination/filtering for large datasets
- production deployment setup

## How to run locally

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload

## Frontend
cd frontend
npm install
npm run dev

## Local Servers

Once running locally, the application is available at:

- **Backend API:** http://127.0.0.1:8000  
- **API Docs (Swagger):** http://127.0.0.1:8000/docs  
- **Frontend App:** http://localhost:5173  


## Create backend/.env with:
GROQ_API_KEY=your_api_key_here

## API endpoints
POST /calls — create a new call and generate AI outcome
GET /calls — list all calls
PUT /calls/{call_id}/review — submit final reviewed outcome

## Summary 
This project demonstrates an AI-assisted human-in-the-loop review flow, where AI helps classify calls but humans remain responsible for final review in uncertain cases.