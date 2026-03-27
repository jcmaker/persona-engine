from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from models.persona import Persona
from services.llm import generate_personas
from services.umap_service import calculate_positions

app = FastAPI(title="persona-engine API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


class GenerateRequest(BaseModel):
    brief: str
    count: int = 15


@app.post("/personas/generate", response_model=list[Persona])
def personas_generate(req: GenerateRequest):
    try:
        personas = generate_personas(req.brief, req.count)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"LLM error: {e}")

    try:
        personas = calculate_positions(personas)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"UMAP error: {e}")

    return personas
