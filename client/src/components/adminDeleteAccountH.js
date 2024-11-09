// src/components/AdminDeleteAccount.js

import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminDeleteAccount = () => {
  const [username, setUsername] = useState("");
  const [category, setCategory] = useState("seller");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [requests, setRequests] = useState([]);

  // Fetch deletion requests on component mount
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await axios.get("http://localhost:3002/Requests");
        setRequests(response.data); // Assume response.data is an array of requests
      } catch (err) {
        console.error("Error fetching requests:", err);
        setError("Failed to fetch account deletion requests.");
      }
    };

    fetchRequests();
  }, []);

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

  // Handle request status update (accept/reject)
  const handleUpdateRequestStatus = async (requestId, status) => {
    try {
      const response = await axios.put("http://localhost:3002/Requests/status", {
        requestId,
        status,
      });

      if (response.status === 200) {
        setMessage(`Request ${status} successfully.`);
        setRequests(
          requests.map((req) =>
            req._id === requestId ? { ...req, status } : req
          )
        );
      }
    } catch (err) {
      console.error("Error updating request status:", err);
      setError("Failed to update request status.");
    }
  };


  return (
    <div style={styles.container}>
      <h2>Admin: Delete User Account</h2>
      {/* Account Deletion Form */}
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
       {/* View and Process Deletion Requests Section */}
       <div style={styles.section}>
        <h3>Account Deletion Requests</h3>
        {requests.length > 0 ? (
          <ul style={styles.list}>
            {requests.map((request) => (
              <li key={request._id} style={styles.listItem}>
                <strong>Username:</strong> {request.Username} <br />
                <strong>Status:</strong> {request.status} <br />
                <strong>Request Date:</strong>{" "}
                {new Date(request.requestDate).toLocaleString()} <br />
                <button
                  style={styles.acceptButton}
                  onClick={() =>
                    handleUpdateRequestStatus(request._id, "accepted")
                  }
                >
                  Accept
                </button>
                <button
                  style={styles.rejectButton}
                  onClick={() =>
                    handleUpdateRequestStatus(request._id, "rejected")
                  }
                >
                  Reject
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>No account deletion requests available.</p>
        )}
      </div>
    </div>
  );
};

// Inline styles for the component
const styles = {
  container: {
    padding: "20px",
    maxWidth: "700px",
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
  section: {
    marginTop: "30px",
  },
  list: {
    listStyle: "none",
    padding: "0",
  },
  listItem: {
    marginBottom: "20px",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
  acceptButton: {
    padding: "5px 10px",
    marginRight: "10px",
    backgroundColor: "#5cb85c",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  rejectButton: {
    padding: "5px 10px",
    backgroundColor: "#d9534f",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default AdminDeleteAccount;
