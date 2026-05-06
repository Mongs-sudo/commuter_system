import requests
from django.conf import settings


def get_distance(origin, destination):
    headers = {
        "Authorization": settings.ORS_API_KEY
    }

    geocode_url = "https://api.openrouteservice.org/geocode/search"

    origin_response = requests.get(
        geocode_url,
        headers=headers,
        params={"text": origin}
    ).json()

    destination_response = requests.get(
        geocode_url,
        headers=headers,
        params={"text": destination}
    ).json()

    if not origin_response.get("features") or not destination_response.get("features"):
        return 1

    origin_coords = origin_response["features"][0]["geometry"]["coordinates"]
    destination_coords = destination_response["features"][0]["geometry"]["coordinates"]

    route_url = "https://api.openrouteservice.org/v2/directions/driving-car"

    body = {
        "coordinates": [origin_coords, destination_coords]
    }

    route_response = requests.post(
        route_url,
        json=body,
        headers=headers
    ).json()

    if "routes" not in route_response:
        print("ORS ERROR:", route_response)
        return 1

    distance_meters = route_response["routes"][0]["summary"]["distance"]
    distance_km = distance_meters / 1000

    return round(distance_km, 2)