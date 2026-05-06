import requests
from django.conf import settings

from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Trip
from .serializers import TripSerializer


# ==============================
# TRIPS CRUD
# ==============================

class TripListCreateView(generics.ListCreateAPIView):
    serializer_class = TripSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Trip.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class TripDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = TripSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Trip.objects.filter(user=self.request.user)


# ==============================
# REAL ROUTE API (NEW)
# ==============================

class RouteView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        origin = request.GET.get("origin")
        destination = request.GET.get("destination")

        if not origin or not destination:
            return Response({"error": "Missing origin/destination"}, status=400)

        try:
            url = "https://api.openrouteservice.org/v2/directions/driving-car"

            headers = {
                "Authorization": settings.ORS_API_KEY,
                "Content-Type": "application/json"
            }

            body = {
                "coordinates": [
                    [float(origin.split(",")[0]), float(origin.split(",")[1])],
                    [float(destination.split(",")[0]), float(destination.split(",")[1])]
                ]
            }

            res = requests.post(url, json=body, headers=headers)
            data = res.json()

            # 🔴 SAFE parsing (prevents your previous crash)
            if "routes" not in data:
                return Response({"error": data}, status=400)

            route = data["routes"][0]

            coords = route["geometry"]["coordinates"]
            distance = route["summary"]["distance"] / 1000  # km
            duration = route["summary"]["duration"] / 60   # mins

            return Response({
                "coordinates": coords,
                "distance": round(distance, 2),
                "duration": round(duration, 2)
            })

        except Exception as e:
            return Response({"error": str(e)}, status=500)