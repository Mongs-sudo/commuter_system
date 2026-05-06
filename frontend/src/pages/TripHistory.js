import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

function TripHistory() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      const response = await api.get("trips/");
      setTrips(response.data);
    } catch (error) {
      alert("Failed to load trip history");
    }
  };

  const deleteTrip = async (id) => {
    try {
      await api.delete(`trips/${id}/`);
      loadTrips();
    } catch {
      alert("Failed to delete trip");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Trip History</h2>

        {trips.length === 0 ? (
          <p>No trips found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Route</th>
                <th>Type</th>
                <th>Fare</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {trips.map((trip) => (
                <tr key={trip.id}>
                  <td>{trip.id}</td>
                  <td>{trip.origin} → {trip.destination}</td>
                  <td>{trip.trip_type}</td>
                  <td>Ksh {trip.price}</td>
                  <td>
                    <Link to={`/edit-trip/${trip.id}`}>
                      <button style={{ marginRight: "5px" }}>Edit</button>
                    </Link>

                    <button
                      onClick={() => deleteTrip(trip.id)}
                      style={{ background: "#dc2626" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default TripHistory;