import React, { useEffect, useState } from "react";
import api from "../services/api";

function Profile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await api.get("users/profile/");
      setProfile(response.data);
    } catch {
      alert("Failed to load profile");
    }
  };

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="container">
      <div className="card">
        <h2>User Profile</h2>

        <p><strong>Username:</strong> {profile.username}</p>
        <p><strong>Email:</strong> {profile.email}</p>

        <hr />

        <h3>Statistics</h3>
        <p>Total Trips: {profile.total_trips}</p>
        <p>Total Spent: Ksh {profile.total_spent}</p>
        <p>Total Earned: Ksh {profile.total_earned}</p>
      </div>
    </div>
  );
}

export default Profile;