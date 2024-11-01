import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function DeleteActivity() {
  const [activityName, setActivityName] = useState(""); // Change state variable to activityName
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      await axios.delete(
        `http://localhost:3002/wael/activities/${activityName}`
      ); // Use activityName in the URL
      setMessage("Activity deleted successfully.");
      setActivityName(""); // Clear the input after successful deletion
    } catch (error) {
      setMessage(
        "Error deleting activity. Please check the name and try again."
      );
    }
  };

  return (
    <div>
      <h2>Delete Activity</h2>
      <form onSubmit={handleDelete}>
        <div>
          <label>Activity Name:</label> {/* Update label */}
          <input
            type="text"
            value={activityName}
            onChange={(e) => setActivityName(e.target.value)}
            required
          />
        </div>
        <button type="submit">Delete Activity</button>
      </form>
      {message && <p>{message}</p>}
      <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
    </div>
  );
}

export default DeleteActivity;
