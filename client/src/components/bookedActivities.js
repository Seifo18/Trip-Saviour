import React, { useEffect, useState } from "react";
import axios from "axios";

const BookedActivities = () => {
  const [bookedActivities, setBookedActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBookedActivities = async () => {
        try{
        const response = await axios.get(`http://localhost:3002/activities/booked`);
        console.log("API Response:", response.data);
        setBookedActivities(response.data);
        } catch (error) {
          console.error("Error fetching booked activities:", error);
          setError("Could not fetch booked activities");
        } finally {
          setLoading(false);
        }
      };

    fetchBookedActivities();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (bookedActivities.length === 0) return <div>No booked activities found.</div>;

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Booked Activities</h2>
      <div className="row">
        {bookedActivities.map((activity) => (
          <div className="col-md-4 mb-4" key={activity._id}>
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{activity.name}</h5>
                <p className="card-text">
                  <strong>Location:</strong> {activity.location}
                </p>
                <p className="card-text">
                  <strong>Date:</strong> {new Date(activity.date).toLocaleDateString()}
                </p>
                <p className="card-text">
                  <strong>Time:</strong> {activity.time}
                </p>
                <p className="card-text">
                  <strong>Price:</strong> ${activity.price}
                </p>
                <p className="card-text">
                  <strong>Rating:</strong> {activity.rating} / 5
                </p>
                <p className="card-text">{activity.details || "No details available."}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookedActivities;
