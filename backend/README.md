# Knowledge Hub API

FastAPI + SQLite backend for the local Knowledge Hub application.

## Run locally

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python -m uvicorn main:app --reload --port 8000
```

Open `http://localhost:8000/docs` for the interactive API documentation. The
first startup creates `knowledge_hub.db` and a demo account:

- Email: `lin.xiao@university.edu`
- Password: `knowledge-demo`

The frontend expects the API at `http://localhost:8000`. Set
`NEXT_PUBLIC_API_URL` before starting Next.js when using another address.

## Boundaries

`main.py` contains HTTP schemas, authentication, routing, and business
orchestration. `storage.py` contains SQLite connections, schema creation,
password hashing, and persistence functions. Upload, document parsing,
embedding, and LLM endpoints are intentionally not included yet.
