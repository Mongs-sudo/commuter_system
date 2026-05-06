from django.db import models
from users.models import User
from .openrouteservice_api import get_distance

def calculate_fare(distance):
    base_fare = 50
    rate_per_km = 20
    return base_fare + (distance * rate_per_km)


class Trip(models.Model):
    TRIP_TYPES = (
        ('offer', 'Offer'),
        ('request', 'Request'),
    )

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    trip_type = models.CharField(max_length=10, choices=TRIP_TYPES)
    origin = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)
    departure_time = models.DateTimeField()
    available_seats = models.IntegerField(default=1)

    distance = models.FloatField(default=1)

    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        self.distance = get_distance(self.origin, self.destination)
        self.price = calculate_fare(self.distance)
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.user.username} - {self.origin} to {self.destination}"