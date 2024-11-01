import React, { useState, useEffect } from "react";
import axios from "axios";

const ActivitiesView = () => {
  // State variables
  const [advertiserUsername, setAdvertiserUsername] = useState("");
  const [activities, setActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [error, setError] = useState("");
  const [editIndex, setEditIndex] = useState(-1); // Index of the activity being edited
  const [updatedData, setUpdatedData] = useState({}); // Data being edited

  // Fetch all activities on component mount
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3002/advertiser/getAllActivities"
        );
        setActivities(response.data);
        console.log("Fetched Activities:", response.data);
      } catch (err) {
        console.error("Error fetching activities:", err);
        setError("Error fetching activities. Please try again.");
      }
    };

    fetchActivities();
  }, []);

  // Handle input change for advertiserUsername
  const handleAdvertiserUsernameChange = (event) => {
    setAdvertiserUsername(event.target.value);
  };

  // Filter activities based on advertiserUsername
  const handleShowActivities = () => {
    console.log("Advertiser Username Entered:", advertiserUsername);
    const filtered = activities.filter((activity) => {
      const advertiserFromActivity = activity.advertiserUsername;
      return (
        advertiserFromActivity &&
        advertiserFromActivity.toLowerCase() ===
          advertiserUsername.toLowerCase()
      );
    });

    console.log("Filtered Activities:", filtered);

    if (filtered.length === 0) {
      setError("No activities found for this advertiser.");
      setFilteredActivities([]);
    } else {
      setFilteredActivities(filtered);
      setError("");
    }
  };

  // Handle input changes in the edit form
  //   const handleInputChange = (event) => {
  //     const { name, value } = event.target;
  //     setUpdatedData((prev) => ({
  //       ...prev,
  //       [name]: name === "price" ? Number(value) : value, // Convert to number if necessary
  //     }));
  //   };

  // The following functions are commented out to disable Edit and Delete functionalities

  /*
  // Handle updating an activity
  const handleUpdateActivity = async (id) => {
    try {
      const response = await axios.put(
        `http://localhost:3002/advertiser/updateActivity/${id}`,
        updatedData
      );
      setFilteredActivities((prev) =>
        prev.map((activity, index) =>
          index === editIndex ? response.data : activity
        )
      );
      setActivities((prev) =>
        prev.map((activity) => (activity._id === id ? response.data : activity))
      );
      setEditIndex(-1); // Exit edit mode
      setError("");
      console.log("Activity updated successfully");
    } catch (err) {
      console.error("Error updating activity:", err);
      setError("Error updating activity. Please try again.");
    }
  };

  // Handle deleting an activity
  const handleDeleteActivity = async (id) => {
    try {
      await axios.delete(`http://localhost:3002/advertiser/deleteActivity/${id}`);
      setFilteredActivities((prev) =>
        prev.filter((activity) => activity._id !== id)
      );
      setActivities((prev) => prev.filter((activity) => activity._id !== id));
      console.log("Activity deleted successfully");
    } catch (err) {
      console.error("Error deleting activity:", err);
      setError("Error deleting activity. Please try again.");
    }
  };

  // Handle clicking the edit button
  const handleEditClick = (index) => {
    setEditIndex(index);
    setUpdatedData(filteredActivities[index]); // Pre-fill with current data
  };
  */

  // Handle canceling the edit
  const handleCancelEdit = () => {
    setEditIndex(-1);
    setUpdatedData({});
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Activities Search</h1>
      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter Advertiser Username"
          value={advertiserUsername}
          onChange={handleAdvertiserUsernameChange}
          style={styles.input}
        />
        <button onClick={handleShowActivities} style={styles.button}>
          Show Activities
        </button>
      </div>

      {error && <p style={styles.error}>{error}</p>}

      {filteredActivities.length > 0 && (
        <div style={styles.activitiesContainer}>
          <h2 style={styles.subHeader}>Activities:</h2>
          {filteredActivities.map((activity, index) => (
            <div key={activity._id} style={styles.activityBox}>
              <div style={styles.buttonContainer}>
                {/*
                <button
                  onClick={() => handleEditClick(index)}
                  style={styles.editButton}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteActivity(activity._id)}
                  style={styles.deleteButton}
                >
                  Delete
                </button>
                */}
              </div>

              {editIndex === index ? (
                <div style={styles.editContainer}>
                  {/* Editable Fields
                  <label style={styles.label}>Name:</label>
                  <input
                    type="text"
                    name="name"
                    value={updatedData.name || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />

                  <label style={styles.label}>Advertiser Username:</label>
                  <input
                    type="text"
                    name="advertiserUsername"
                    value={updatedData.advertiserUsername || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />

                  <label style={styles.label}>Location:</label>
                  <input
                    type="text"
                    name="location"
                    value={updatedData.location || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />

                  <label style={styles.label}>Description:</label>
                  <textarea
                    name="description"
                    value={updatedData.description || ""}
                    onChange={handleInputChange}
                    style={{ ...styles.input, height: "80px" }}
                  />

                  <label style={styles.label}>Date:</label>
                  <input
                    type="date"
                    name="date"
                    value={updatedData.date ? updatedData.date.substring(0, 10) : ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />

                  <label style={styles.label}>Price:</label>
                  <input
                    type="number"
                    name="price"
                    value={updatedData.price || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />

                  <label style={styles.label}>Category:</label>
                  <input
                    type="text"
                    name="category"
                    value={updatedData.category || ""}
                    onChange={handleInputChange}
                    style={styles.input}
                  />

                  {/* Add other fields as necessary */}
                  {/* 
                  <button
                    onClick={() => handleUpdateActivity(activity._id)}
                    style={styles.button}
                  >
                    Update
                  </button> */}
                  {/* <button
                    onClick={handleCancelEdit}
                    style={styles.cancelButton}
                  >
                    Cancel
                  </button> */}
                </div>
              ) : (
                <div style={styles.activityDetails}>
                  <p>
                    <strong>Name:</strong> {activity.name}
                  </p>
                  <p>
                    <strong>Advertiser Username:</strong>{" "}
                    {activity.advertiserUsername}
                  </p>
                  <p>
                    <strong>Location:</strong> {activity.location}
                  </p>
                  <p>
                    <strong>Description:</strong> {activity.description}
                  </p>
                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(activity.date).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Price:</strong> ${activity.price}
                  </p>
                  <p>
                    <strong>Category:</strong> {activity.category}
                  </p>
                  {activity.pictures && activity.pictures.length > 0 && (
                    <div>
                      <h4>Pictures:</h4>
                      {activity.pictures.map((pic, idx) => (
                        <img
                          key={idx}
                          src={pic}
                          alt={`Activity ${activity.name} - pic ${idx + 1}`}
                          width="150"
                          style={{ marginRight: "10px", marginBottom: "10px" }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Inline styles for the component
const styles = {
  container: {
    padding: "20px",
    maxWidth: "900px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    textAlign: "center",
    marginBottom: "20px",
  },
  inputContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
    flexWrap: "wrap",
  },
  input: {
    padding: "10px",
    width: "70%",
    border: "1px solid #ccc",
    borderRadius: "4px",
    marginBottom: "10px",
  },
  button: {
    padding: "10px 15px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    height: "42px",
    marginBottom: "10px",
  },
  error: {
    color: "red",
    textAlign: "center",
  },
  activitiesContainer: {
    marginTop: "20px",
  },
  subHeader: {
    marginBottom: "10px",
  },
  activityBox: {
    border: "1px solid #ccc",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "4px",
    position: "relative",
  },
  buttonContainer: {
    position: "absolute",
    top: "10px",
    right: "10px",
  },
  editButton: {
    background: "#FFA500",
    color: "white",
    border: "none",
    cursor: "pointer",
    padding: "5px 10px",
    borderRadius: "4px",
    marginRight: "5px",
  },
  deleteButton: {
    background: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
    padding: "5px 10px",
    borderRadius: "4px",
  },
  editContainer: {
    marginTop: "20px",
  },
  label: {
    marginTop: "10px",
    fontWeight: "bold",
    display: "block",
  },
  activityDetails: {
    marginTop: "10px",
  },
  cancelButton: {
    padding: "10px 15px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginTop: "10px",
    marginLeft: "10px",
  },
};

export default ActivitiesView;
