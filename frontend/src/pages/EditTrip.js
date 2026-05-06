import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function EditTrip() {
  const { id } = useParams();
  const [form, setForm] = useState({});

  const loadTrip = useCallback(async () => {
    try {
      const response = await api.get(`trips/${id}/`);
      setForm(response.data);
    } catch {
      alert("Failed to load trip");
    }
  }, [id]);

  useEffect(() => {
    loadTrip();
  }, [loadTrip]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`trips/${id}/`, form);
      alert("Trip updated");
    } catch {
      alert("Update failed");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Edit Trip</h2>

        <form onSubmit={handleUpdate}>
          <input name="origin" value={form.origin || ""} onChange={handleChange} />
          <input name="destination" value={form.destination || ""} onChange={handleChange} />
          <input
            type="datetime-local"
            name="departure_time"
            value={form.departure_time || ""}
            onChange={handleChange}
          />

          <button type="submit">Update</button>
        </form>
      </div>
    </div>
  );
}

export default EditTrip;