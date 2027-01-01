from django.test import TestCase

from .models import Route, Bus


class BusMitraTests(TestCase):

    def test_route_creation(self):

        route = Route.objects.create(
            route_number="R101",
            origin="Central Station",
            destination="University",
            distance_km=15
        )

        self.assertEqual(
            route.route_number,
            "R101"
        )

    def test_bus_creation(self):

        bus = Bus.objects.create(
            bus_number="BUS101",
            capacity=50
        )

        self.assertEqual(
            bus.capacity,
            50
        )
        