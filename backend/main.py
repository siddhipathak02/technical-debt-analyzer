from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from analyzer import run_full_analysis

app = FastAPI(title="Technical Debt Analyzer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class RepoRequest(BaseModel):
    url: str

@app.get("/")
def root():
    return {"status": "DebtScan API running"}

@app.post("/analyze")
def analyze(req: RepoRequest):
    return run_full_analysis(req.url)

@app.get("/health")
def health():
    return {"ok": True}