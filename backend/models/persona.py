from __future__ import annotations

import uuid
from enum import Enum
from typing import Annotated

from pydantic import BaseModel, Field


class SatisfactionState(str, Enum):
    satisfied = "satisfied"
    neutral = "neutral"
    unsatisfied = "unsatisfied"


class Traits(BaseModel):
    tech_savviness: Annotated[float, Field(ge=0.0, le=1.0)]
    risk_tolerance: Annotated[float, Field(ge=0.0, le=1.0)]
    social_influence: Annotated[float, Field(ge=0.0, le=1.0)]
    price_sensitivity: Annotated[float, Field(ge=0.0, le=1.0)]
    trend_adoption: Annotated[float, Field(ge=0.0, le=1.0)]


class Position3D(BaseModel):
    x: float = 0.0
    y: float = 0.0
    z: float = 0.0


class Persona(BaseModel):
    id: uuid.UUID = Field(default_factory=uuid.uuid4)
    name: str
    age: int
    gender: str
    occupation: str
    income_range: str
    location: str
    education: str
    traits: Traits
    behaviors: Annotated[list[str], Field(min_length=3, max_length=3)]
    pain_points: Annotated[list[str], Field(min_length=2, max_length=3)]
    goals: Annotated[list[str], Field(min_length=2, max_length=3)]
    satisfaction_state: SatisfactionState
    position_3d: Position3D = Field(default_factory=Position3D)
