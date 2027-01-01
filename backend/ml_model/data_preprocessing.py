import pandas as pd


FEATURE_COLUMNS = [
    "route_id",
    "hour",
    "day_of_week",
    "is_weekend",
    "temperature",
    "rainfall",
    "traffic_level",
    "passenger_count"
]


def preprocess_data(data):

    df = pd.DataFrame(data)

    df["recorded_at"] = pd.to_datetime(df["recorded_at"])

    df["hour"] = df["recorded_at"].dt.hour

    df["day_of_week"] = df["recorded_at"].dt.dayofweek

    df["is_weekend"] = (
        df["day_of_week"] >= 5
    ).astype(int)

    df = df.dropna(
        subset=FEATURE_COLUMNS
    )

    return df[FEATURE_COLUMNS]


def prepare_prediction_input(data):

    df = pd.DataFrame([data])

    df["recorded_at"] = pd.to_datetime(
        df["recorded_at"]
    )

    df["hour"] = df["recorded_at"].dt.hour

    df["day_of_week"] = df["recorded_at"].dt.dayofweek

    df["is_weekend"] = (
        df["day_of_week"] >= 5
    ).astype(int)

    return df[FEATURE_COLUMNS]