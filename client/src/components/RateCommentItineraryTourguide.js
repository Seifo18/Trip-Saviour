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
            const tourGuideResponse = await axios.get("http://localhost:3002/tour_guide");
            const now = new Date();

            const filteredItineraries = response.data
                .map((itinerary) => ({
                    ...itinerary,
                    rating1: 0,
                    isRated1: false,
                    comment1: "",
                    rating2: 0,
                    isRated2: false,
                    comment2: "",
                }))
                .filter(
                    (itinerary) =>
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
                comment: itinerary.comment1,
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

    const handleRating2 = async (index, rating) => {
        const itinerary = itineraries[index];
        try {
            const tourGuide = tourGuides.find(
                (guide) => guide.username === itinerary.tourGuideName
            );

            if (tourGuide) {
                await axios.put(`http://localhost:3002/rate-tour-guide/${tourGuide._id}`, { rating });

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
            const tourGuide = tourGuides.find(
                (guide) => guide.username === itinerary.tourGuideName
            );

            await axios.put(`http://localhost:3002/comment-tour-guide/${tourGuide._id}`, {
                comment: itinerary.comment2,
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
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", maxWidth: "800px", margin: "0 auto" }}>
            <h2 style={{ textAlign: "center" }}>Your Past Itineraries</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {itineraries.length > 0 ? (
                itineraries.map((itinerary, index) => (
                    <div
                        key={index}
                        style={{
                            border: "1px solid #ddd",
                            borderRadius: "8px",
                            padding: "15px",
                            marginBottom: "20px",
                            backgroundColor: "#f9f9f9",
                            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                        }}
                    >
                        <h3>{itinerary.Itinerary_Name}</h3>
                        <p>
                            <strong>Date:</strong> {new Date(itinerary.date_time).toLocaleString()}
                        </p>
                        <p>
                            <strong>Tour Guide:</strong> {itinerary.tourGuideName}
                        </p>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: "20px" }}>
                            <div style={{ flex: 1 }}>
                                <p>
                                    <strong>Rate Itinerary:</strong>
                                </p>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <span
                                        key={star}
                                        onClick={() => !itinerary.isRated1 && handleRating1(index, star)}
                                        style={{
                                            fontSize: "24px",
                                            color: itinerary.rating1 >= star ? "#ffc107" : "#ddd",
                                            cursor: itinerary.isRated1 ? "not-allowed" : "pointer",
                                        }}
                                    >
                                        ★
                                    </span>
                                ))}
                                <textarea
                                    style={{
                                        width: "100%",
                                        marginTop: "10px",
                                        padding: "10px",
                                        borderRadius: "5px",
                                        border: "1px solid #ddd",
                                    }}
                                    rows="3"
                                    placeholder="Leave a comment"
                                    value={itinerary.comment1}
                                    onChange={(e) => handleCommentChange1(index, e)}
                                />
                                <button
                                    onClick={() => handleSubmitComment1(index)}
                                    style={{
                                        marginTop: "10px",
                                        padding: "10px 20px",
                                        border: "none",
                                        borderRadius: "5px",
                                        backgroundColor: "#007bff",
                                        color: "#fff",
                                        cursor: "pointer",
                                    }}
                                >
                                    Submit Comment
                                </button>
                            </div>
                            <div style={{ flex: 1 }}>
                                <p>
                                    <strong>Rate Tour Guide {itinerary.tourGuideName}:</strong>
                                </p>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <span
                                        key={star}
                                        onClick={() => !itinerary.isRated2 && handleRating2(index, star)}
                                        style={{
                                            fontSize: "24px",
                                            color: itinerary.rating2 >= star ? "#ffc107" : "#ddd",
                                            cursor: itinerary.isRated2 ? "not-allowed" : "pointer",
                                        }}
                                    >
                                        ★
                                    </span>
                                ))}
                                <textarea
                                    style={{
                                        width: "100%",
                                        marginTop: "10px",
                                        padding: "10px",
                                        borderRadius: "5px",
                                        border: "1px solid #ddd",
                                    }}
                                    rows="3"
                                    placeholder="Leave a comment"
                                    value={itinerary.comment2}
                                    onChange={(e) => handleCommentChange2(index, e)}
                                />
                                <button
                                    onClick={() => handleSubmitComment2(index)}
                                    style={{
                                        marginTop: "10px",
                                        padding: "10px 20px",
                                        border: "none",
                                        borderRadius: "5px",
                                        backgroundColor: "#28a745",
                                        color: "#fff",
                                        cursor: "pointer",
                                    }}
                                >
                                    Submit Comment
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            ) : (
                <p>No past itineraries found.</p>
            )}
        </div>
    );
};

export default RateCommentItinerary;
