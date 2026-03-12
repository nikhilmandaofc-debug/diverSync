from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
import os

# Embedding model (in-memory usage is fine)
embedding = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)


def create_vector_store(chunks):
    """
    Create an in-memory vector store from raw text chunks.
    No disk persistence.
    """
    vectordb = Chroma.from_texts(
        chunks,
        embedding
    )
    return vectordb


def store_document(pdf_path):
    """
    Load a PDF, split it into chunks, and create
    an in-memory vector database for retrieval.
    """

    loader = PyPDFLoader(pdf_path)
    documents = loader.load()

    filename = os.path.basename(pdf_path)

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,
        chunk_overlap=150
    )

    chunks = splitter.split_documents(documents)

    # preserve metadata (used by some pages / debugging)
    for doc in chunks:
        doc.metadata["source"] = filename

    # Create vector store (in-memory only)
    vectordb = Chroma.from_documents(
        chunks,
        embedding
    )

    return vectordb