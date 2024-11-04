import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function TouristComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [reply, setReply] = useState("");

  useEffect(() => {
    axios.get('http://localhost:3002/complaints').then(response => setComplaints(response.data));
  }, []);

  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === "Pending" ? "Resolved" : "Pending";
    await axios.put(`http://localhost:3002/complaints/${id}/status`, { status: newStatus });
    setComplaints(complaints.map(c => c._id === id ? { ...c, Status: newStatus } : c));
  };

  const handleReply = async (id) => {
    await axios.post(`http://localhost:3002/complaints/${id}/reply`, { message: reply });
    setReply(""); 
    alert("Reply sent!");
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Complaints</h2>
      
      <table className="table table-striped table-bordered">
        <thead className="thead-dark">
          <tr>
            <th>Tourist Username</th>
            <th>Title</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map(complaint => (
            <tr key={complaint._id}>
              <td>{complaint.TouristID?.username || "N/A"}</td>
              <td>{complaint.Title}</td>
              <td>
                <span >
                  {complaint.Status}
                </span>
              </td>
              <td>
                <button className="btn btn-info btn-sm mr-2 me-3" onClick={() => setSelectedComplaint(complaint)}>
                  View Details
                </button>
                <button className="btn btn-secondary btn-sm mr-2 px-auto" onClick={() => handleStatusToggle(complaint._id, complaint.Status)}>
                  {complaint.Status === "Pending" ? "Resolve" : "Set Pending"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedComplaint && (
        <div className="modal fade show d-block" role="dialog">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Complaint Details</h5>
                <button type="button" className="close" onClick={() => setSelectedComplaint(null)}>&times;</button>
              </div>
              <div className="modal-body">
                <p><strong>Title:</strong> {selectedComplaint.Title}</p>
                <p><strong>Body:</strong> {selectedComplaint.Body}</p>
                <p><strong>Date:</strong> {new Date(selectedComplaint.Date).toLocaleDateString('en-GB')}</p>
                <h5>Reply to Complaint</h5>
                <textarea
                  className="form-control"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Type your reply here"
                />
              </div>
              <div className="modal-footer">
                <button className="btn btn-success" onClick={() => handleReply(selectedComplaint._id)}>Send Reply</button>
                <button className="btn btn-secondary" onClick={() => setSelectedComplaint(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TouristComplaints;