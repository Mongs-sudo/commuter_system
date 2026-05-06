from django.urls import path
from .views import TripListCreateView, TripDetailView, RouteView

urlpatterns = [
    path("", TripListCreateView.as_view()),
    path("<int:pk>/", TripDetailView.as_view()),

    # ✅ NEW ROUTE ENDPOINT
    path("route/", RouteView.as_view()),
]