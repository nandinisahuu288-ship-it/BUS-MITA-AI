import math
from datetime import timedelta

from django.http import JsonResponse
from django.utils import timezone
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import (
    BusRoute,
    DemandPrediction,
    SensorReading,
)
from .serializers import (
    DemandPredictionSerializer,
    SensorReadingSerializer,
)
from ml_model.demand_prediction import predict_demand
from ml_model.sensor_simulator import generate_sensor_data


def calculate_fleet_recommendation(predicted_demand, bus_capacity=45):
    buses_needed = max(1, math.ceil(float(predicted_demand) / bus_capacity))
    if predicted_demand >= 135:
        alert_status = "Overcrowded - Dispatch Extra"
        alert_level = "high"
    elif predicted_demand >= 80:
        alert_status = "High Demand"
        alert_level = "medium"
    else:
        alert_status = "Normal - Optimal"
        alert_level = "low"
    return {
        "recommended_buses": buses_needed,
        "alert_status": alert_status,
        "alert_level": alert_level,
    }


def home(request):
    return JsonResponse({"status": "ok", "message": "BUS MITRA AI backend is running!"})


# List all routes (GET) or create a new route (POST)
@api_view(["GET", "POST"])
def routes_api(request):
    if request.method == "POST":
        route_number = request.data.get("route_number")
        source = request.data.get("source")
        destination = request.data.get("destination")
        total_distance = request.data.get("total_distance", 10.0)

        if not route_number or not source or not destination:
            return Response(
                {"error": "route_number, source, and destination are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        route = BusRoute.objects.create(
            route_number=route_number,
            source=source,
            destination=destination,
            total_distance=float(total_distance),
            is_active=True,
        )
        return Response(
            {
                "id": route.id,
                "route_number": route.route_number,
                "source": route.source,
                "destination": route.destination,
                "total_distance": route.total_distance,
                "is_active": route.is_active,
            },
            status=status.HTTP_201_CREATED,
        )

    routes = list(BusRoute.objects.all().order_by("id").values())
    return Response(routes)


@api_view(["GET"])
def stops_api(request):
    return Response([])


@api_view(["GET"])
def demand_api(request):
    predictions = DemandPrediction.objects.all().order_by("-created_at")
    serializer = DemandPredictionSerializer(predictions, many=True)
    return Response(serializer.data)


# Generate and save sensor data (supports optional manual overrides from sliders/presets)
@api_view(["POST"])
def simulate_sensor(request, route_id):
    route, _ = BusRoute.objects.get_or_create(
        id=route_id,
        defaults={
            "route_number": f"R{route_id}",
            "source": "Central Station",
            "destination": f"Stop Zone {route_id}",
            "total_distance": 10.0 + float(route_id),
            "is_active": True,
        },
    )

    generated = generate_sensor_data(route_id)
    passenger_count = request.data.get("passenger_count", generated["passenger_count"])
    temperature = request.data.get("temperature", generated["temperature"])
    rainfall = request.data.get("rainfall", generated["rainfall"])
    traffic_level = request.data.get("traffic_level", generated["traffic_level"])

    reading = SensorReading.objects.create(
        route=route,
        passenger_count=passenger_count,
        temperature=temperature,
        rainfall=rainfall,
        traffic_level=traffic_level,
    )

    serializer = SensorReadingSerializer(reading)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


# View sensor readings
@api_view(["GET"])
def sensor_readings(request):
    readings = SensorReading.objects.all().order_by("-recorded_at")
    serializer = SensorReadingSerializer(readings, many=True)
    return Response(serializer.data)


# Predict future passenger demand + calculate fleet allocation
@api_view(["POST"])
def predict_passengers(request, route_id):
    route, _ = BusRoute.objects.get_or_create(
        id=route_id,
        defaults={
            "route_number": f"R{route_id}",
            "source": "Central Station",
            "destination": f"Stop Zone {route_id}",
            "total_distance": 10.0 + float(route_id),
            "is_active": True,
        },
    )

    reading = SensorReading.objects.filter(route=route).order_by("-recorded_at").first()

    if not reading:
        return Response(
            {"error": "No sensor readings found for this route. Generate a sensor reading first."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    sensor_data = {
        "route_id": route.id,
        "passenger_count": reading.passenger_count,
        "temperature": reading.temperature,
        "rainfall": reading.rainfall,
        "traffic_level": reading.traffic_level,
    }

    result = predict_demand(sensor_data)
    prediction_time = timezone.now() + timedelta(hours=1)
    fleet = calculate_fleet_recommendation(result["predicted_demand"])

    prediction = DemandPrediction.objects.create(
        route=route,
        predicted_demand=result["predicted_demand"],
        prediction_for=prediction_time,
        model_name=result["model"],
    )

    serializer = DemandPredictionSerializer(prediction)
    data = dict(serializer.data)
    data.update(fleet)
    data["route_number"] = route.route_number
    data["route_name"] = f"{route.source} → {route.destination}"

    return Response({
        "message": "Passenger demand predicted successfully",
        "prediction": data,
        "model": result["model"],
        "fleet": fleet,
    })


# View all predictions enriched with fleet recommendation
@api_view(["GET"])
def prediction_history(request):
    predictions = DemandPrediction.objects.select_related("route").all().order_by("-created_at")
    enriched = []
    for p in predictions:
        fleet = calculate_fleet_recommendation(p.predicted_demand)
        item = DemandPredictionSerializer(p).data
        item.update(fleet)
        item["route_number"] = p.route.route_number if p.route else f"R{p.route_id}"
        item["route_name"] = (
            f"{p.route.source} → {p.route.destination}" if p.route else f"Route {p.route_id}"
        )
        enriched.append(item)
    return Response(enriched)