import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

const TouristAttendedActivities = () => {
    const location = useLocation();
    const [activities, setActivities] = useState([]);
    const [error, setError] = useState(null);
    const [selectedRatings, setSelectedRatings] = useState({});
    const [submittedRatings, setSubmittedRatings] = useState({});
    const [feedbacks, setFeedbacks] = useState({});
    const [submittedFeedbacks, setSubmittedFeedbacks] = useState({});

    const id = location.state?.id;

    useEffect(() => {
        const fetchActivities = async () => {
            if (!id) {
                setError('No ID provided');
                return;
            }
            try {
                const response = await axios.get(`http://localhost:3002/tourist/attendedActivities/${id}`);
                setActivities(response.data);
            } catch (error) {
                setError(error.response ? error.response.data.message : 'Could not fetch activities');
                console.error('Error fetching activities:', error);
            }
        };

        fetchActivities();
    }, [id]);

    const renderStars = (rating, activityId, editable = true) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <span
                    key={i}
                    className={i <= rating ? "text-warning" : "text-secondary"}
                    onClick={editable && !submittedRatings[activityId] ? () => handleRatingSelect(activityId, i) : null}
                    style={{ cursor: editable && !submittedRatings[activityId] ? 'pointer' : 'default' }}
                >
                    {i <= rating ? '★' : '☆'}
                </span>
            );
        }
        return stars;
    };

    const handleRatingSelect = (activityId, rating) => {
        setSelectedRatings({ ...selectedRatings, [activityId]: rating });
    };

    const handleRatingSubmit = async (activityId) => {
        const rating = selectedRatings[activityId];
        try {
            await axios.post(`http://localhost:3002/tourists/rateActivityAttended/${id}`, {
                activityId: activityId,
                rating,
            });
            setSubmittedRatings({ ...submittedRatings, [activityId]: true });
            alert('Rating submitted successfully!');
        } catch (error) {
            console.error('Error submitting rating:', error);
        }
    };

    const handleFeedbackChange = (activityId, value) => {
        setFeedbacks({ ...feedbacks, [activityId]: value });
    };

    const handleFeedbackSubmit = async (activityId) => {
        const feedback = feedbacks[activityId];
        try {
            await axios.post(`http://localhost:3002/tourists/commentActivity/${id}`, {
                activityId: activityId,
                comment: feedback,
            });
            setSubmittedFeedbacks({ ...submittedFeedbacks, [activityId]: true });
            alert('Feedback submitted successfully!');
        } catch (error) {
            console.error('Error submitting feedback:', error);
        }
    };

    if (error) return <p>{error}</p>;

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Attended Activities</h2>
            {activities.length > 0 ? (
                <div className="row">
                    {activities.map((activity) => (
                        <div className="col-md-4 mb-4" key={activity._id}>
                            <div className="card">
                                <div className="card-body text-center">
                                    <h5 className="card-title">{activity.name}</h5>
                                    <p>Date: {new Date(activity.date).toLocaleDateString()}</p>
                                    <p>Time: {activity.time}</p>
                                    <p>Location: {activity.location}</p>
                                    <p>Price: ${activity.price}</p>
                                    <p>Category: {activity.category}</p>
                                    <p>Tags: {activity.tags.join(', ')}</p>

                                    <div>
                                        <p className="card-text">Rate this activity:</p>
                                        {renderStars(selectedRatings[activity._id] || 0, activity._id, true)}
                                    </div>
                                    {!submittedRatings[activity._id] && selectedRatings[activity._id] && (
                                        <button
                                            className="btn btn-primary mt-2"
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
                                            value={feedbacks[activity._id] || ''}
                                            onChange={(e) => handleFeedbackChange(activity._id, e.target.value)}
                                            disabled={submittedFeedbacks[activity._id]}
                                        />
                                        {!submittedFeedbacks[activity._id] && feedbacks[activity._id] && (
                                            <button
                                                className="btn btn-secondary mt-2"
                                                onClick={() => handleFeedbackSubmit(activity._id)}
                                            >
                                                Submit Feedback
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No attended activities found.</p>
            )}
        </div>
    );
};

export default TouristAttendedActivities;
