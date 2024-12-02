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
                    className={`mx-1 ${i <= rating ? 'text-warning' : 'text-secondary'}`}
                    onClick={editable && !submittedRatings[activityId] ? () => handleRatingSelect(activityId, i) : null}
                    style={{ cursor: editable && !submittedRatings[activityId] ? 'pointer' : 'default', fontSize: '1.5rem' }}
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

    if (error) return <p className="text-danger text-center mt-4">{error}</p>;

    return (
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
                                    <p><strong>Date:</strong> {new Date(activity.date).toLocaleDateString()}</p>
                                    <p><strong>Time:</strong> {activity.time}</p>
                                    <p><strong>Location:</strong> {activity.location}</p>
                                    <p><strong>Price:</strong> ${activity.price}</p>
                                    <p><strong>Category:</strong> {activity.category}</p>
                                    <p><strong>Tags:</strong> {activity.tags.join(', ')}</p>
                                    <div>
                                        <p className="card-text">Rate this activity:</p>
                                        {renderStars(selectedRatings[activity._id] || 0, activity._id, true)}
                                    </div>
                                    {!submittedRatings[activity._id] && selectedRatings[activity._id] && (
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
                                            value={feedbacks[activity._id] || ''}
                                            onChange={(e) => handleFeedbackChange(activity._id, e.target.value)}
                                            disabled={submittedFeedbacks[activity._id]}
                                            style={{ resize: 'none' }}
                                        />
                                        {!submittedFeedbacks[activity._id] && feedbacks[activity._id] && (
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
    );
};

export default TouristAttendedActivities;
