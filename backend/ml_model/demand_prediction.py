import os
import joblib
import pandas as pd

from datetime import datetime, timedelta

from .train_model import train_model, MODEL_PATH


def load_model():

    if not os.path.exists(MODEL_PATH):
        train_model()

    return joblib.load(MODEL_PATH)


def predict_demand(sensor_data):

    model = load_model()

    recorded_at = datetime.now() + timedelta(hours=1)

    input_data = pd.DataFrame([{
        "route_id": sensor_data["route_id"],
        "hour": recorded_at.hour,
        "day_of_week": recorded_at.weekday(),
        "is_weekend": int(recorded_at.weekday() >= 5),
        "temperature": sensor_data["temperature"],
        "rainfall": sensor_data["rainfall"],
        "traffic_level": sensor_data["traffic_level"],
        "passenger_count": sensor_data["passenger_count"]
    }])

    prediction = model.predict(input_data)[0]

    return {
        "predicted_demand": max(0, round(float(prediction))),
        "prediction_for": recorded_at.strftime("%Y-%m-%d %H:%M"),
        "model": "Random Forest Regressor"
    }