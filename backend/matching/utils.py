from datetime import timedelta
from trips.models import Trip

def find_trip_matches(current_trip):
    time_window_start = current_trip.departure_time - timedelta(minutes=30)
    time_window_end = current_trip.departure_time + timedelta(minutes=30)

    opposite_type = 'request' if current_trip.trip_type == 'offer' else 'offer'

    matches = Trip.objects.filter(
        origin__iexact=current_trip.origin,
        destination__iexact=current_trip.destination,
        trip_type=opposite_type,
        departure_time__range=(time_window_start, time_window_end)
    ).exclude(user=current_trip.user)

    return matches