import React, { useEffect, useState } from "react";
import axios from "axios";

const TouristReportA = () => {
  const [touristReport, setTouristReport] = useState(null);
  const [error, setError] = useState("");
  const [monthlyReport, setMonthlyReport] = useState({});
  const [selectedMonth, setSelectedMonth] = useState(""); // State to hold the selected month
  const [filteredTourists, setFilteredTourists] = useState(0); // State to hold filtered tourists
  const [availableMonths, setAvailableMonths] = useState([]); // State to store the available months

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const username = user?.username || "";

    if (!username) {
      setError("Username is not provided.");
      return;
    }

    const fetchTouristReport = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3002/advertiser-tourist-report/${username}`
        );
        setTouristReport(response.data);
        generateMonthlyReport(response.data);
      } catch (error) {
        setError(error.response?.data.message || "Error loading tourist report");
      }
    };

    fetchTouristReport();
  }, []);

  const generateMonthlyReport = (data) => {
    const monthlyData = {};
    const allMonths = new Set(); // Set to store unique month-year combinations

    // Loop through activities and collect month information
    (data.activities || []).forEach((activity) => {
      const activityMonth = new Date(activity.date).toLocaleDateString("en-US", { year: 'numeric', month: 'short' });
      allMonths.add(activityMonth);
      monthlyData[activityMonth] = (monthlyData[activityMonth] || 0) + activity.totalTourists;
    });

    // Fill in all months, even those with no data
    const months = Array.from(allMonths).sort(); // Sort months alphabetically or by date
    setMonthlyReport(monthlyData);
    setAvailableMonths(months);
  };

  // Handle month selection
  const handleMonthChange = (event) => {
    const month = event.target.value;
    setSelectedMonth(month);
    
    if (monthlyReport[month]) {
      setFilteredTourists(monthlyReport[month]);
    } else {
      setFilteredTourists(0);
    }
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!touristReport) {
    return <div>Loading...</div>;
  }

  // Calculate the total tourists across all activities
  const totalTourists = touristReport.activities.reduce(
    (sum, activity) => sum + activity.totalTourists,
    0
  );

  return (
    <div>
      <h2>Tourist Report for {touristReport.username}</h2>
      <h3>Total Tourists Across All Activities: {totalTourists}</h3>

      <h3>Select a Month:</h3>
      <select onChange={handleMonthChange} value={selectedMonth}>
        <option value="">Select a Month</option>
        {availableMonths.map((month, index) => (
          <option key={index} value={month}>
            {month} {/* Month in the format "Month Year" */}
          </option>
        ))}
      </select>

      {selectedMonth && (
        <div>
          <h3>Total Tourists in {selectedMonth}: {filteredTourists}</h3>
        </div>
      )}

      <h3>Activities:</h3>
      {touristReport.activities.length > 0 ? (
        <ul>
          {touristReport.activities.map((activity, index) => (
            <li key={index}>
              <strong>Name:</strong> {activity.name} <br />
              <strong>Date:</strong> {new Date(activity.date).toLocaleDateString("en-US")} <br />
              <strong>Total Tourists:</strong> {activity.totalTourists}
            </li>
          ))}
        </ul>
      ) : (
        <p>No tourist data available for your activities.</p>
      )}
    </div>
  );
};

export default TouristReportA;
