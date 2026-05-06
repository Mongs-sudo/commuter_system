import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateTrip from "./pages/CreateTrip";
import Matches from "./pages/Matches";
import TripHistory from "./pages/TripHistory";
import EditTrip from "./pages/EditTrip";
import Profile from "./pages/Profile";
import Home from "./pages/Home";
import RouteMap from "./pages/RouteMap";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/login";
  };

  const linkStyle = {
    color: "white",
    marginRight: "15px",
    textDecoration: "none",
    fontWeight: "bold"
  };

  return (
    <Router>

      {/* NAVBAR */}
      <nav style={{
        background: "#1e3a8a",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
        color: "white"
      }}>
        <h3>🚗 Commuter System</h3>

        <div>
          <Link to="/create-trip" style={linkStyle}>Create</Link>
          <Link to="/history" style={linkStyle}>History</Link>
          <Link to="/matches" style={linkStyle}>Matches</Link>
          <Link to="/map" style={linkStyle}>Map</Link>
          <Link to="/profile" style={linkStyle}>Profile</Link>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>
      </nav>

      {/* ROUTES */}
      <div style={{ padding: "20px" }}>
        <Routes>

          {/* PUBLIC */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* PROTECTED */}
          <Route path="/create-trip" element={<ProtectedRoute><CreateTrip /></ProtectedRoute>} />
          <Route path="/matches" element={<ProtectedRoute><Matches /></ProtectedRoute>} />
          <Route path="/history" element={<ProtectedRoute><TripHistory /></ProtectedRoute>} />
          <Route path="/map" element={<ProtectedRoute><RouteMap /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/edit-trip/:id" element={<ProtectedRoute><EditTrip /></ProtectedRoute>} />

        </Routes>
      </div>

    </Router>
  );
}

export default App;