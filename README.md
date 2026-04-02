# SmartSupport AI 🤖
### Powered by [RByte.ai](https://rbyte.ai) · *Learn. Build. Deploy.*

A production-ready **RAG-based Customer Support Chatbot** built with FastAPI, ReactJS, LangChain, OpenAI, and ChromaDB.

---

## ✨ Features

- **Document Ingestion** — Upload `.txt` or `.pdf` files; they're chunked, embedded and stored in a local ChromaDB vector store
- **RAG-powered Chat** — Questions are answered strictly from your documents using LangChain RetrievalQA + GPT-4o-mini
- **Source Transparency** — Each bot response shows collapsible source snippet previews
- **RByte.ai Branding** — Dark theme (`#0F0F0F` bg, `#7C3AED` purple accent), clean Inter font UI
- **Drag & Drop Upload** — Intuitive file upload with live chunk count feedback

---

## 🗂 Project Structure

```
smartsupport-ai/
├── backend/
│   ├── main.py          # FastAPI app — /ingest, /chat, /health endpoints
│   ├── ingest.py        # Document loading, chunking, embedding → ChromaDB
│   ├── chain.py         # LangChain RetrievalQA chain (gpt-4o-mini + ChromaDB)
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.js
│   │   ├── index.css           # Global dark theme styles
│   │   └── components/
│   │       ├── Header.jsx      # RByte.ai navbar
│   │       ├── UploadSection.jsx  # Drag-and-drop file uploader
│   │       ├── ChatWindow.jsx  # Full chat interface with bubbles
│   │       └── SourceSnippets.jsx # Collapsible source previews
│   └── package.json
└── README.md
```

---

## 🚀 Setup & Running

### Prerequisites
- Python 3.9+
- Node.js 18+
- An [OpenAI API key](https://platform.openai.com/api-keys)

---

### Backend

```bash
cd backend

# 1. Install Python dependencies
pip install -r requirements.txt

# 2. Configure environment variables
cp .env.example .env
# Edit .env and add your OpenAI API key:
#   OPENAI_API_KEY=sk-...

# 3. Start the FastAPI server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at **http://localhost:8000**

Interactive docs: **http://localhost:8000/docs**

---

### Frontend

```bash
cd frontend

# 1. Install Node dependencies
npm install

# 2. Start the React dev server
npm start
```

The UI will open at **http://localhost:3000**

> The React app proxies `/ingest` and `/chat` requests to `http://localhost:8000` automatically (via the `"proxy"` field in `package.json`).

---

## 🔌 API Reference

### `GET /health`
```json
{ "status": "ok" }
```

### `POST /ingest`
**Form Data:** `file` — a `.txt` or `.pdf` file

**Response:**
```json
{ "status": "success", "chunks_created": 42 }
```

### `POST /chat`
**Body:**
```json
{
  "question": "What is your refund policy?",
  "chat_history": []
}
```

**Response:**
```json
{
  "answer": "Our refund policy allows returns within 30 days...",
  "sources": [
    "Our refund policy allows returns within 30 days of purchase...",
    "To initiate a refund, contact support@example.com..."
  ]
}
```

---

## 🛠 Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Backend    | FastAPI + Uvicorn                       |
| RAG Chain  | LangChain `RetrievalQA`                 |
| LLM        | OpenAI `gpt-4o-mini`                    |
| Embeddings | OpenAI `text-embedding-3-small`         |
| Vector DB  | ChromaDB (local, `./chroma_db/`)        |
| PDF Parser | PyPDF                                   |
| Frontend   | React 18 + Axios                        |
| Styling    | Custom CSS (Inter font, dark theme)     |

---

## ⚙️ Configuration

| Variable       | Description                   | Default |
|----------------|-------------------------------|---------|
| `OPENAI_API_KEY` | Your OpenAI API key         | *required* |

ChromaDB stores data locally at `backend/chroma_db/`. Delete this folder to reset the knowledge base.

---

## 📝 Usage

1. Start both servers (backend + frontend)
2. Open **http://localhost:3000**
3. In the **Knowledge Base** panel (left), upload a `.txt` or `.pdf` support document
4. Once indexed, type your question in the chat and press **Enter**
5. SmartSupport AI answers from your document and shows source snippets

---

*Built with ❤️ by RByte.ai — Learn. Build. Deploy.*
