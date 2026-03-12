from fastapi import APIRouter
from pydantic import BaseModel
from groq import Groq
import os

router = APIRouter()

client = Groq(api_key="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")

class ChatRequest(BaseModel):
    question: str


SYSTEM_PROMPT = """
You are an ESG sustainability expert.

You help analyze ESG reports and provide insights about:

- Environmental impact
- Social responsibility
- Governance policies
- Sustainability strategies

Give concise professional answers.
"""


@router.post("/chat")
async def chat(req: ChatRequest):

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": req.question}
        ]
    )

    return {
        "answer": response.choices[0].message.content
    }