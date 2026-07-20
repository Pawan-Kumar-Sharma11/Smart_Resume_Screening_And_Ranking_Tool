from fastapi import APIRouter
from pydantic import BaseModel
from app.ai.matching_engine import ats_score, recommendation

router = APIRouter(tags=["Screening"])


class ScreeningRequest(BaseModel):

    candidate: dict

    job_description: str


@router.post("/screen")

def screen_resume(request: ScreeningRequest):

    result = ats_score(

        request.candidate,

        request.job_description

    )

    result["recommendation"] = recommendation(

        result["final"]

    )

    return result