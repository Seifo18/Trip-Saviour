import React, { useEffect, useState } from "react";
import axios from "axios";

const TourGuideReport = () => {
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");
  const [monthlyReport, setMonthlyReport] = useState({});
  const [selectedMonth, setSelectedMonth] = useState("");
  const [filteredTourists, setFilteredTourists] = useState(0);
  const [availableMonths, setAvailableMonths] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const username = user?.username || "";

    if (!username) {
      setError("Username is not provided.");
      return;
    }

    const fetchTourGuideReport = async () => {
      try {
        const response = await axios.get(`http://localhost:3002/tour-guide-report/${username}`);
        setReport(response.data);
        generateMonthlyReport(response.data);
      } catch (error) {
        setError(error.response?.data.message || "Error loading tour guide report");
      }
    };

    fetchTourGuideReport();
  }, []);

  const generateMonthlyReport = (data) => {
    const monthlyData = {};
    const allMonths = new Set();

    (data.itineraries || []).forEach((itinerary) => {
      const itineraryMonth = new Date(itinerary.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
      });
      allMonths.add(itineraryMonth);
      monthlyData[itineraryMonth] = (monthlyData[itineraryMonth] || 0) + itinerary.totalTourists;

      (itinerary.activities || []).forEach((activity) => {
        const activityMonth = new Date(activity.date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
        });
        allMonths.add(activityMonth);
        monthlyData[activityMonth] = (monthlyData[activityMonth] || 0) + activity.totalTourists;
      });
    });

    const months = Array.from(allMonths).sort();
    setMonthlyReport(monthlyData);
    setAvailableMonths(months);
  };

  const handleMonthChange = (event) => {
    const month = event.target.value;
    setSelectedMonth(month);

    setFilteredTourists(monthlyReport[month] || 0);
  };

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!report) {
    return <div>Loading...</div>;
  }

  const totalTourists = Object.values(monthlyReport).reduce((sum, tourists) => sum + tourists, 0);

  return (
    <div>
      <h2>Tour Guide Report for {report.username}</h2>
      <h3>Total Tourists Across All Itineraries and Activities: {totalTourists}</h3>

      <h3>Select a Month:</h3>
      <select onChange={handleMonthChange} value={selectedMonth}>
        <option value="">Select a Month</option>
        {availableMonths.map((month, index) => (
          <option key={index} value={month}>
            {month}
          </option>
        ))}
      </select>

      {selectedMonth && (
        <div>
          <h3>Total Tourists in {selectedMonth}: {filteredTourists}</h3>
        </div>
      )}

      <h3>Itineraries:</h3>
      {(report.itineraries || []).length > 0 ? (
        <ul>
          {report.itineraries.map((itinerary, index) => (
            <li key={index}>
              <strong>Name:</strong> {itinerary.name} <br />
              <strong>Date:</strong> {new Date(itinerary.date).toLocaleDateString("en-US")} <br />
              <strong>Total Tourists:</strong> {itinerary.totalTourists} <br />
              <strong>Activities:</strong>
              {(itinerary.activity || []).length > 0 ? (
                <ul>
                  {itinerary.activity.map((activity, i) => (
                    <li key={i}>
                      <strong>Name:</strong> {activity.name} <br />
                      <strong>Date:</strong> {new Date(activity.date).toLocaleDateString("en-US")} <br />
                      <strong>Total Tourists:</strong> {activity.totalTourists}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No activities available for this itinerary.</p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>No tourist data available for your itineraries.</p>
      )}
    </div>
  );
};

export default TourGuideReport;
