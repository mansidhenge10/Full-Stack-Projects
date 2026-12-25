
from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.database import Base, engine
from app.models import Task
from app.routers.tasks import router as tasks_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="TaskFlow Tasks Service",
    description="Task management microservice for TaskFlow",
    version="1.0.0",
    lifespan=lifespan,
)


@app.get("/")
def root():
    return {
        "message": "TaskFlow Tasks Service is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "tasks-service"
    }


app.include_router(tasks_router)
