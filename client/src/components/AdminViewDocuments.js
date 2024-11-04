import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminViewDocuments = () => {
  const [tourGuides, setTourGuides] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [advertisers, setAdvertisers] = useState([]);
  const [currentDocument, setCurrentDocument] = useState(null); // To track which document is being viewed

  useEffect(() => {
    // Fetch the list of tour guides, sellers, and advertisers from the server
    const fetchData = async () => {
      try {
        const tourGuideResponse = await axios.get('http://localhost:3002/tour_guide');
        const sellerResponse = await axios.get('http://localhost:3002/sellers');
        const advertiserResponse = await axios.get('http://localhost:3002/advertisers');

        const pendingTourGuides = tourGuideResponse.data.filter(
          (guide) => !guide.status || guide.status === 'Pending'
        );
        const pendingSellers = sellerResponse.data.filter(
          (seller) => !seller.status || seller.status === 'Pending'
        );
        const pendingAdvertisers = advertiserResponse.data.filter(
          (advertiser) => !advertiser.status || advertiser.status === 'Pending'
        );

        setTourGuides(pendingTourGuides);
        setSellers(pendingSellers);
        setAdvertisers(pendingAdvertisers);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  // Handler for viewing a document
  const viewDocument = (filePath) => {
    setCurrentDocument(filePath); // Set the current document to be viewed
  };

  // Handler for closing the document view
  const closeDocument = () => {
    setCurrentDocument(null); // Reset the current document
  };

  // Handler for accepting an application
  const acceptApplication = async (username, type) => {
    try {
      await axios.put(`http://localhost:3002/update${type}Status`, {
        username,
        status: 'Accepted'
      });
      alert('Application accepted');
      // Update the UI
      if (type === 'TourGuide') {
        setTourGuides(tourGuides.filter((guide) => guide.username !== username));
      } else if (type === 'Seller') {
        setSellers(sellers.filter((seller) => seller.username !== username));
      } else if (type === 'Advertiser') {
        setAdvertisers(advertisers.filter((advertiser) => advertiser.username !== username));
      }
    } catch (error) {
      console.error('Error accepting application:', error);
    }
  };

  // Handler for rejecting an application
  const rejectApplication = async (username, type) => {
    try {
      await axios.put(`http://localhost:3002/update${type}Status`, {
        username,
        status: 'Rejected'
      });
      alert('Application rejected');
      // Update the UI
      if (type === 'TourGuide') {
        setTourGuides(tourGuides.filter((guide) => guide.username !== username));
      } else if (type === 'Seller') {
        setSellers(sellers.filter((seller) => seller.username !== username));
      } else if (type === 'Advertiser') {
        setAdvertisers(advertisers.filter((advertiser) => advertiser.username !== username));
      }
    } catch (error) {
      console.error('Error rejecting application:', error);
    }
  };

  // Inline styles for modal
  const modalStyle = {
    position: 'fixed',
    zIndex: 1000,
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
    overflow: 'auto',
    backgroundColor: 'rgba(0, 0, 0, 0.7)', // Darker background for a more elegant look
  };

  const modalContentStyle = {
    backgroundColor: '#fff',
    margin: '10% auto',
    padding: '20px',
    borderRadius: '8px', // Rounded corners
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)', // Shadow effect for depth
    width: '70%', // More responsive width
    maxHeight: '80%', // Limit height for better viewability
    overflowY: 'auto', // Enable scrolling if content is too tall
  };

  const closeButtonStyle = {
    color: '#aaa',
    float: 'right',
    fontSize: '28px',
    fontWeight: 'bold',
    cursor: 'pointer',
  };

  const closeButtonHoverStyle = {
    color: '#ff5c5c', // Change color to red on hover
    textDecoration: 'none',
  };

  const renderTable = (data, type) => (
    <div>
      <h2>{type} Applications</h2>
      <table className="table table-bordered table-hover mt-3">
        <thead>
          <tr>
            <th>Username</th>
            <th>Documents</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item._id}>
              <td>{item.username}</td>
              <td>
                {/* Conditionally render document buttons based on the user type */}
                {type === 'Tour Guide' && (
                  <>
                    <button
                      className="btn btn-info btn-sm mx-1"
                      onClick={() => viewDocument(item.documents?.idProof)}
                      disabled={!item.documents || !item.documents.idProof}
                    >
                      View ID Proof
                    </button>
                    <button
                      className="btn btn-info btn-sm mx-1"
                      onClick={() => viewDocument(item.documents?.certificates)}
                      disabled={!item.documents || !item.documents.certificates}
                    >
                      View Certificate
                    </button>
                  </>
                )}
                {type === 'Seller' && (
                  <>
                    <button
                      className="btn btn-info btn-sm mx-1"
                      onClick={() => viewDocument(item.documents?.idSellerProof)}
                      disabled={!item.documents || !item.documents.idSellerProof}
                    >
                      View ID Seller Proof
                    </button>
                    <button
                      className="btn btn-info btn-sm mx-1"
                      onClick={() => viewDocument(item.documents?.taxationRegisteryCard)}
                      disabled={!item.documents || !item.documents.taxationRegisteryCard}
                    >
                      View Taxation Registry Card
                    </button>
                  </>
                )}
                {type === 'Advertiser' && (
                  <>
                    <button
                      className="btn btn-info btn-sm mx-1"
                      onClick={() => viewDocument(item.documents?.idAdvertiserProof)}
                      disabled={!item.documents || !item.documents.idAdvertiserProof}
                    >
                      View ID Advertiser Proof
                    </button>
                    <button
                      className="btn btn-info btn-sm mx-1"
                      onClick={() => viewDocument(item.documents?.taxationRegisteryCardAdvertiser)}
                      disabled={!item.documents || !item.documents.taxationRegisteryCardAdvertiser}
                    >
                      View Taxation Registry Card 
                    </button>
                  </>
                )}
              </td>
              <td>
                <button
                  className="btn btn-success btn-sm mx-1"
                  onClick={() => acceptApplication(item.username, type)}
                >
                  Accept
                </button>
                <button
                  className="btn btn-danger btn-sm mx-1"
                  onClick={() => rejectApplication(item.username, type)}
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
  
  return (
    <div className="container mt-5">
      {renderTable(tourGuides, 'Tour Guide')}
      {renderTable(sellers, 'Seller')}
      {renderTable(advertisers, 'Advertiser')}

      {/* Modal for viewing documents */}
      {currentDocument && (
        <div style={modalStyle}>
          <div style={modalContentStyle}>
            <span
              style={closeButtonStyle}
              onMouseOver={(e) => (e.target.style = closeButtonHoverStyle)}
              onMouseOut={(e) => (e.target.style = closeButtonStyle)}
              onClick={closeDocument}
            >
              &times;
            </span>
            <iframe
              src={`http://localhost:3002/${currentDocument}`}
              style={{ width: '100%', height: '500px', border: 'none' }}
              title="Document View"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminViewDocuments;
