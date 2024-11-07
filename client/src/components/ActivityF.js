import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; 
import CurrencySelector from "./CurrencySelector"; 

const ActivityF = () => {
  const [activities, setActivities] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const [loading, setLoading] = useState(true);
  const [currency, setCurrency] = useState('USD'); // Default to USD
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate(); 

  // Function to fetch activities
  const fetchActivities = async (sortOption) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:3002/activities-sort`, {
        params: { sortBy: sortOption }
      });
      const activitiesData = response.data;
      setActivities(activitiesData);
    } catch (error) {
      console.error("Error fetching activities:", error);
    } finally {
      setLoading(false);
    }
  };

  // Currency conversion handler
  const handleCurrencyChange = async (selectedCurrency) => {
    setCurrency(selectedCurrency);

    const updatedActivities = await Promise.all(
      activities.map(async (activity) => {
        const response = await axios.get(`http://localhost:3002/api/convert-currency`, {
          params: {
            baseCurrency: 'EGP', // Default base currency
            targetCurrency: selectedCurrency,
            amount: activity.price,
          },
        });
        return { ...activity, convertedPrice: response.data.convertedAmount };
      })
    );

    setActivities(updatedActivities);
  };

  // Fetch activities on component mount or when sortBy value changes
  useEffect(() => {
    fetchActivities(sortBy);
  }, [sortBy]);

  useEffect(() => {
    handleCurrencyChange(currency);
  }, [currency]);

  // Function to handle booking
  const handleBooking = async (activityName) => {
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

  const containerStyle = {
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: "1200px",
    margin: "auto",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  };

  if (loading) return <div style={containerStyle}>Loading activities...</div>;
  if (!loading && activities.length === 0) return <div style={containerStyle}>No activities available at the moment.</div>;

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: "center", color: "#343a40", marginBottom: "30px", fontSize: "2.5rem", fontWeight: "600" }}>Upcoming Activities</h1>
      
       {/* Currency Selector */}
       <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
        <CurrencySelector 
          onCurrencyChange={setCurrency} 
          selectedCurrency={currency} 
        />
      </div>

      {/* Dropdown for sorting */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
        <label>
          <select
            style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ced4da", fontSize: "16px", cursor: "pointer", backgroundColor: "#fff", boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)", width: "250px" }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sort activities by</option>
            <option value="price">Price (Low to High)</option>
            <option value="rating">Rating (High to Low)</option>
          </select>
        </label>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
        {activities.filter(activity => !activity.isFlagged).map((activity) => (
          <div
            key={activity._id}
            style={{ backgroundColor: "#ffffff", borderRadius: "8px", padding: "20px", boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)", transition: "transform 0.3s", textAlign: "center" }}
          >
            <h3 style={{ fontSize: "1.8rem", fontWeight: "600", color: "#007bff", marginBottom: "15px" }}>{activity.name}</h3>
            <p style={{ fontSize: "1rem", color: "#495057", margin: "10px 0" }}>
              <strong>Location:</strong> {activity.location}
            </p>
            <p style={{ fontSize: "1rem", color: "#495057", margin: "10px 0" }}>
              <strong>Date:</strong> {new Date(activity.date).toDateString()}
            </p>
            <p style={{ fontSize: "1rem", color: "#495057", margin: "10px 0" }}>
              <strong>Time:</strong> {activity.time}
            </p>
            <p style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#28a745", marginTop: "10px" }}>
              <strong>Price:</strong> ${activity.convertedPrice || activity.price}
            </p>
            <p style={{ fontSize: "1rem", color: "#495057", margin: "10px 0" }}>
              <strong>Rating:</strong> {activity.rating}/5
            </p>
            <p style={{ fontSize: "1rem", color: "#495057", margin: "10px 0" }}>
              <strong>Category:</strong> {activity.category}
            </p>
            <p style={{ fontSize: "1rem", color: "#495057", margin: "10px 0" }}>
              <strong>Special Discounts:</strong> {activity.specialDiscounts || "N/A"}
            </p>
            <button
              onClick={() => handleBooking(activity.name)}
              style={{ marginTop: "10px", padding: "10px 20px", fontSize: "16px" }}
              disabled={!activity.bookingOpen}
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
