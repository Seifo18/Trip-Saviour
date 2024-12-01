import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import FileComplaintModal from './FileComplaint';

function TouristComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showReply, setShowReply] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"))?.username;

  useEffect(() => {
    axios
      .get('http://localhost:3002/complaints')
      .then((response) => {
        const userComplaints = response.data.filter(
          (complaint) => complaint.TouristUsername === user
        );
        setComplaints(userComplaints);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching complaints:", error);
        setError("Failed to fetch complaints. Please try again later.");
        setLoading(false);
      });
  }, [user]);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">My Complaints</h2>

      {loading && <p className="text-center">Loading complaints...</p>}
      {error && <p className="text-danger text-center">{error}</p>}
      {!loading && complaints.length === 0 && !error && (
        <p className="text-muted text-center">No complaints found.</p>
      )}

      {!loading && complaints.length > 0 && (
        <div className="row g-4">
          {complaints.map((complaint) => (
            <div key={complaint._id} className="col-md-4">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h5 className="card-title">{complaint.Title}</h5>
                  <p className="card-text">
                    <strong>Status:</strong> {complaint.Status}
                  </p>
                  <div className="d-flex justify-content-between">
                    <button
                      className="btn-login btn-view rounded-2 py-1 px-3 mt-md-3 mt-2"
                      onClick={() => {
                        setSelectedComplaint(complaint);
                        setShowReply(false);
                      }}
                    >
                      View Details
                    </button>
                    {complaint.Reply && complaint.Reply.trim() && (
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setSelectedComplaint(complaint);
                          setShowReply(true);
                        }}
                      >
                        View Reply
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {complaints.length > 0 && (
        <div className="mt-4">
          <FileComplaintModal />
        </div>
      )}

      {selectedComplaint && (
        <div
          className="modal fade show d-block"
          role="dialog"
          aria-labelledby="complaintModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="complaintModalLabel">
                  {showReply ? "Complaint Reply" : "Complaint Details"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedComplaint(null)}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                {showReply ? (
                  <p>
                    <strong>Reply:</strong> {selectedComplaint.Reply}
                  </p>
                ) : (
                  <>
                    <p>
                      <strong>Title:</strong> {selectedComplaint.Title}
                    </p>
                    <p>
                      <strong>Body:</strong> {selectedComplaint.Body}
                    </p>
                    <p>
                      <strong>Date:</strong>{' '}
                      {new Date(selectedComplaint.Date).toLocaleDateString(
                        'en-GB'
                      )}
                    </p>
                  </>
                )}
              </div>
              <div className="modal-footer">
                <button
                  className="btn-login btn-view rounded-2 py-1 px-3 mt-md-3 mt-2"
                  onClick={() => setSelectedComplaint(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TouristComplaints;
