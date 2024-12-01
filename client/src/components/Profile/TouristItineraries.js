import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Tourist.css";

const TouristItinerary = () => {
  const [itineraries, setItineraries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [budget, setBudget] = useState("");
  const [date, setDate] = useState("");
  const [preferences, setPreferences] = useState([]);
  const [language, setLanguage] = useState("");
  const [sortBy, setSortBy] = useState("");

  const availablePreferences = [
    "historic areas",
    "beaches",
    "family friendly",
    "shopping",
    "budget friendly",
  ];

  // Fetch itineraries based on filters
  const fetchItineraries = async () => {
    setLoading(true);
    let queryParams = [];

    // Add filters to query parameters
    if (budget) queryParams.push(`budget=${budget}`);
    if (date) queryParams.push(`date=${date}`);
    if (preferences.length > 0)
      queryParams.push(`preferences=${preferences.join(",")}`);
    if (language) queryParams.push(`language=${language}`);
    if (sortBy) queryParams.push(`sortBy=${sortBy}`);

    const queryString =
      queryParams.length > 0 ? `?${queryParams.join("&")}` : "";

    try {
      const response = await axios.get(
        `http://localhost:3002/itineraries-filter${queryString}`
      );
      setItineraries(response.data);
    } catch (error) {
      setError("Error fetching itineraries.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItineraries();
  }, [budget, date, preferences, language, sortBy]);

  // Handle preference selection
  const handlePreferenceChange = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map(
      (option) => option.value
    );
    setPreferences(selectedOptions);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="itinerary-container">
      {/* Filters Section */}
      <div className="filters">
        <h3>Filter Itineraries</h3>
        <div>
          <label>Budget:</label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />
        </div>
        <div>
          <label>Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div>
          <label>Preferences:</label>
          <select
            multiple
            value={preferences}
            onChange={handlePreferenceChange}
          >
            {availablePreferences.map((pref) => (
              <option key={pref} value={pref}>
                {pref}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Language:</label>
          <input
            type="text"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          />
        </div>
        <div>
          <label>Sort By:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="">None</option>
            <option value="price">Price (Low to High)</option>
            <option value="rating">Rating (High to Low)</option>
          </select>
        </div>
      </div>

      {/* Itineraries Section */}
      <main className="content container">
        {itineraries.map((itinerary) => (
          <section className="itinerary-section rounded-3" key={itinerary._id}>
            <h2 className="itinerary-name p-3 text-white">{itinerary.Itinerary_Name}</h2>
            <div className="row">
              {/* Timeline Section */}
              <div className="day-plan p-5 text-start col-8">
                <p className="text-start fw-bold">
                  {new Date(itinerary.date_time).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <ul className="schedule">
                  {itinerary.activity.map((act, index) => (
                    <li key={index}>
                      <span className="border rounded-pill time text-center px-3">
                        {act.time}
                      </span>{" "}
                      {act.name}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Places to be Visited */}
              <aside className="sidebar-tourist p-5">
                <div className="other-attractions rounded-3 py-3">
                  <p className="title-itinerary text-center rounded-pill ms-5">Places to be Visited</p>
                  <ul
                    style={{
                      listStyleType: "disc",
                      paddingLeft: "20px",
                      margin: "0",
                    }}
                  >
                    {itinerary.locationToBeVisited.map((place, index) => (
                      <li key={index} style={{ marginBottom: "5px" }}>
                        {place}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Accessibility Section */}
                <div className="other-attractions rounded-3 py-3">
                  <p className="title-itinerary text-center rounded-pill ms-5">Accessibility</p>
                  <ul>
                    {itinerary.accessibility.map((access, index) => (
                      <li key={index}>{access}</li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};

export default TouristItinerary;
