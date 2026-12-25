
from fastapi import FastAPI

from app.routers.auth import router as auth_router

app = FastAPI(
    title="TaskFlow Auth Service",
    description="Authentication microservice for TaskFlow",
    version="1.0.0",
)


@app.get("/")
def root():
    return {
        "message": "TaskFlow Auth Service is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "auth-service"
    }


app.include_router(auth_router)
