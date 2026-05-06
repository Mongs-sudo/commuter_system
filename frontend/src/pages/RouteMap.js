import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from "react-leaflet";
import L from "leaflet";
import api from "../services/api";
import "leaflet/dist/leaflet.css";

// Fix icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

function RouteMap() {
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);
  const [info, setInfo] = useState({ distance: 0, duration: 0 });

  // convert place name to coordinates
  const getCoordinates = async (place) => {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${place}`
    );
    const data = await res.json();

    if (data.length === 0) return null;

    return [parseFloat(data[0].lon), parseFloat(data[0].lat)];
  };

  const loadTrips = async () => {
    try {
      const res = await api.get("trips/");
      setTrips(res.data);
    } catch {
      alert("Failed to load trips");
    }
  };

  const loadRoute = async (trip) => {
    const origin = await getCoordinates(trip.origin);
    const destination = await getCoordinates(trip.destination);

    if (!origin || !destination) return;

    try {
      const res = await api.get(
        `trips/route/?origin=${origin}&destination=${destination}`
      );

      // convert [lng, lat] → [lat, lng]
      const coords = res.data.coordinates.map(([lng, lat]) => [lat, lng]);

      setRouteCoords(coords);
      setInfo({
        distance: res.data.distance,
        duration: res.data.duration,
      });
    } catch {
      alert("Failed to load route");
    }
  };

  useEffect(() => {
    loadTrips();
  }, []);

  useEffect(() => {
    if (selectedTrip) {
      loadRoute(selectedTrip);
    }
  }, [selectedTrip]);

  return (
    <div className="container">
      <h2>🗺️ Route Visualization</h2>

      {/* Dropdown */}
      <select
        onChange={(e) =>
          setSelectedTrip(trips.find(t => t.id == e.target.value))
        }
      >
        <option>Select a trip</option>
        {trips.map(trip => (
          <option key={trip.id} value={trip.id}>
            {trip.origin} → {trip.destination}
          </option>
        ))}
      </select>

      {/* Route Info */}
      {info.distance > 0 && (
        <div style={{ margin: "10px 0" }}>
          <strong>Distance:</strong> {info.distance} km |{" "}
          <strong>Duration:</strong> {info.duration} mins
        </div>
      )}

      {/* Map */}
      {routeCoords.length > 0 && (
        <MapContainer
          center={routeCoords[0]}
          zoom={13}
          style={{ height: "500px", marginTop: "20px" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <Marker position={routeCoords[0]}>
            <Popup>Origin</Popup>
          </Marker>

          <Marker position={routeCoords[routeCoords.length - 1]}>
            <Popup>Destination</Popup>
          </Marker>

          <Polyline positions={routeCoords} color="blue" />
        </MapContainer>
      )}
    </div>
  );
}

export default RouteMap;