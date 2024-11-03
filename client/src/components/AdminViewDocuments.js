import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminViewDocuments = () => {
  const [tourGuides, setTourGuides] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [advertisers, setAdvertisers] = useState([]);
  const [currentDocument, setCurrentDocument] = useState(null);

  useEffect(() => {
    // Fetch data for Tour Guides, Sellers, and Advertisers
    const fetchData = async () => {
      try {
        const tourGuideResponse = await axios.get('http://localhost:3002/tour_guide');
        const sellerResponse = await axios.get('http://localhost:3002/sellers');
        const advertiserResponse = await axios.get('http://localhost:3002/advertisers');


        setTourGuides(tourGuideResponse.data.filter(guide => !guide.status || guide.status === 'Pending'));
        setSellers(sellerResponse.data.filter(seller => !seller.status || seller.status === 'Pending'));
        setAdvertisers(advertiserResponse.data.filter(advertiser => !advertiser.status || advertiser.status === 'Pending'));

        console.log('tour guides fetched:', tourGuides);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const viewDocument = (filePath) => setCurrentDocument(filePath);
  const closeDocument = () => setCurrentDocument(null);

  const updateStatus = async (type, username, status) => {
    try {
      await axios.put(`http://localhost:3002/update${type}Status`, { username, status });
      alert(`${type} application ${status.toLowerCase()}`);
      
      if (type === 'TourGuide') setTourGuides(tourGuides.filter(guide => guide.username !== username));
      if (type === 'Seller') setSellers(sellers.filter(seller => seller.username !== username));
      if (type === 'Advertiser') setAdvertisers(advertisers.filter(advertiser => advertiser.username !== username));
    } catch (error) {
      console.error(`Error updating ${type} status:`, error);
    }
  };

  const renderTable = (data, type) => (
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
              <button
                className="btn btn-info btn-sm mx-1"
                onClick={() => viewDocument(item.documents?.idProof)}
                disabled={!item.documents?.idProof}
              >
                View ID Proof
              </button>
              <button
                className="btn btn-info btn-sm mx-1"
                onClick={() => viewDocument(item.documents?.certificates)}
                disabled={!item.documents?.certificates}
              >
                View Certificate
              </button>
            </td>
            <td>
              <button className="btn btn-success btn-sm mx-1" onClick={() => updateStatus(type, item.username, 'Accepted')}>Accept</button>
              <button className="btn btn-danger btn-sm mx-1" onClick={() => updateStatus(type, item.username, 'Rejected')}>Reject</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  // Inline styles for modal
  const modalStyle = {
    position: 'fixed',
    zIndex: 1000,
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
    overflow: 'auto',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  };

  const modalContentStyle = {
    backgroundColor: '#fff',
    margin: '10% auto',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    width: '70%',
    maxHeight: '80%',
    overflowY: 'auto',
  };

  const closeButtonStyle = {
    color: '#aaa',
    float: 'right',
    fontSize: '28px',
    fontWeight: 'bold',
    cursor: 'pointer',
  };

  return (
    <div className="container mt-5">
      <h2>Tour Guide Applications</h2>
      {renderTable(tourGuides, 'TourGuide')}
      
      <h2>Seller Applications</h2>
      {renderTable(sellers, 'Seller')}
      
      <h2>Advertiser Applications</h2>
      {renderTable(advertisers, 'Advertiser')}
      
      {/* Modal for viewing documents */}
      {currentDocument && (
        <div style={modalStyle}>
          <div style={modalContentStyle}>
            <span style={closeButtonStyle} onClick={closeDocument}>&times;</span>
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
