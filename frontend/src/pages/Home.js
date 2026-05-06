import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.overlay}>
        <h1 style={styles.title}>🚗 Intelligent Commuter System</h1>

        <p style={styles.subtitle}>
          Smart Carpooling & Trip Matching Platform for Efficient Urban Travel
        </p>

        <div style={styles.buttonGroup}>
          <Link to="/login">
            <button style={styles.primaryBtn}>Login</button>
          </Link>

          <Link to="/register">
            <button style={styles.secondaryBtn}>Register</button>
          </Link>
        </div>

        <div style={styles.features}>
          <p>✔ Find ride matches instantly</p>
          <p>✔ Share travel costs efficiently</p>
          <p>✔ Smart fare estimation</p>
        </div>
      </div>
    </div>
  );
}

/* STYLES */

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(to right, #1e3a8a, #2563eb)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white"
  },

  overlay: {
    textAlign: "center",
    maxWidth: "600px",
    padding: "20px"
  },

  title: {
    fontSize: "42px",
    marginBottom: "10px"
  },

  subtitle: {
    fontSize: "18px",
    marginBottom: "30px",
    lineHeight: "1.5"
  },

  buttonGroup: {
    marginBottom: "30px"
  },

  primaryBtn: {
    padding: "12px 25px",
    marginRight: "10px",
    border: "none",
    borderRadius: "6px",
    background: "white",
    color: "#1e3a8a",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px"
  },

  secondaryBtn: {
    padding: "12px 25px",
    border: "2px solid white",
    borderRadius: "6px",
    background: "transparent",
    color: "white",
    cursor: "pointer",
    fontSize: "16px"
  },

  features: {
    marginTop: "20px",
    fontSize: "14px",
    opacity: 0.9
  }
};

export default Home;