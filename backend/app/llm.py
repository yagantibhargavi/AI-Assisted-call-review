import os
import json

from groq import Groq

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def classify_call(transcript: str, goal: str) -> str:
    prompt = f"""
You are an AI system that analyzes customer call transcripts.

Return STRICT JSON:
{{
  "primary_outcome": "...",
  "confidence": 0.0,
  "reasoning": "..."
}}

Possible outcomes:
NO_ANSWER, VOICEMAIL, SUCCESS, PARTIAL, REFUSED, FOLLOW_UP, ESCALATION, UNKNOWN

Transcript:
{transcript}

Goal:
{goal}
"""

    response = client.chat.completions.create(
       model="llama-3.1-8b-instant",
        messages=[
            {"role": "user", "content": prompt}
        ],
        temperature=0
    )
    return json.loads(response.choices[0].message.content)
