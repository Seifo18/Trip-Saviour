import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import CurrencySelector from "./CurrencySelector"; // Ensure to import the CurrencySelector component
import ShareLink from "./ShareLink"; // Import the ShareLink component

const ActivityF = () => {
  const [activities, setActivities] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const [loading, setLoading] = useState(true);
  const [bookedActivities, setBookedActivities] = useState([]); // Track booked activities
  const [message, setMessage] = useState(""); // Loading state
  const navigate = useNavigate(); // Initialize navigate
  const [currency, setCurrency] = useState('USD'); // Default to USD
  const [searchTerm, setSearchTerm] = useState("");

  // Function to fetch activities
  const fetchActivities = async (sortOption) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:3002/activities-sort`, {
        params: { sortBy: sortOption }
      });
      const activitiesData = response.data;

      // Fetch exchange rate for currency conversion
      const exchangeRateResponse = await axios.get(`https://api.exchangerate-api.com/v4/latest/USD`);
      const exchangeRate = exchangeRateResponse.data.rates[currency] || 1;

      // Convert prices for each activity
      const updatedActivities = activitiesData.map((activity) => ({
        ...activity,
        price: (activity.price * exchangeRate).toFixed(2), // Convert price to selected currency
      }));

      setActivities(updatedActivities);
    } catch (error) {
      console.error("Error fetching activities:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch activities on component mount or when sortBy or currency value changes
  useEffect(() => {
    fetchActivities(sortBy);
  }, [sortBy, currency]);

  // Function to handle booking
  const handleBooking = async (activityName, activityPrice) => {
    const user = JSON.parse(localStorage.getItem("user"));
    const username = user ? user.username : null;
    if (!username) {
        alert("You must be logged in to book an activity.");
        return;
    }

    try {
        const response = await axios.post("http://localhost:3002/activities/book-activity", {
            name: activityName,
            username,
        });
        alert(response.data.message);
        setActivities(prevActivities => 
            prevActivities.map(activity => 
                activity.name === activityName ? { ...activity, bookingOpen: false } : activity
            )
        );
    } catch (error) {
        console.error("Error booking activity:", error);
        alert("Failed to book activity. Please check your wallet balance and try again.");
    }
};

  // Inline styles for a professional, modern look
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

  const sortContainerStyle = {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  };

  const selectStyle = {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ced4da",
    fontSize: "16px",
    cursor: "pointer",
    backgroundColor: "#fff",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
    width: "250px", // Set a fixed width for consistency
  };

  const activitiesListStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px",
  };

  const activityCardStyle = {
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.3s",
    textAlign: "center",
  };

  const activityCardHoverStyle = {
    ...activityCardStyle,
    transform: "scale(1.05)",
  };

  const titleStyle = {
    fontSize: "1.8rem",
    fontWeight: "600",
    color: "#007bff",
    marginBottom: "15px",
  };

  const detailStyle = {
    fontSize: "1rem",
    color: "#495057",
    margin: "10px 0",
  };

  const priceStyle = {
    fontSize: "1.2rem",
    fontWeight: "bold",
    color: "#28a745",
    marginTop: "10px",
  };

  if (loading) return <div style={containerStyle}>Loading activities...</div>;
  if (!loading && activities.length === 0) return <div style={containerStyle}>No activities available at the moment.</div>;

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>Upcoming Activities</h1>
      
      {/* Currency Selector */}
      <div style={sortContainerStyle}>
      <CurrencySelector onCurrencyChange={setCurrency} /> 
      </div>

      {/* Dropdown for sorting */}
      <div style={sortContainerStyle}>
        <label>
          <select
            style={selectStyle}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sort activities by</option>
            <option value="price">Price (Low to High)</option>
            <option value="rating">Rating (High to Low)</option>
          </select>
        </label>
      </div>

      <div style={activitiesListStyle}>
        {activities.filter(activity => !activity.isFlagged).map((activity) => (
          <div
            key={activity._id}
            style={activityCardStyle}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <h3 style={titleStyle}>{activity.name}</h3>
            <p style={detailStyle}>
              <strong>Location:</strong> {activity.location}
            </p>
            <p style={detailStyle}>
              <strong>Date:</strong> {new Date(activity.date).toDateString()}
            </p>
            <p style={detailStyle}>
              <strong>Time:</strong> {activity.time}
            </p>
            <p style={priceStyle}>
              <strong>Price:</strong> ${activity.price}
            </p>
            <p style={detailStyle}>
              <strong>Rating:</strong> {activity.rating}/5
            </p>
            <p style={detailStyle}>
              <strong>Category:</strong> {activity.category}
            </p>
            <p style={detailStyle}>
              <strong>Special Discounts:</strong> {activity.specialDiscounts || "N/A"}
            </p>

             {/* Add the ShareLink component here for each activity */}
             <ShareLink type="activity" id={activity._id} />
             
            <button
              onClick={() => handleBooking(activity.name)}
              style={{ marginTop: "10px", padding: "10px 20px", fontSize: "16px" }}
              disabled={!activity.bookingOpen} // Disable if already booked
            >
              {!activity.bookingOpen ? "Booked" : "Book Now"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityF;
