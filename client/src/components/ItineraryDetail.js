// src/components/ItineraryDetail.js
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ItineraryDetail = () => {
  const { id } = useParams();
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItinerary = async () => {
      try {
        const response = await axios.get(`http://localhost:3002/itineraries/${id}`);
        setItinerary(response.data);
      } catch (error) {
        setError("Failed to load itinerary data.");
      } finally {
        setLoading(false);
      }
    };
    fetchItinerary();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h2>Itinerary Details</h2>
      <p><strong>Tour Guide ID:</strong> {String(itinerary.tourGuideId)}</p>
      <p><strong>Timeline:</strong> {itinerary.timeline?.text || 'No timeline provided'}</p>
      <p><strong>Duration of Activity:</strong> {itinerary.durationOfActivity} hours</p>
      <p><strong>Language of Tour:</strong> {itinerary.languageOfTour}</p>
      <p><strong>Location to be Visited:</strong> {itinerary.locationToBeVisited}</p>
      <p><strong>Price:</strong> ${itinerary.price}</p>
      <p><strong>Date & Time:</strong> {itinerary.date_time ? new Date(itinerary.date_time).toLocaleString() : 'N/A'}</p>
      <p><strong>Number of Travelers:</strong> {itinerary.numberOfTravelers}</p>
      <p><strong>Rating:</strong> {itinerary.rating}</p>
    </div>
  );
};

export default ItineraryDetail;
