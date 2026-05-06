import React, { useState } from "react";
import api from "../services/api";

function CreateTrip() {
  const [form, setForm] = useState({
    trip_type: "offer",
    origin: "",
    destination: "",
    departure_time: "",
    available_seats: "",
    price: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("trips/", form);
      alert("Trip created successfully");
    } catch (error) {
      alert("Failed to create trip");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Create Trip</h2>

        <form onSubmit={handleSubmit}>
          <select name="trip_type" onChange={handleChange}>
            <option value="offer">Offer Ride</option>
            <option value="request">Request Ride</option>
          </select>

          <input name="origin" placeholder="Origin" onChange={handleChange} />
          <input name="destination" placeholder="Destination" onChange={handleChange} />
          <input name="departure_time" type="datetime-local" onChange={handleChange} />
          <input name="available_seats" placeholder="Seats" onChange={handleChange} />
          <input name="price" placeholder="Price" onChange={handleChange} />

          <button type="submit">Create Trip</button>
        </form>
      </div>
    </div>
  );
}

export default CreateTrip;