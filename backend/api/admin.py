from django.contrib import admin
from .models import (
    BusRoute,
    BusStop,
    PassengerDemand,
    SensorReading,
    DemandPrediction
)

admin.site.register(BusRoute)
admin.site.register(BusStop)
admin.site.register(PassengerDemand)
admin.site.register(SensorReading)
admin.site.register(DemandPrediction)