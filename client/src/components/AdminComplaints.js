import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [reply, setReply] = useState("");
  const [sortOrder, setSortOrder] = useState("asc"); // asc or desc
  const [filterStatus, setFilterStatus] = useState("All"); // All, Pending, Resolved

  useEffect(() => {
    axios.get('http://localhost:3002/complaints').then(response => {
      setComplaints(response.data);
      setFilteredComplaints(response.data);
    });
  }, []);

  useEffect(() => {
    let updatedComplaints = [...complaints];
    
    // Sort by Date
    updatedComplaints.sort((a, b) => {
      const dateA = new Date(a.Date);
      const dateB = new Date(b.Date);
      return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });

    // Filter by Status
    if (filterStatus !== "All") {
      updatedComplaints = updatedComplaints.filter(complaint => complaint.Status === filterStatus);
    }

    setFilteredComplaints(updatedComplaints);
  }, [sortOrder, filterStatus, complaints]);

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

      {/* Sort and Filter Controls */}
      <div className="d-flex mb-3">
        <div className="me-3">
          <label>Sort by Date:</label>
          <select 
            className="form-select"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">Oldest First</option>
            <option value="desc">Newest First</option>
          </select>
        </div>
        <div>
          <label>Filter by Status:</label>
          <select 
            className="form-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Complaints Table */}
      <table className="table table-striped table-bordered">
  <thead className="thead-light">
    <tr>
      <th style={{ textAlign: 'center' }}>Tourist Username</th>
      <th style={{ textAlign: 'center' }}>Title</th>
      <th style={{ textAlign: 'center' }}>Status</th>
      <th style={{ textAlign: 'center' }}>Date</th>
      <th style={{ textAlign: 'center' }}>Actions</th>
    </tr>
  </thead>
  <tbody>
    {filteredComplaints.map((complaint, index) => (
      <tr
        key={complaint._id}
        style={{
          backgroundColor: index % 2 === 0 ? 'white' : '#f7f7f7',
        }}
      >
        <td>{complaint.TouristUsername || "N/A"}</td>
        <td>{complaint.Title}</td>
        <td>{complaint.Status}</td>
        <td>{new Date(complaint.Date).toLocaleDateString('en-GB')}</td>
        <td style={{ textAlign: 'center' }}>
  <button
    className="btn btn-sm mr-2 me-3"
    style={{
      backgroundColor: '#5ddec2', // Set background color
      borderColor: '#5ddec2', // Match border color to the background
      color: 'white', // Ensure text is visible on the background
    }}
    onClick={() => setSelectedComplaint(complaint)}
  >
    View Details
  </button>

  <button
    className="btn btn-secondary btn-sm mr-2 px-auto"
    onClick={() => handleStatusToggle(complaint._id, complaint.Status)}
  >
    {complaint.Status === "Pending" ? "Resolve" : "Set Pending"}
  </button>
</td>

            </tr>
          ))}
        </tbody>
      </table>

      {/* Complaint Details Modal */}
{selectedComplaint && (
  <div 
    className="modal fade show d-block"
    role="dialog"
    style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh', // Full viewport height to center vertically
      backgroundColor: 'rgba(0, 0, 0, 0.5)', // Optional: dark overlay
    }}
  >
    <div className="modal-dialog" style={{ maxWidth: '500px' }}>
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Complaint Details</h5>
          <button
  type="button"
  className="close"
  onClick={() => setSelectedComplaint(null)}
  style={{
    background: 'none', // Remove background
    border: 'none', // Remove border
    padding: '0', // Remove padding
    cursor: 'pointer', // Make cursor pointer for better UX
  }}
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    fill="currentColor"
    className="bi bi-x-circle"
    viewBox="0 0 16 16"
  >
    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/>
    <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/>
  </svg>
</button>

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
  style={{
    borderColor: '#5ddec2', // Set border color to the custom color
    boxShadow: 'none', // Optional: removes any default shadow that may appear around the textarea
  }}
/>

        </div>
        <div className="modal-footer">
  <button
    className="send-button d-flex align-items-center justify-content-center btn"
    style={{
      backgroundColor: '#5ddec2', // Set background color
      borderColor: '#5ddec2', // Match border color to the background
      color: 'white', // Text color
      fontSize: '14px', // Reduce font size
      padding: '6px 12px', // Reduce padding for a smaller button
    }}
    onClick={() => handleReply(selectedComplaint._id)}
  >
    <div className="svg-wrapper-1" style={{ marginRight: '8px' }}>
      <div className="svg-wrapper">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16">
          <path fill="none" d="M0 0h24v24H0z"></path>
          <path
            fill="currentColor"
            d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
          ></path>
        </svg>
      </div>
    </div>
    <span>Reply</span>
  </button>
</div>


      </div>
    </div>
  </div>


      )}
    </div>
  );
}

export default AdminComplaints;
