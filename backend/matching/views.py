from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from trips.models import Trip
from .utils import find_trip_matches
from .serializers import MatchedTripSerializer

class TripMatchView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, trip_id):
        try:
            trip = Trip.objects.get(id=trip_id, user=request.user)
        except Trip.DoesNotExist:
            return Response({"error": "Trip not found"}, status=404)

        matches = find_trip_matches(trip)
        serializer = MatchedTripSerializer(matches, many=True)

        return Response(serializer.data)