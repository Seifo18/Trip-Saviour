import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function TouristComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null); // Stores the selected complaint for the modal
  const [showReply, setShowReply] = useState(false); // Controls showing reply in the modal

  // Get the username from localStorage under 'user'
  const user = JSON.parse(localStorage.getItem("user"))?.username;
  console.log("User:", user);

  useEffect(() => {
    axios.get('http://localhost:3002/complaints')
      .then(response => {
        // Filter complaints to only include those for the logged-in user
        const userComplaints = response.data.filter(
          complaint => complaint.TouristUsername === user
        );
        console.log("User complaints:", userComplaints);
        setComplaints(userComplaints);
      })
      .catch(error => {
        console.error("Error fetching complaints:", error);
      });
  }, [user]);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">My Complaints</h2>
      
      <table className="table table-striped table-bordered">
        <thead className="thead-dark">
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map(complaint => (
            <tr key={complaint._id}>
              <td>{complaint.Title}</td>
              <td>{complaint.Status}</td>
              <td>
                <button
                  className="btn btn-info btn-sm"
                  onClick={() => {
                    setSelectedComplaint(complaint);
                    setShowReply(false); // Show only details initially
                  }}
                >
                  View Details
                </button>
                {/* Conditionally show "View Reply" button if there is a reply */}
                {complaint.Reply && complaint.Reply.trim() && (
                  <button
                    className="btn btn-info btn-sm ms-3"
                    onClick={() => {
                      setSelectedComplaint(complaint);
                      setShowReply(true); // Show reply in the modal
                    }}
                  >
                    View Reply
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal for displaying selected complaint details and reply */}
      {selectedComplaint && (
        <div className="modal fade show d-block" role="dialog">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {showReply ? "Complaint Reply" : "Complaint Details"}
                </h5>
                <button
                  type="button"
                  className="close"
                  onClick={() => setSelectedComplaint(null)} // Reset selected complaint to close the modal
                >
                  &times;
                </button>
              </div>
              <div className="modal-body">
                {showReply ? (
                  <p><strong>Reply:</strong> {selectedComplaint.Reply}</p>
                ) : (
                  <>
                    <p><strong>Title:</strong> {selectedComplaint.Title}</p>
                    <p><strong>Body:</strong> {selectedComplaint.Body}</p>
                    <p><strong>Date:</strong> {new Date(selectedComplaint.Date).toLocaleDateString('en-GB')}</p>
                  </>
                )}
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedComplaint(null)} // Close button to hide modal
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
