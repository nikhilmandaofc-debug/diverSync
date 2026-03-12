from fastapi import APIRouter
from pydantic import BaseModel
import os

from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings

from groq import Groq


router = APIRouter()

# Embedding model (must match vector_store.py)
embedding = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

# Load vector database
vectordb = Chroma(
    persist_directory="vector_db",
    embedding_function=embedding
)

# Groq LLM client
client = Groq(api_key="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")


# Request model
class ChatRequest(BaseModel):
    question: str
    document: str | None = None


@router.post("/chat-rag")
async def chat_rag(req: ChatRequest):

    question = req.question

    # Retrieve relevant document chunks
    if req.document:
        docs = vectordb.similarity_search(
            question,
            k=4,
            filter={"source": req.document}
        )
    else:
        docs = vectordb.similarity_search(question, k=4)

    # Combine retrieved chunks
    context = "\n\n".join([doc.page_content for doc in docs])

    prompt = f"""
You are an ESG sustainability analyst.

Answer the user's question using ONLY the context below.

Context:
{context}

Question:
{question}

If the answer is not in the context, say:
"The document does not contain this information."
"""

    # Call Groq LLM
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "user", "content": prompt}
        ]
    )

    answer = response.choices[0].message.content

    return {
        "answer": answer
    }