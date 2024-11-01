import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const HistoricalPlaces = () => {
  const [historicalPlaces, setHistoricalPlaces] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Fetch historical places when the component loads
  useEffect(() => {
    const fetchHistoricalPlaces = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3002/getHistoricalPlaces"
        );
        setHistoricalPlaces(response.data);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Failed to load historical places. Please try again.");
        setHistoricalPlaces([]);
      }
    };

    fetchHistoricalPlaces();
  }, []);

  return (
    <div>
      {/* Button for Search Historical Places */}
      <div>
        <button onClick={() => navigate("/search-historical-places")}>
          tourism governor crud/create tags for Historical Places
        </button>
        {/* Button for Creating Tags for Historical Places */}
      </div>
      <h3>Historical Places</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {historicalPlaces.length > 0 ? (
        <ul>
          {historicalPlaces.map((place) => (
            <li key={place._id}>
              <h4>{place.name}</h4>
              <p>Location: {place.location}</p>
              <p>Significance: {place.historicalSignificance}</p>
              <p>
                Established: {new Date(place.established).toLocaleDateString()}
              </p>
              <p>Entry Fees (Foreign): {place.entryFeeForeign}</p>
              <p>Entry Fees (Native): {place.entryFeeNative}</p>
              <p>Entry Fees (Student): {place.entryFeeStudent}</p>
              <p>Opening Hours: {place.openingHours}</p>
              <p>Category: {place.category}</p>
              <p>Website: {place.website}</p>
              {place.pictures?.length > 0 && (
                <div>
                  <h4>Pictures:</h4>
                  <ul style={styles.cardContainer}>
                    {place.pictures.map((pic, index) => (
                      <li key={index} style={styles.card}>
                        <img src={pic} alt={place.name} style={styles.image} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>No historical places available.</p>
      )}
    </div>
  );
};

const styles = {
  cardContainer: {
    display: "flex",
    flexWrap: "wrap",
    listStyle: "none",
    padding: 0,
    margin: 0,
    gap: "10px",
    justifyContent: "space-around",
  },
  card: {
    flex: "1 1 200px",
    padding: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    border: "1px solid #ddd",
    borderRadius: "8px",
    textAlign: "center",
  },
  image: {
    maxWidth: "100%",
    height: "auto",
    borderRadius: "8px",
  },
};

export default HistoricalPlaces;
