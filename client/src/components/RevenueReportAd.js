import React, { useEffect, useState } from "react";
import axios from "axios";

const RevReportA = () => {
  const [salesReport, setSalesReport] = useState(null);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    activity: "",
    date: "",
    month: "",
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const username = user?.username || "";

    if (!username) {
      setError("Username is not provided.");
      return;
    }

    const fetchSalesReport = async () => {
      try {
        const response = await axios.get(`http://localhost:3002/advertiser-sales-report/${username}`);
        setSalesReport(response.data);
        setFilteredActivities(response.data.activities); // Initially display all activities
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

    const filtered = salesReport.activities.filter((activity) => {
      // Filter by activity name
      const matchesActivity = filters.activity
        ? activity.name.toLowerCase().includes(filters.activity.toLowerCase())
        : true;

      // Filter by month (use toLocaleString to extract month name)
      const activityMonth = new Date(activity.date).toLocaleString("default", { month: "long" });
      const matchesMonth = filters.month
        ? activityMonth.toLowerCase() === filters.month.toLowerCase()
        : true;

      // Filter by specific date (MM/DD/YYYY)
      const activityDate = new Date(activity.date).toLocaleDateString("en-US");
      const matchesDate = filters.date ? activityDate === filters.date : true;

      return matchesActivity && matchesMonth && matchesDate;
    });

    setFilteredActivities(filtered);
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!salesReport) {
    return <div>Loading...</div>;
  }

  const totalActivityRevenue = filteredActivities.reduce(
    (total, activity) => total + parseFloat(activity.totalRevenue || 0),
    0
  );

  return (
    <div>
      <h2>Sales Report for {salesReport.username}</h2>

      {/* Filter Form */}
      <div>
        <h3>Filter Activities</h3>
        <label>
          Activity Name:
          <input
            type="text"
            name="activity"
            value={filters.activity}
            onChange={handleFilterChange}
          />
        </label>
        <label>
          Date (MM/DD/YYYY):
          <input
            type="text"
            name="date"
            value={filters.date}
            onChange={handleFilterChange}
          />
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

      <h3>Total Filtered Activity Revenue: ${totalActivityRevenue.toFixed(2)}</h3>

      <h3>Activities:</h3>
      {filteredActivities.length > 0 ? (
        <ul>
          {filteredActivities.map((activity, index) => (
            <li key={index}>
              <strong>Name:</strong> {activity.name} <br />
              <strong>Price:</strong> ${activity.price} <br />
              <strong>Bookings:</strong> {activity.bookings} <br />
              <strong>Date:</strong> {new Date(activity.date).toLocaleDateString("en-US")} <br />
              <strong>Month:</strong> {new Date(activity.date).toLocaleString("default", { month: "long" })} <br />
              <strong>Total Revenue:</strong> ${activity.totalRevenue}
            </li>
          ))}
        </ul>
      ) : (
        <p>No activities found with the applied filters.</p>
      )}
    </div>
  );
};

export default RevReportA;
