"""
chain.py — LangChain RAG chain for SmartSupport AI
Uses RetrievalQA with ChromaDB retriever + gpt-4o-mini
"""

from langchain.chains import RetrievalQA
from langchain_openai import ChatOpenAI
from langchain.prompts import PromptTemplate
from langchain_community.vectorstores import Chroma
from langchain_openai import OpenAIEmbeddings

CHROMA_PERSIST_DIR = "./chroma_db"
COLLECTION_NAME = "smartsupport_docs"

SYSTEM_PROMPT_TEMPLATE = """You are a helpful customer support assistant for RByte.ai.
Use ONLY the following context to answer the question.
If the answer is not in the context, respond with: "I don't have information on that."
Be concise, clear, and friendly.

Context:
{context}

Question: {question}

Answer:"""


def get_rag_chain() -> RetrievalQA:
    """
    Build and return a RetrievalQA chain backed by ChromaDB.

    Raises:
        RuntimeError: If the ChromaDB collection is empty (no documents ingested yet).
    """
    # Embeddings
    embeddings = OpenAIEmbeddings(model="text-embedding-3-small")

    # Vector store — load the existing persisted collection
    vectorstore = Chroma(
        collection_name=COLLECTION_NAME,
        embedding_function=embeddings,
        persist_directory=CHROMA_PERSIST_DIR,
    )

    # Retriever — top-k = 3
    retriever = vectorstore.as_retriever(
        search_type="similarity",
        search_kwargs={"k": 3},
    )

    # LLM
    llm = ChatOpenAI(
        model="gpt-4o-mini",
        temperature=0.2,
    )

    # Custom prompt
    prompt = PromptTemplate(
        input_variables=["context", "question"],
        template=SYSTEM_PROMPT_TEMPLATE,
    )

    # RetrievalQA chain
    chain = RetrievalQA.from_chain_type(
        llm=llm,
        chain_type="stuff",
        retriever=retriever,
        return_source_documents=True,
        chain_type_kwargs={"prompt": prompt},
    )

    return chain
