import os
import joblib
import numpy as np
import pandas as pd

from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score


BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_DIR = os.path.join(BASE_DIR, "saved_models")

MODEL_PATH = os.path.join(
    MODEL_DIR,
    "demand_forecasting.pkl"
)


def generate_training_data():

    np.random.seed(42)

    rows = []

    for _ in range(3000):

        route_id = np.random.randint(1, 11)

        hour = np.random.randint(0, 24)

        day = np.random.randint(0, 7)

        temperature = np.random.uniform(20, 40)

        rainfall = np.random.uniform(0, 10)

        traffic = np.random.randint(1, 6)

        if 7 <= hour <= 10 or 17 <= hour <= 20:
            base_demand = 45
        elif 11 <= hour <= 16:
            base_demand = 25
        else:
            base_demand = 10

        passenger_count = np.random.randint(5, 35)

        demand = (
            base_demand
            + passenger_count * 0.45
            + traffic * 2
            + rainfall * 0.4
            - abs(30 - temperature) * 0.15
            + (5 if day < 5 else -3)
            + np.random.normal(0, 4)
        )

        rows.append([
            route_id,
            hour,
            day,
            int(day >= 5),
            temperature,
            rainfall,
            traffic,
            passenger_count,
            max(0, round(demand))
        ])

    columns = [
        "route_id",
        "hour",
        "day_of_week",
        "is_weekend",
        "temperature",
        "rainfall",
        "traffic_level",
        "passenger_count",
        "demand"
    ]

    return pd.DataFrame(rows, columns=columns)


def train_model():

    df = generate_training_data()

    X = df.drop("demand", axis=1)

    y = df["demand"]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42
    )

    model = RandomForestRegressor(
        n_estimators=150,
        max_depth=12,
        random_state=42,
        n_jobs=-1
    )

    model.fit(X_train, y_train)

    predictions = model.predict(X_test)

    mae = mean_absolute_error(y_test, predictions)

    r2 = r2_score(y_test, predictions)

    os.makedirs(MODEL_DIR, exist_ok=True)

    joblib.dump(model, MODEL_PATH)

    print("MODEL TRAINED SUCCESSFULLY")

    print("Mean Absolute Error:", round(mae, 2))

    print("R2 Score:", round(r2, 3))

    return model


if __name__ == "__main__":
    train_model()