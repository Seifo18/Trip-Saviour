import React, { useState, useEffect } from "react";
import axios from "axios";

const RateCommentItinerary = () => {
    const [itineraries, setItineraries] = useState([]);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        try {
            const user = JSON.parse(localStorage.getItem("user"));
            const response = await axios.get("http://localhost:3002/itinerary");
            const now = new Date();

            // Filter itineraries for the logged-in user and dates in the past
            const filteredItineraries = response.data.filter(itinerary => 
                itinerary.bookedBy === user.username && 
                new Date(itinerary.date_time) < now
            );

            setItineraries(filteredItineraries);
            console.log("Fetched Itineraries:", filteredItineraries);
        } catch (err) {
            console.error("Error fetching itineraries:", err);
            setError("Error fetching itineraries. Please try again.");
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div>
            <h2>Your Past Itineraries</h2>
            {error && <p>{error}</p>}
            {itineraries.length > 0 ? (
                <ul>
                    {itineraries.map((itinerary, index) => (
                        <li key={index}>
                            <p>{itinerary.details}</p>
                            <p>{itinerary.date_time}</p>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No past itineraries found.</p>
            )}
        </div>
    );
};

export default RateCommentItinerary;
