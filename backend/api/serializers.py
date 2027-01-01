from rest_framework import serializers

from .models import (
    SensorReading,
    DemandPrediction
)


class SensorReadingSerializer(serializers.ModelSerializer):

    route_number = serializers.CharField(
        source="route.route_number",
        read_only=True
    )

    class Meta:
        model = SensorReading
        fields = "__all__"


class DemandPredictionSerializer(serializers.ModelSerializer):

    route_number = serializers.CharField(
        source="route.route_number",
        read_only=True
    )

    class Meta:
        model = DemandPrediction
        fields = "__all__"