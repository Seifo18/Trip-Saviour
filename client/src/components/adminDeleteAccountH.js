// src/components/AdminDeleteAccount.js

import React, { useState } from "react";
import axios from "axios";

const AdminDeleteAccount = () => {
  const [username, setUsername] = useState("");
  const [category, setCategory] = useState("seller");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset messages
    setMessage("");
    setError("");

    // Validate inputs
    if (!username) {
      setError("Username is required.");
      return;
    }

    if (!category) {
      setError("Category is required.");
      return;
    }

    setLoading(true);

    try {
      // Send DELETE request to the backend
      const response = await axios.delete(
        "http://localhost:3002/deleteAccount",
        {
          data: { category, username },
        }
      );

      if (response.status === 200) {
        setMessage(response.data.message);
        setUsername("");
        setCategory("seller");
      } else {
        setError("Failed to delete the account.");
      }
    } catch (err) {
      console.error("Error deleting account:", err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("An error occurred while deleting the account.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Admin: Delete User Account</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label htmlFor="username" style={styles.label}>
            Username:
          </label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            style={styles.input}
            required
          />
        </div>

        <div style={styles.formGroup}>
          <label htmlFor="category" style={styles.label}>
            Category:
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={styles.select}
            required
          >
            <option value="seller">Seller</option>
            <option value="tour guide">Tour Guide</option>
            <option value="tourism governor">Tourism Governor</option>
            <option value="advertiser">Advertiser</option>
            <option value="guest">Guest</option>
          </select>
        </div>

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Deleting..." : "Delete Account"}
        </button>
      </form>

      {/* Display success or error messages */}
      {message && <p style={styles.success}>{message}</p>}
      {error && <p style={styles.error}>{error}</p>}
    </div>
  );
};

// Inline styles for the component
const styles = {
  container: {
    padding: "20px",
    maxWidth: "500px",
    margin: "40px auto",
    border: "1px solid #ccc",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9",
    fontFamily: "Arial, sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  formGroup: {
    marginBottom: "15px",
  },
  label: {
    marginBottom: "5px",
    fontWeight: "bold",
    display: "block",
  },
  input: {
    padding: "10px",
    width: "100%",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
  select: {
    padding: "10px",
    width: "100%",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
  button: {
    padding: "10px 15px",
    backgroundColor: "#d9534f",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  success: {
    marginTop: "20px",
    color: "green",
    fontWeight: "bold",
  },
  error: {
    marginTop: "20px",
    color: "red",
    fontWeight: "bold",
  },
};

export default AdminDeleteAccount;
