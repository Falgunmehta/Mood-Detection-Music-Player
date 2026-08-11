from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

import os

from app.services.prediction_service import PredictionService

router = APIRouter()

UPLOAD_DIR = "uploads"

os.makedirs(
    UPLOAD_DIR,
    exist_ok=True
)

@router.post("/predict")
async def predict_mood(
    file: UploadFile = File(...)
):

    file_path = os.path.join(
        UPLOAD_DIR,
        file.filename
    )

    with open(file_path, "wb") as buffer:
        buffer.write(
            await file.read()
        )

    result = PredictionService.predict(
        file_path
    )

    return result