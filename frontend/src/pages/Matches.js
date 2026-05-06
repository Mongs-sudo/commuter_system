import React, { useEffect, useState } from "react";
import api from "../services/api";

function Matches() {
  const [trips, setTrips] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState("");
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const response = await api.get("trips/");
      setTrips(response.data);
    } catch (error) {
      alert("Failed to load trips");
    }
  };

  const fetchMatches = async () => {
    try {
      const response = await api.get(`matching/${selectedTrip}/`);
      setMatches(response.data);
    } catch (error) {
      alert("Failed to fetch matches");
    }
  };

  return (
    <div>
      <h2>Your Trip Matches</h2>

      <select
        value={selectedTrip}
        onChange={(e) => setSelectedTrip(e.target.value)}
      >
        <option value="">Select Trip</option>

        {trips.map((trip) => (
          <option key={trip.id} value={trip.id}>
            {trip.origin} → {trip.destination}
          </option>
        ))}
      </select>

      <button onClick={fetchMatches}>Find Matches</button>

      <ul>
        {matches.map((match) => (
          <li key={match.id}>
            {match.username} — {match.origin} → {match.destination} — Ksh {match.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Matches;