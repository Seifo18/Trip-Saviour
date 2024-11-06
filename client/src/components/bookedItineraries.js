import React, { useState, useEffect } from "react";
import axios from "axios";

const BookedItineraries = () => {
  const [bookedItineraries, setBookedItineraries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookedItineraries = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
            const response = await axios.get("http://localhost:3002/itinerary");
            const now = new Date();

            // Filter itineraries for the logged-in user and dates in the past
            const filteredItineraries = response.data.filter(itinerary => 
                itinerary.bookedBy.includes(user.username)
            );
        console.log("user:", user.username);
        if (!user) {
          setError("No username found in local storage");
          setLoading(false);
          return;
        }

      
        console.log("API Response:", response.data); // Log the API response

        // Filter itineraries to only those booked by the current user
        
        console.log("filtered:", filteredItineraries )

        setBookedItineraries(filteredItineraries);
      } catch (error) {
        console.error("Error fetching booked itineraries:", error);
        setError("Could not fetch booked itineraries");
      } finally {
        setLoading(false);
      }
    };

    fetchBookedItineraries();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (bookedItineraries.length === 0) return <div>No booked itineraries found.</div>;

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Booked Itineraries</h2>
      <div className="row">
        {bookedItineraries.map((itinerary) => (
          <div className="col-md-4 mb-4" key={itinerary._id}>
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{itinerary.Itinerary_Name}</h5>
                <p className="card-text">
                  <strong>Tour Guide:</strong> {itinerary.tourGuideName}
                </p>
                <p className="card-text">
                  <strong>Price:</strong> ${itinerary.price}
                </p>
                <p className="card-text">
                  <strong>Duration:</strong> {itinerary.durationOfActivity} hours
                </p>
                <p className="card-text">
                  <strong>Date:</strong> {new Date(itinerary.date_time).toLocaleDateString()}
                </p>
                <p className="card-text">
                  <strong>Location:</strong> {itinerary.locationToBeVisited.join(", ")}
                </p>
                <p className="card-text">
                  <strong>Rating:</strong> {itinerary.rating} / 5
                </p>
                <p className="card-text">{itinerary.details || "No details available."}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookedItineraries;
