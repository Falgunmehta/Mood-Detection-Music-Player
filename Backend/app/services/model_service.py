import joblib


class ModelService:

    @staticmethod
    def load_model():

        model = joblib.load(
            "app/models/model_classifier.pkl"
        )

        return model