from __future__ import annotations

import numpy as np
from umap import UMAP

from models.persona import Persona, Position3D


def calculate_positions(personas: list[Persona]) -> list[Persona]:
    if len(personas) < 2:
        # UMAP needs at least 2 samples; return as-is for single persona
        return personas

    vectors = np.array(
        [
            [
                p.traits.tech_savviness,
                p.traits.risk_tolerance,
                p.traits.social_influence,
                p.traits.price_sensitivity,
                p.traits.trend_adoption,
            ]
            for p in personas
        ],
        dtype=np.float32,
    )

    n_neighbors = min(15, len(personas) - 1)
    reducer = UMAP(n_components=3, n_neighbors=n_neighbors, random_state=42)
    embedding = reducer.fit_transform(vectors)

    for persona, coords in zip(personas, embedding):
        persona.position_3d = Position3D(
            x=float(coords[0]),
            y=float(coords[1]),
            z=float(coords[2]),
        )

    return personas
