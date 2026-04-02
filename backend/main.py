

import os
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import tempfile
import shutil
from dotenv import load_dotenv

from ingest import ingest_file
from chain import get_rag_chain

load_dotenv()

app = FastAPI(
    title="SmartSupport AI",
    description="RAG-based Customer Support Chatbot powered by RByte.ai",
    version="1.0.0",
)

# Allow frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─────────────────────────── Request / Response models ────────────────────────

class ChatRequest(BaseModel):
    question: str
    chat_history: List[dict] = []


class ChatResponse(BaseModel):
    answer: str
    sources: List[str]


class IngestResponse(BaseModel):
    status: str
    chunks_created: int


class HealthResponse(BaseModel):
    status: str


# ─────────────────────────────── Endpoints ────────────────────────────────────

@app.get("/health", response_model=HealthResponse)
async def health():
    """Health check endpoint."""
    return {"status": "ok"}


@app.post("/ingest", response_model=IngestResponse)
async def ingest(file: UploadFile = File(...)):
    """
    Accepts .txt or .pdf files, chunks them, embeds them and stores in ChromaDB.
    """
    allowed_types = ["text/plain", "application/pdf"]
    allowed_extensions = [".txt", ".pdf"]

    # Validate file type
    file_ext = os.path.splitext(file.filename)[1].lower()
    if file_ext not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type '{file_ext}'. Only .txt and .pdf are allowed.",
        )

    # Save upload to a temp file
    with tempfile.NamedTemporaryFile(delete=False, suffix=file_ext) as tmp:
        shutil.copyfileobj(file.file, tmp)
        tmp_path = tmp.name

    try:
        chunks_created = ingest_file(tmp_path, file_ext)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ingestion failed: {str(e)}")
    finally:
        os.unlink(tmp_path)

    return {"status": "success", "chunks_created": chunks_created}


@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Accepts a question and optional chat history, runs RAG chain, returns answer + sources.
    """
    if not request.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty.")

    try:
        chain = get_rag_chain()
        result = chain.invoke({"query": request.question})

        answer = result.get("result", "I don't have information on that.")

        # Extract source previews (first 200 chars of each source doc)
        source_docs = result.get("source_documents", [])
        sources = [doc.page_content[:200].strip() for doc in source_docs]

        return {"answer": answer, "sources": sources}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat failed: {str(e)}")
    

# Play with prompt
# Do some experiment with chunking
# Do some experiment with retrieval techniques
# html/web page document
