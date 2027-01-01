import random
from datetime import datetime


def generate_sensor_data(route_id=1):

    current_hour = datetime.now().hour

    # Simulate passenger count based on time
    if 7 <= current_hour <= 10:
        passenger_count = random.randint(35, 60)

    elif 17 <= current_hour <= 20:
        passenger_count = random.randint(40, 65)

    elif 11 <= current_hour <= 16:
        passenger_count = random.randint(15, 35)

    else:
        passenger_count = random.randint(5, 20)

    sensor_data = {
        "route_id": route_id,
        "passenger_count": passenger_count,
        "temperature": round(random.uniform(24, 38), 2),
        "rainfall": round(random.uniform(0, 10), 2),
        "traffic_level": random.randint(1, 5),
        "recorded_at": datetime.now()
    }

    return sensor_data


if __name__ == "__main__":

    data = generate_sensor_data()

    print("SENSOR DATA")
    print("---------------------")

    for key, value in data.items():
        print(f"{key}: {value}")