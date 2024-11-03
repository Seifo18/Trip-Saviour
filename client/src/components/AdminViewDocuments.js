import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminViewDocuments = () => {
  const [tourGuides, setTourGuides] = useState([]);

  useEffect(() => {
    // Fetch the list of tour guides from the server
    const fetchTourGuides = async () => {
        try {
          const response = await axios.get('http://localhost:3002/tour_guide');
          const pendingGuides = response.data.filter(
            (guide) => !guide.status || guide.status === 'Pending'
          );
          setTourGuides(pendingGuides);
        } catch (error) {
          console.error('Error fetching tour guides:', error);
        }
      };
    fetchTourGuides();
  }, []);

  // Handler for viewing a document
  const viewDocument = (filename) => {
    const documentUrl = `http://localhost:3002/${filename}`;
    window.open(documentUrl, '_blank');
};

  // Handler for accepting an application
const acceptApplication = async (username) => {
    try {
        await axios.put(`http://localhost:3002/updateTourGuideStatus`, { username, status: 'Accepted' });
        alert('Application accepted');
        // Optionally update the UI
        setTourGuides(tourGuides.filter((guide) => guide.username !== username));
    } catch (error) {
        console.error('Error accepting application:', error);
    }
};

// Handler for rejecting an application
const rejectApplication = async (username) => {
    try {
        await axios.put(`http://localhost:3002/updateTourGuideStatus`, { username, status: 'Rejected' });
        alert('Application rejected');
        // Optionally update the UI
        setTourGuides(tourGuides.filter((guide) => guide.username !== username));
    } catch (error) {
        console.error('Error rejecting application:', error);
    }
};

  return (
    <div className="container mt-5">
      <h2>Tour Guide Applications</h2>
      <table className="table table-bordered table-hover mt-3">
        <thead>
          <tr>
            <th>Username</th>
            <th>Documents</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tourGuides.map((guide) => (
            <tr key={guide._id}>
              <td>{guide.username}</td>
              <td>
                <button
                  className="btn btn-info btn-sm mx-1"
                  onClick={() => viewDocument(guide.documents.idProof)}
                >
                  View ID Proof
                </button>
                <button
                  className="btn btn-info btn-sm mx-1"
                  onClick={() => viewDocument(guide.documents.certificates)}
                >
                  View Certificate
                </button>
              </td>
              <td>
                <button
                  className="btn btn-success btn-sm mx-1"
                  onClick={() => acceptApplication(guide.username)}
                >
                  Accept
                </button>
                <button
                  className="btn btn-danger btn-sm mx-1"
                  onClick={() => rejectApplication(guide.username)}
                >
                  Reject
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminViewDocuments;
