import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import TouristNavbar from "./Profile/TouristNavbar";

const TouristAttendedActivities = () => {
  const location = useLocation();
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState(null);
  const [selectedRatings, setSelectedRatings] = useState({});
  const [submittedRatings, setSubmittedRatings] = useState({});
  const [feedbacks, setFeedbacks] = useState({});
  const [submittedFeedbacks, setSubmittedFeedbacks] = useState({});
  const [tempRating, setTempRating] = useState({});
  const [tempFeedback, setTempFeedback] = useState({});

  const user = JSON.parse(localStorage.getItem("user"));
  const id = user._id;

  useEffect(() => {
    const fetchActivities = async () => {
      if (!id) {
        setError("No ID provided");
        return;
      }
      try {
        const response = await axios.get(
          `http://localhost:3002/tourist/attendedActivities/${id}`
        );

        const filteredActivities = response.data.map((activity) => ({
          ...activity,
          rating: 0,
          isRated: false,
          comment: "",
        }));

        setActivities(filteredActivities);
        console.log(activities);
      } catch (error) {
        setError(
          error.response
            ? error.response.data.message
            : "Could not fetch activities"
        );
        console.error("Error fetching activities:", error);
      }
    };

    fetchActivities();
  }, [id]);

  const handleRatingSelect = (activityId, rating) => {
    setTempRating((prev) => ({ ...prev, [activityId]: rating }));
  };

  const handleFeedbackChange = (activityId, value) => {
    setTempFeedback((prev) => ({ ...prev, [activityId]: value }));
  };

  const handleSubmit = async (activityId) => {
    try {
      // Submit Rating
      const rating = tempRating[activityId];
      if (rating !== undefined) {
        await axios.post(
          `http://localhost:3002/tourists/rateActivityAttended/${id}`,
          { activityId: activityId, rating }
        );
      }

      // Submit Feedback
      const feedback = tempFeedback[activityId];
      if (feedback) {
        await axios.post(
          `http://localhost:3002/tourists/commentActivity/${id}`,
          { activityId, comment: feedback }
        );
      }

      // Update UI after successful submission
      setTempRating((prev) => ({ ...prev, [activityId]: undefined }));
      setTempFeedback((prev) => ({ ...prev, [activityId]: "" }));

      alert("Rating and feedback submitted successfully!");
    } catch (error) {
      console.error("Error submitting rating/feedback:", error);
    }
  };

  if (error) return <p className="text-danger text-center mt-4">{error}</p>;

  return (
    <>
      <TouristNavbar />
      <div className="container-fluid">
        {/* Itineraries Section */}
        <div className="container my-5">
          <div className="row text-center">
            {activities.map((activity, index) => (
              <div
                key={activity._id || index}
                className="col-lg-4 col-md-6 col-sm-12 mb-4 text-start d-flex"
              >
                <div className="card rounded-3 p-2 mt-lg-0 mt-4 flex-grow-1">
                  {/* Title */}
                  <div className="itinerary-img mb-2 d-flex align-items-end">
                    <div className="itinerary-title d-flex justify-content-between align-items-end w-100">
                      <div className="d-flex flex-column justify-content-start px-2 pb-2">
                        <h4
                          className="mb-1" /* Ensures consistent spacing below the title */
                          style={{
                            color: "white",
                            opacity: "0.9",
                            textAlign: "left", // Ensures alignment is consistent
                          }}
                        >
                          {activity.name}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between">
                    <div>
                      <p className="fw-bold">
                        {new Date(activity.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <div style={{ flex: 1 }}>
                    <strong>Rate Itinerary:</strong>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        onClick={() => handleRatingSelect(activity._id, star)}
                        className="ms-1"
                        style={{
                          fontSize: "24px",
                          color:
                            (tempRating[activity._id] || activity.rating) >=
                            star
                              ? "#ffc107"
                              : "#ddd",
                          cursor: activity.isRated1 ? "not-allowed" : "pointer",
                        }}
                      >
                        ★
                      </span>
                    ))}
                    <textarea
                      style={{
                        width: "100%",
                        padding: "10px",
                        borderRadius: "5px",
                        border: "1px solid #ddd",
                      }}
                      rows="1"
                      placeholder="Leave a comment"
                      value={tempFeedback[activity._id] || ""}
                      onChange={(e) =>
                        handleFeedbackChange(activity._id, e.target.value)
                      }
                    />
                  </div>

                  <div style={{ flex: 1 }}>
                    <button
                      onClick={() => handleSubmit(activity._id)}
                      type="submit"
                      style={styles.submitButton}
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

const styles = {
  submitButton: {
    padding: "5px 10px",
    backgroundColor: "#5ddec2",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background-color 0.3s",
    marginBottom: "10px",
    fontSize: "15px",
  },
};

{
  /* <>
<TouristNavbar />
<div className="container mt-5">
  <h2 className="text-center mb-4">Attended Activities</h2>
  {activities.length > 0 ? (
    <div className="row">
      {activities.map((activity) => (
        <div className="col-md-4 mb-4" key={activity._id}>
          <div className="card h-100 shadow-sm">
            <div className="card-header bg-primary text-white">
              <h5 className="card-title mb-0">{activity.name}</h5>
            </div>
            <div className="card-body text-center">
              <p>
                <strong>Date:</strong>{" "}
                {new Date(activity.date).toLocaleDateString()}
              </p>
              <p>
                <strong>Time:</strong> {activity.time}
              </p>
              <p>
                <strong>Location:</strong> {activity.location}
              </p>
              <p>
                <strong>Category:</strong> {activity.category}
              </p>
              <p>
                <strong>Tags:</strong> {activity.tags.join(", ")}
              </p>
              <div>
                <p className="card-text">Rate this activity:</p>
                {renderStars(
                  selectedRatings[activity._id] || 0,
                  activity._id,
                  true
                )}
              </div>
              {!submittedRatings[activity._id] &&
                selectedRatings[activity._id] && (
                  <button
                    className="btn btn-primary btn-sm mt-2"
                    onClick={() => handleRatingSubmit(activity._id)}
                  >
                    Submit Rating
                  </button>
                )}
              <div className="mt-3">
                <textarea
                  rows="3"
                  className="form-control"
                  placeholder="Provide feedback..."
                  value={feedbacks[activity._id] || ""}
                  onChange={(e) =>
                    handleFeedbackChange(activity._id, e.target.value)
                  }
                  disabled={submittedFeedbacks[activity._id]}
                  style={{ resize: "none" }}
                />
                {!submittedFeedbacks[activity._id] &&
                  feedbacks[activity._id] && (
                    <button
                      className="btn btn-secondary btn-sm mt-2"
                      onClick={() => handleFeedbackSubmit(activity._id)}
                    >
                      Submit Feedback
                    </button>
                  )}
              </div>
            </div>
            <div className="card-footer text-muted text-center">
              Activity ID: {activity._id}
            </div>
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div className="text-center mt-4">
      <p className="text-muted">No attended activities found.</p>
    </div>
  )}
</div>
</> */
}

export default TouristAttendedActivities;
