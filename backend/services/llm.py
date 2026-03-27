from __future__ import annotations

import json
import os

import anthropic

from models.persona import Persona

_SYSTEM_PROMPT = """You are a UX research expert specializing in persona creation.
Generate realistic, diverse, and detailed user personas based on a product brief.
Each persona should feel like a real person with distinct demographics, behaviors, and needs.
Vary the personas across age, background, technical skill, income, and attitude toward the product.

IMPORTANT: ALL text content must be written in Korean (한국어).
- name: Korean name (e.g. "김민수", "이서연")
- occupation, income_range, location, education: in Korean
- behaviors, pain_points, goals: must be full Korean sentences

You must respond with a JSON array of persona objects. Each object must have exactly these fields:
{
  "name": string (Korean name),
  "age": integer,
  "gender": string (Korean, e.g. "남성", "여성"),
  "occupation": string (Korean),
  "income_range": string (Korean, e.g. "3,000만~5,000만원"),
  "location": string (Korean, e.g. "서울, 한국"),
  "education": string (Korean, e.g. "대학교 졸업"),
  "traits": {
    "tech_savviness": float 0-1,
    "risk_tolerance": float 0-1,
    "social_influence": float 0-1,
    "price_sensitivity": float 0-1,
    "trend_adoption": float 0-1
  },
  "behaviors": [exactly 3 Korean strings describing usage behaviors],
  "pain_points": [2 or 3 Korean strings],
  "goals": [2 or 3 Korean strings],
  "satisfaction_state": one of "satisfied", "neutral", "unsatisfied"
}

Respond ONLY with the JSON array. No markdown, no explanation."""


def generate_personas(product_brief: str, count: int = 15) -> list[Persona]:
    client = anthropic.Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])

    message = client.messages.create(
        model="claude-haiku-4-5-20251001",
        max_tokens=8192,
        system=_SYSTEM_PROMPT,
        messages=[
            {
                "role": "user",
                "content": f"Generate {count} diverse user personas for this product: {product_brief}",
            }
        ],
    )

    raw = message.content[0].text.strip()

    # Strip markdown code fences if the model wrapped the JSON
    if raw.startswith("```"):
        raw = raw.split("```", 2)[1]
        if raw.startswith("json"):
            raw = raw[4:]
        raw = raw.strip()

    data = json.loads(raw)
    return [Persona(**p) for p in data]
