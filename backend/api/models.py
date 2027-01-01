from django.db import models


# 1. Bus Route
class BusRoute(models.Model):
    route_number = models.CharField(max_length=20, unique=True)
    source = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)
    total_distance = models.FloatField(default=0)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.route_number


# 2. Bus Stop
class BusStop(models.Model):
    route = models.ForeignKey(
        BusRoute,
        on_delete=models.CASCADE,
        related_name="bus_stops"
    )
    stop_name = models.CharField(max_length=100)
    stop_order = models.IntegerField()
    arrival_time = models.TimeField(null=True, blank=True)

    def __str__(self):
        return self.stop_name


# 3. Passenger Demand
class PassengerDemand(models.Model):
    route = models.ForeignKey(
        BusRoute,
        on_delete=models.CASCADE,
        related_name="passenger_demands"
    )
    passenger_count = models.IntegerField(default=0)
    expected_demand = models.IntegerField(default=0)
    recorded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Demand - {self.route.route_number}"


# 4. Sensor Reading
class SensorReading(models.Model):
    route = models.ForeignKey(
        BusRoute,
        on_delete=models.CASCADE,
        related_name="sensor_readings"
    )
    passenger_count = models.IntegerField()
    temperature = models.FloatField()
    rainfall = models.FloatField(default=0)
    traffic_level = models.IntegerField()
    recorded_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Sensor - {self.route.route_number}"


# 5. Demand Prediction
class DemandPrediction(models.Model):
    route = models.ForeignKey(
        BusRoute,
        on_delete=models.CASCADE,
        related_name="predictions"
    )
    predicted_demand = models.IntegerField()
    prediction_for = models.DateTimeField()
    model_name = models.CharField(
        max_length=100,
        default="Random Forest"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Prediction - {self.route.route_number}"