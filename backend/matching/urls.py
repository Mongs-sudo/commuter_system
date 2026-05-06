from django.urls import path
from .views import TripMatchView

urlpatterns = [
    path('<int:trip_id>/', TripMatchView.as_view(), name='trip-matches'),
]