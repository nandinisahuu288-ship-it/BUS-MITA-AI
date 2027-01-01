from django.urls import path
from . import views

urlpatterns = [

    # Existing APIs
    path("routes/", views.routes_api),
    path("stops/", views.stops_api),
    path("demand/", views.demand_api),

    # Sensor APIs
    path(
        "sensor/simulate/<int:route_id>/",
        views.simulate_sensor
    ),

    path(
        "sensor/readings/",
        views.sensor_readings
    ),

    # Machine Learning APIs
    path(
        "predict/<int:route_id>/",
        views.predict_passengers
    ),

    path(
        "predictions/",
        views.prediction_history
    ),
]