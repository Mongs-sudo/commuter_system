from rest_framework import serializers
from .models import Trip


class TripSerializer(serializers.ModelSerializer):
    class Meta:
        model = Trip
        fields = [
            'id',
            'trip_type',
            'origin',
            'destination',
            'departure_time',
            'available_seats',
            'distance',
            'price',
            'created_at',
            'user',
        ]
        read_only_fields = ['distance', 'price', 'user']