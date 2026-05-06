from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from trips.models import Trip

class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        trips = Trip.objects.filter(user=user)

        total_trips = trips.count()
        total_spent = sum(t.price for t in trips if t.trip_type == "request")
        total_earned = sum(t.price for t in trips if t.trip_type == "offer")

        return Response({
            "username": user.username,
            "email": user.email,
            "total_trips": total_trips,
            "total_spent": total_spent,
            "total_earned": total_earned
        })