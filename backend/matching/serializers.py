from rest_framework import serializers
from trips.models import Trip

class MatchedTripSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username')

    class Meta:
        model = Trip
        fields = [
            'id',
            'username',
            'trip_type',
            'origin',
            'destination',
            'departure_time',
            'available_seats',
            'price'
        ]