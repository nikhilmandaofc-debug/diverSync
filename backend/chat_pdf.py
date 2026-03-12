from fastapi import APIRouter
from pydantic import BaseModel
import os
from pypdf import PdfReader
from groq import Groq

router = APIRouter()

UPLOAD_DIR = "uploads"

client = Groq(api_key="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")


class ChatRequest(BaseModel):
    question: str
    document: str


def extract_relevant_text(filepath, question):

    reader = PdfReader(filepath)

    pages = []

    for page in reader.pages:
        text = page.extract_text()

        if text:
            pages.append(text)

    # simple keyword filtering
    keywords = question.lower().split()

    relevant_pages = []

    for text in pages:
        lower = text.lower()

        if any(k in lower for k in keywords):
            relevant_pages.append(text)

    # fallback if nothing matched
    if not relevant_pages:
        relevant_pages = pages[:3]

    # limit context
    context = "\n\n".join(relevant_pages[:5])

    return context


@router.post("/chat-pdf")
async def chat_pdf(req: ChatRequest):

    filepath = os.path.join(UPLOAD_DIR, req.document)

    if not os.path.exists(filepath):
        return {"answer": "Document not found."}

    context = extract_relevant_text(filepath, req.question)

    prompt = f"""
You are an ESG sustainability analyst.

Use the document context below to answer the question.

Context:
{context}

Question:
{req.question}

If the information is missing say:
"The document does not contain this information."
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        temperature=0.2,
        messages=[{"role": "user", "content": prompt}]
    )

    return {
        "answer": response.choices[0].message.content
    }