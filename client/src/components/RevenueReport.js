import React, { useEffect, useState } from "react";
import axios from "axios";

const RevReportT = () => {
  const [salesReport, setSalesReport] = useState(null);
  const [filteredReport, setFilteredReport] = useState(null);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    activity: "",
    itinerary: "",
    date: "",
    month: "",
  });

  useEffect(() => {
    const fetchSalesReport = async () => {
      // Retrieve user information from localStorage
      const user = JSON.parse(localStorage.getItem("user"));
      const username = user?.username || ""; // Set username from localStorage
  
      if (!username) {
        setError("Username is not provided.");
        return;
      }
  
      try {
        const response = await axios.get(`http://localhost:3002/sales-report/${username}`);
        console.log("Sales Report Response:", response.data); // Log the response for debugging
        setSalesReport(response.data);
        setFilteredReport(response.data); // Set filteredReport initially to the full report
      } catch (error) {
        setError(error.response?.data.message || "Error loading sales report");
      }
    };
  
    fetchSalesReport();
  }, []);
  
  

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const applyFilters = () => {
    if (!salesReport) return;

    const filteredItineraries = salesReport.itineraries.filter((itinerary) => {
      const matchesItinerary = filters.itinerary
        ? itinerary.Itinerary_Name.toLowerCase().includes(filters.itinerary.toLowerCase())
        : true;

      const matchesMonth = filters.month
        ? itinerary.month.toLowerCase() === filters.month.toLowerCase()
        : true;

      const matchesDate = filters.date
        ? new Date(itinerary.date).toLocaleDateString() === filters.date
        : true;

      const matchesActivity = filters.activity
        ? itinerary.activity.some((activity) =>
            activity.name.toLowerCase().includes(filters.activity.toLowerCase())
          )
        : true;

      return matchesItinerary && matchesMonth && matchesDate && matchesActivity;
    });

    setFilteredReport({ ...salesReport, itineraries: filteredItineraries });
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!filteredReport) {
    return <div>Loading...</div>;
  }

  const itineraries = Array.isArray(filteredReport.itineraries) ? filteredReport.itineraries : [];
  const totalItineraryRevenue = itineraries.reduce((total, itinerary) => total + parseFloat(itinerary.commission || 0), 0);
  const totalActivityRevenue = itineraries.reduce(
    (total, itinerary) => total + itinerary.activities.reduce((activityTotal, activity) => activityTotal + parseFloat(activity.totalRevenue || 0), 0),
    0
  );

  const totalRevenue = totalItineraryRevenue + totalActivityRevenue;

  return (
    <div>
      <h2>Sales Report for {filteredReport.username}</h2>

      {/* Filter Form */}
      <div>
        <h3>Filter Sales Report</h3>
        <label>
          Activity Name:
          <input type="text" name="activity" value={filters.activity} onChange={handleFilterChange} />
        </label>
        <label>
          Itinerary Name:
          <input type="text" name="itinerary" value={filters.itinerary} onChange={handleFilterChange} />
        </label>
        <label>
          Date (MM/DD/YYYY):
          <input type="text" name="date" value={filters.date} onChange={handleFilterChange} />
        </label>
        <label>
          Month:
          <select name="month" value={filters.month} onChange={handleFilterChange}>
            <option value="">All</option>
            <option value="January">January</option>
            <option value="February">February</option>
            <option value="March">March</option>
            <option value="April">April</option>
            <option value="May">May</option>
            <option value="June">June</option>
            <option value="July">July</option>
            <option value="August">August</option>
            <option value="September">September</option>
            <option value="October">October</option>
            <option value="November">November</option>
            <option value="December">December</option>
          </select>
        </label>
        <button onClick={applyFilters}>Apply Filters</button>
      </div>

      <p><strong>Total Itinerary Revenue:</strong> ${totalItineraryRevenue.toFixed(2)}</p>
      <p><strong>Total Activity Revenue:</strong> ${totalActivityRevenue.toFixed(2)}</p>
      <h3><strong>Total Revenue:</strong> ${totalRevenue.toFixed(2)}</h3>

      <h3>Itineraries by {filteredReport.username}</h3>
      <ul>
        {itineraries.map((itinerary) => (
          <li key={itinerary._id}>
            <strong>Name:</strong> {itinerary.Itinerary_Name} <br />
            <strong>Tour Guide Name:</strong> {itinerary.tourGuideName} <br />
            <strong>Date:</strong> {new Date(itinerary.date).toLocaleDateString()} <br />
            <strong>Month:</strong> {itinerary.month} <br />
            <strong>Price:</strong> ${itinerary.price} <br />
            <strong>Commission:</strong> ${itinerary.commission} <br />

            <h4>Activities:</h4>
            {itinerary.activity && itinerary.activity.length > 0 ? (
              <ul>
                {itinerary.activity.map((activity, index) => (
                  <li key={index}>
                    <strong>Activity Name:</strong> {activity.name} <br />
                    <strong>Price:</strong> ${activity.price} <br />
                    <strong>Bookings:</strong> {activity.bookings} <br />
                    <strong>Date:</strong> {new Date(activity.date).toLocaleDateString()} <br />
                    <strong>Month:</strong> {activity.month} <br />
                    <strong>Revenue:</strong> ${activity.totalRevenue} <br />
                  </li>
                ))}
              </ul>
            ) : (
              <p>No activities found for this itinerary.</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RevReportT;
const mongoose = require("mongoose");