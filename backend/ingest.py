"""
ingest.py — Document ingestion pipeline for SmartSupport AI
Handles .txt and .pdf files → chunking → embedding → ChromaDB storage
"""

import os
from typing import List

from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import TextLoader, PyPDFLoader
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings

CHROMA_PERSIST_DIR = "./chroma_db"
COLLECTION_NAME = "smartsupport_docs"

CHUNK_SIZE = 500
CHUNK_OVERLAP = 50


def get_embeddings() -> OpenAIEmbeddings:
    """Return OpenAI embeddings model (text-embedding-3-small)."""
    return OpenAIEmbeddings(model="text-embedding-3-small")


def get_vectorstore() -> Chroma:
    """Return (or create) the persistent ChromaDB vector store."""
    return Chroma(
        collection_name=COLLECTION_NAME,
        embedding_function=get_embeddings(),
        persist_directory=CHROMA_PERSIST_DIR,
    )


def ingest_file(file_path: str, file_ext: str) -> int:
    """
    Load, chunk, embed and store a document.

    Args:
        file_path: Absolute path to the temp file on disk.
        file_ext:  '.txt' or '.pdf'

    Returns:
        Number of chunks created and stored.
    """
    # 1. Load document
    if file_ext == ".pdf":
        print('isnide file',file_path)

        loader = PyPDFLoader(file_path)
    else:
        loader = TextLoader(file_path, encoding="utf-8")

    documents = loader.load()

    # 2. Split into chunks
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=CHUNK_SIZE,
        chunk_overlap=CHUNK_OVERLAP,
        separators=["\n\n", "\n", " ", ""],
    )
    chunks = splitter.split_documents(documents)

    if not chunks:
        return 0

    # 3. Embed and persist to ChromaDB
    vectorstore = get_vectorstore()
    vectorstore.add_documents(chunks)

    return len(chunks)
