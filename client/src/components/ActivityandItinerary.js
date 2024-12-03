
import React, { useEffect, useState } from "react";
import axios from "axios";

const ActivitiesandItineraries = () => {
  const [activities, setActivities] = useState([]);
  const [itineraries, setItineraries] = useState([]);
  const [loadingActivities, setLoadingActivities] = useState(true);
  const [loadingItineraries, setLoadingItineraries] = useState(true);
  const [flaggingId, setFlaggingId] = useState(null);

  // Function to fetch activities
  const fetchActivities = async () => {
    setLoadingActivities(true);
    try {
      const response = await axios.get("http://localhost:3002/activities-sort");
      setActivities(response.data);
    } catch (error) {
      console.error("Error fetching activities:", error);
    } finally {
      setLoadingActivities(false);
    }
  };

  // Function to fetch itineraries
  const fetchItineraries = async () => {
    setLoadingItineraries(true);
    try {
      const response = await axios.get("http://localhost:3002/itineraries-filter");
      setItineraries(response.data);
    } catch (error) {
      console.error("Error fetching itineraries:", error);
    } finally {
      setLoadingItineraries(false);
    }
  };

  // Function to toggle the flag status
 // Update the toggleFlag function
const toggleFlag = async (id, type, isFlagged) => {
  try {
    setFlaggingId(id);

    // Find the complete item data
    const item = type === "activities" 
      ? activities.find(a => a._id === id)
      : itineraries.find(i => i._id === id);

    console.log("Flagging item:", item); // Debug log

    const url = type === "activities" 
      ? `http://localhost:3002/activities/${id}` 
      : `http://localhost:3002/itinerary/${id}`;

    // Structure the request data
    const requestData = type === "activities" 
      ? {
          ...item,
          isFlagged: !isFlagged,
          advertiserUsername: item.advertiserUsername, // Make sure this exists
          name: item.name
        }
      : {
          ...item,
          isFlagged: !isFlagged,
          tourGuideName: item.tourGuideName,
          Itinerary_Name: item.Itinerary_Name
        };

    console.log("Sending request:", requestData); // Debug log

    const response = await axios.put(url, requestData);
    console.log("Response:", response.data); // Debug log

    // Update local state
    if (type === "activities") {
      setActivities(prevActivities =>
        prevActivities.map(activity =>
          activity._id === id ? { ...activity, isFlagged: !activity.isFlagged } : activity
        )
      );
    } else {
      setItineraries(prevItineraries =>
        prevItineraries.map(itinerary =>
          itinerary._id === id ? { ...itinerary, isFlagged: !itinerary.isFlagged } : itinerary
        )
      );
    }
  } catch (error) {
    console.error("Error flagging the item:", error.response?.data || error.message);
  } finally {
    setFlaggingId(null);
  }
};

  // Fetch activities and itineraries on component mount
  useEffect(() => {
    fetchActivities();
    fetchItineraries();
  }, []);

  // Styles
  const containerStyle = {
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: "1200px",
    margin: "auto",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  };

  const headerStyle = {
    textAlign: "center",
    color: "#343a40",
    marginBottom: "30px",
    fontSize: "2.5rem",
    fontWeight: "600",
  };

  const itemCardStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    marginBottom: "20px",
    textAlign: "center",
  };

  const titleStyle = {
    fontSize: "1.8rem",
    fontWeight: "600",
    color: "#007bff",
    marginBottom: "15px",
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>Activities and Itineraries</h1>

      {/* Activities Section */}
      <div>
        <h2 style={{ ...headerStyle, fontSize: "2rem" }}>Activities</h2>
        {loadingActivities ? (
          <p>Loading activities...</p>
        ) : activities.length > 0 ? (
          activities.map((activity) => (
            <div key={activity._id} style={itemCardStyle}>
              <h3 style={titleStyle}>{activity.name}</h3>
              <p><strong>Location:</strong> {activity.location}</p>
              <p><strong>Date:</strong> {new Date(activity.date).toDateString()}</p>
              <button onClick={() => toggleFlag(activity._id, "activities", activity.isFlagged)}>
                {activity.isFlagged ? "Unflag" : "Flag"}
              </button>
            </div>
          ))
        ) : (
          <p>No activities available.</p>
        )}
      </div>

      {/* Itineraries Section */}
      <div>
        <h2 style={{ ...headerStyle, fontSize: "2rem" }}>Itineraries</h2>
        {loadingItineraries ? (
          <p>Loading itineraries...</p>
        ) : itineraries.length > 0 ? (
          itineraries.map((itinerary) => (
            <div key={itinerary._id} style={itemCardStyle}>
              <h3 style={titleStyle}>Itinerary</h3>
              <p><strong>Location:</strong> {itinerary.locationToBeVisited}</p>
              <p><strong>Date & Time:</strong> {new Date(itinerary.date_time).toLocaleString()}</p>
              <button onClick={() => toggleFlag(itinerary._id, "itineraries", itinerary.isFlagged)}>
                {itinerary.isFlagged ? "Unflag" : "Flag"}
              </button>
            </div>
          ))
        ) : (
          <p>No itineraries available.</p>
        )}
      </div>
    </div>
  );
};

export default ActivitiesandItineraries;
