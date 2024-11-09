import React, { useState, useEffect } from "react";
import axios from "axios";

const RateCommentItinerary = () => {
    const [itineraries, setItineraries] = useState([]);
    const [tourGuides, setTourGuides] = useState([]);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        try {
            const user = JSON.parse(localStorage.getItem("user"));
            const response = await axios.get("http://localhost:3002/itinerary");
            const tourGuideResponse = await axios.get(`http://localhost:3002/tour_guide`);
            const now = new Date();

            const filteredItineraries = response.data.map(itinerary => ({
                ...itinerary,
                rating1: 0,
                isRated1: false,
                comment1: "",
                rating2: 0,
                isRated2: false,
                comment2: ""
            })).filter(itinerary => 
                itinerary.bookedBy.includes(user.username) && 
                new Date(itinerary.date_time) < now
            );

            setItineraries(filteredItineraries);
            setTourGuides(tourGuideResponse.data);
        } catch (err) {
            console.error("Error fetching itineraries:", err);
            setError("Error fetching itineraries. Please try again.");
        }
    };

    // Handlers for the first set of ratings and comments
    const handleRating1 = async (index, rating) => {
        const itinerary = itineraries[index];
        try {
            await axios.put(`http://localhost:3002/rate-itinerary/${itinerary._id}`, { rating });
            const updatedItineraries = itineraries.map((item, i) => 
                i === index ? { ...item, rating1: rating, isRated1: true } : item
            );
            setItineraries(updatedItineraries);
        } catch (error) {
            console.error("Error submitting rating:", error);
            setError("Could not submit rating. Please try again.");
        }
    };

    const handleCommentChange1 = (index, e) => {
        const updatedItineraries = itineraries.map((item, i) =>
            i === index ? { ...item, comment1: e.target.value } : item
        );
        setItineraries(updatedItineraries);
    };

    const handleSubmitComment1 = async (index) => {
        const itinerary = itineraries[index];
        try {
            await axios.put(`http://localhost:3002/comment-itinerary/${itinerary._id}`, {
                comment: itinerary.comment1
            });
            const updatedItineraries = itineraries.map((item, i) => 
                i === index ? { ...item, comment1: "" } : item
            );
            setItineraries(updatedItineraries);
        } catch (error) {
            console.error("Error submitting comment:", error);
            setError("Could not submit comment. Please try again.");
        }
    };

    // Handlers for the second set of ratings and comments
    const handleRating2 = async (index, rating) => {
        const itinerary = itineraries[index];
        try {
            // Filter tour guides that match the tourGuideName in the current itinerary
            const tourGuide = tourGuides.find(
                guide => guide.username === itinerary.tourGuideName
            );

            if (tourGuide) {
                // Update rating for the tour guide in the backend
                await axios.put(`http://localhost:3002/rate-tour-guide/${tourGuide._id}`, { rating });
    
                // Update local state to mark this itinerary as rated and set the new rating
                const updatedItineraries = itineraries.map((item, i) => 
                    i === index ? { ...item, rating2: rating, isRated2: true } : item
                );
                setItineraries(updatedItineraries);
            } else {
                console.error("Tour guide not found.");
                setError("Tour guide not found.");
            }
        } catch (error) {
            console.error("Error submitting rating:", error);
            setError("Could not submit rating. Please try again.");
        }
    };
    
    

    const handleCommentChange2 = (index, e) => {
        const updatedItineraries = itineraries.map((item, i) =>
            i === index ? { ...item, comment2: e.target.value } : item
        );
        setItineraries(updatedItineraries);
    };

    const handleSubmitComment2 = async (index) => {
        const itinerary = itineraries[index];
        try {
            // Filter tour guides that match the tourGuideName in the current itinerary
            const tourGuide = tourGuides.find(
                guide => guide.username === itinerary.tourGuideName
            );

            await axios.put(`http://localhost:3002/comment-tour-guide/${tourGuide._id}`, {
                comment: itinerary.comment2
            });
            const updatedItineraries = itineraries.map((item, i) => 
                i === index ? { ...item, comment2: "" } : item
            );
            setItineraries(updatedItineraries);
        } catch (error) {
            console.error("Error submitting comment:", error);
            setError("Could not submit comment. Please try again.");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Your Past Itineraries</h2>
            {error && <p>{error}</p>}
            {itineraries.length > 0 ? (
                <div>
                    {itineraries.map((itinerary, index) => (
                        <div 
                            key={index} 
                            style={{
                                border: "1px solid #ddd",
                                borderRadius: "8px",
                                padding: "15px",
                                marginBottom: "20px",
                                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                                width: "100%",
                                boxSizing: "border-box"
                            }}
                        >
                            <p>{itinerary.Itinerary_Name}</p>
                            <p><strong>Date:</strong> {new Date(itinerary.date_time).toLocaleString()}</p>

                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                                {/* First Rating and Comment */}
                                <div style={{ width: "45%" }}>
                                    <strong>Rate:</strong>
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <span 
                                            key={star} 
                                            onClick={() => !itinerary.isRated1 && handleRating1(index, star)}
                                            style={{
                                                cursor: itinerary.isRated1 ? "not-allowed" : "pointer",
                                                color: itinerary.rating1 >= star ? "#ffc107" : "#e4e5e9",
                                                fontSize: "20px"
                                            }}
                                        >
                                            ★
                                        </span>
                                    ))}
                                    <p>Your Rating: {itinerary.rating1} out of 5</p>
                                    <input
                                        style={{ width: "100%" }}
                                        placeholder="Comment"
                                        value={itinerary.comment1}
                                        onChange={(e) => handleCommentChange1(index, e)}
                                    />
                                    {itinerary.comment1 && (
                                        <button 
                                            onClick={() => handleSubmitComment1(index)} 
                                            style={{ marginTop: "10px" }}
                                        >
                                            Submit
                                        </button>
                                    )}
                                </div>

                                {/* Second Rating and Comment */}
                                <div style={{ width: "45%" }}>
                                    <p>Tour Guide: {itinerary.tourGuideName}</p>
                                    <strong>Rate:</strong>
                                    {[1, 2, 3, 4, 5].map(star => (
                                        <span 
                                            key={star} 
                                            onClick={() => !itinerary.isRated2 && handleRating2(index, star)}
                                            style={{
                                                cursor: itinerary.isRated2 ? "not-allowed" : "pointer",
                                                color: itinerary.rating2 >= star ? "#ffc107" : "#e4e5e9",
                                                fontSize: "20px"
                                            }}
                                        >
                                            ★
                                        </span>
                                    ))}
                                    <p>Your Rating: {itinerary.rating2} out of 5</p>
                                    <input
                                        style={{ width: "100%" }}
                                        placeholder="Comment"
                                        value={itinerary.comment2}
                                        onChange={(e) => handleCommentChange2(index, e)}
                                    />
                                    {itinerary.comment2 && (
                                        <button 
                                            onClick={() => handleSubmitComment2(index)} 
                                            style={{ marginTop: "10px" }}
                                        >
                                            Submit
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No past itineraries found.</p>
            )}
        </div>
    );
};

export default RateCommentItinerary;
