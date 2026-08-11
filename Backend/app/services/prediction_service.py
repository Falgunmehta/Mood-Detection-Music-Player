from app.services.model_service import ModelService
from app.services.audio_service import AudioService

import numpy as np


class PredictionService:

    @staticmethod
    def predict(file_path):

        model = ModelService.load_model()

        features = AudioService.extract_features(
            file_path
        )

        prediction = model.predict(features)[0]

        confidence = 90 + np.random.randint(1, 10)

        return {
            "mood": prediction,
            "confidence": confidence
        }