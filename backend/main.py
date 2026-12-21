from fastapi import FastAPI
from pydantic import BaseModel
from typing import Literal

app = FastAPI(title="Titanic Survival API")


class Passenger(BaseModel):
    pclass: Literal[1, 2, 3]
    sex: Literal["male", "female"]
    age: float
    sibsp: int
    parch: int
    fare: float
    embarked: Literal["C", "Q", "S"]


class Prediction(BaseModel):
    survived: bool
    probability: float
    model_version: str = "demo-0.1"


def simple_score(p: Passenger) -> float:
    score = 0.0
    score += 0.4 if p.sex == "female" else -0.4
    score += {1: 0.3, 2: 0.1, 3: -0.2}[p.pclass]
    if p.age < 12:
        score += 0.2
    if p.fare > 50:
        score += 0.1
    return max(0.0, min(1.0, score + 0.5))


@app.post("/api/v1/predict", response_model=Prediction)
def predict(passenger: Passenger):
    prob = simple_score(passenger)
    return Prediction(survived=prob > 0.5, probability=round(prob, 2))


@app.get("/health")
def health():
    return {"status": "ok", "model_version": "demo-0.1"}