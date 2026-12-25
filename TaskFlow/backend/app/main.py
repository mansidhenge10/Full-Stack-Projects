
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import auth, admin, projects, tasks

app = FastAPI(
    title="TaskFlow API",
    description="A project and task management application",
    version="1.0.0",
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routers
app.include_router(auth.router)
app.include_router(admin.router)
app.include_router(projects.router)
app.include_router(tasks.router)


@app.get("/")
def home():
    return {
        "message": "Welcome to TaskFlow API",
        "status": "Running",
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
