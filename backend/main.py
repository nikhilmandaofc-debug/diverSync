from fastapi import FastAPI, UploadFile, File
import shutil
import os

from pdf_loader import extract_pdf_text
from vector_store import store_document
from rag_pipeline import run_rag
from vector_store import create_vector_store 

from langchain_text_splitters import RecursiveCharacterTextSplitter

from fastapi.middleware.cors import CORSMiddleware

from chat_router import router as chat_router
from rag_chat import router as rag_router
from chat_pdf import router as chat_pdf_router

from auth_router import router as auth_router
from db import init_db


def reset_dev_data():

    # delete vector_db folder
    if os.path.exists("vector_db"):
        shutil.rmtree("vector_db")
        print("vector_db deleted")

    # recreate folder
    os.makedirs("vector_db", exist_ok=True)

    # delete uploaded PDFs
    upload_dir = "uploads"

    if os.path.exists(upload_dir):
        for file in os.listdir(upload_dir):
            file_path = os.path.join(upload_dir, file)
            if os.path.isfile(file_path):
                os.remove(file_path)

    print("uploads cleaned")
    
    
app = FastAPI()
reset_dev_data()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow React app
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
init_db()
app.include_router(chat_router)
app.include_router(rag_router)
app.include_router(chat_pdf_router)
app.include_router(auth_router)

@app.get("/")
def home():
    return {"message": "Supplier ESG AI API Running"}


@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):

    # Save uploaded file
    upload_dir = "uploads"

    os.makedirs(upload_dir, exist_ok=True)

    file_path = f"{upload_dir}/{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Step 1: Extract text from PDF
    text = extract_pdf_text(file_path)

    # Step 2: Split into chunks
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1500,
        chunk_overlap=100
    )

    chunks = splitter.split_text(text)

    # Step 3: Create vector database (existing functionality)
    vector_db = create_vector_store(chunks)

    # NEW STEP — store document for chatbot RAG
    store_document(file_path)

    # Step 4: Run RAG + Groq AI
    esg_analysis = run_rag(vector_db)

    return {
        "filename": file.filename,
        "analysis": esg_analysis
    }