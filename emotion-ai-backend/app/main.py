from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import emotion
from app.config import settings

app = FastAPI(
    title="Real-Time AI Emotion Detection API", 
    description="WebSocket streaming API for facial expression and emotion analytics.",
    version="1.0"
)

# Allow the React dev server to call the API. Lock this down in production.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(emotion.router)

@app.get("/")
def root_check():
    return {
        "status": "success", 
        "message": "Emotion Detection AI Server is up and running...",
        "environment": settings.ENV
    }