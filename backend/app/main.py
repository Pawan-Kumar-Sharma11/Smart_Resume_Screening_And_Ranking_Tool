from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.uploads import router as upload_router
from app.api.screening import router as screening_router
from app.api.dataset import router as dataset_router

app = FastAPI(
    title="AI Resume Screening System"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routers
app.include_router(upload_router)
app.include_router(screening_router)
app.include_router(dataset_router)

@app.get("/")
def home():
    return {
        "message": "AI Resume Screening API Running"
    }

