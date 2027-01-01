import os
import joblib
import numpy as np

from django.conf import settings


class MLService:

    def __init__(self):
        self.model = None
        self.model_path = os.path.join(
            settings.BASE_DIR,
            "api",
            "models",
            "trained_model.pkl"
        )

        self.load_model()

    # Load trained ML model
    def load_model(self):

        try:
            if not os.path.exists(self.model_path):
                raise FileNotFoundError(
                    "Trained model file not found"
                )

            self.model = joblib.load(self.model_path)

            print("ML Model loaded successfully")

        except Exception as e:
            print(f"Error loading model: {str(e)}")
            raise

    # Validate input data
    def validate_input(self, input_data):

        if not isinstance(input_data, (list, tuple)):
            raise ValueError("Input must be a list or tuple")

        if len(input_data) == 0:
            raise ValueError("Input data cannot be empty")

        try:
            features = np.array(input_data, dtype=float)
        except (ValueError, TypeError):
            raise ValueError("Input must contain numeric values")

        if features.ndim != 1:
            raise ValueError("Input must be a one-dimensional list")

        if not np.isfinite(features).all():
            raise ValueError("Input contains invalid numeric values")

        return features.reshape(1, -1)

    # Make prediction
    def predict(self, input_data):

        if self.model is None:
            raise RuntimeError("ML model is not loaded")

        try:
            features = self.validate_input(input_data)

            prediction = self.model.predict(features)

            return {
                "success": True,
                "prediction": prediction.tolist()
            }

        except Exception as e:
            return {
                "success": False,
                "error": str(e)
            }

    # Get prediction probability
    def predict_probability(self, input_data):

        if self.model is None:
            raise RuntimeError("ML model is not loaded")

        try:
            features = self.validate_input(input_data)

            if not hasattr(self.model, "predict_proba"):
                raise ValueError(
                    "Model does not support probability prediction"
                )

            probability = self.model.predict_proba(features)

            return {
                "success": True,
                "probability": probability.tolist()
            }

        except Exception as e:
            return {
                "success": False,
                "error": str(e)
            }


# Create ML service instance
ml_service = MLService()