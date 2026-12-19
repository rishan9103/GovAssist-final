from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from pydantic import BaseModel
from app.database import engine, Base
from app.api.v1.users import router as users_router

app = FastAPI(
    title="GovAssist API",
    description="Government Service AI Assistant",
    version="1.0.0"
)

Base.metadata.create_all(bind=engine)

app.include_router(users_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request structure
class ChatRequest(BaseModel):
    message: str
    language: str = "English"


# Test API
@app.get("/")
def home():
    return {
        "message": "Welcome to GovAssist Backend"
    }


# Health check
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy"
    }


# Chat API - temporary response
@app.post("/api/chat")
def chat(request: ChatRequest):
    return {
        "answer": (
            f"You asked: {request.message}. "
            "The AI response system will be integrated in the RAG stage."
        ),
        "sources": []
    }
