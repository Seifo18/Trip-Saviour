import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [reply, setReply] = useState("");

  useEffect(() => {
    // Fetch complaints data
    axios.get('/api/complaints').then(response => setComplaints(response.data));
  }, []);

  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === "Pending" ? "Resolved" : "Pending";
    await axios.put(`/api/complaints/${id}/status`, { status: newStatus });
    setComplaints(complaints.map(c => c._id === id ? { ...c, Status: newStatus } : c));
  };

  const handleReply = async (id) => {
    await axios.post(`/api/complaints/${id}/reply`, { message: reply });
    setReply(""); // Clear reply field after sending
    alert("Reply sent!");
  };

  return (
    <div>
      <h2>Complaints</h2>
      <table>
        <thead>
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
              <td>{complaint.TouristID.username}</td>
              <td>{complaint.Title}</td>
              <td>{complaint.Status}</td>
              <td>
                <button onClick={() => setSelectedComplaint(complaint)}>View Details</button>
                <button onClick={() => handleStatusToggle(complaint._id, complaint.Status)}>
                  Mark as {complaint.Status === "Pending" ? "Resolved" : "Pending"}
                </button>
                <button onClick={() => setSelectedComplaint(complaint)}>Reply</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedComplaint && (
        <div>
          <h3>Complaint Details</h3>
          <p><strong>Title:</strong> {selectedComplaint.Title}</p>
          <p><strong>Body:</strong> {selectedComplaint.Body}</p>
          <h4>Reply to Complaint</h4>
          <textarea 
            value={reply} 
            onChange={(e) => setReply(e.target.value)} 
            placeholder="Type your reply here" 
          />
          <button onClick={() => handleReply(selectedComplaint._id)}>Send Reply</button>
          <button onClick={() => setSelectedComplaint(null)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default AdminComplaints;
