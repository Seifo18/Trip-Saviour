import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminFinal.css';
import AdminNavbar from './adminNavbar'; // Import the Navbar component
import { Link } from 'react-router-dom';

const AdminFinalProfile = () => {
  const [tourGuides, setTourGuides] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [advertisers, setAdvertisers] = useState([]);
  const [currentDocument, setCurrentDocument] = useState(null);
  const [modalShow, setModalShow] = useState(false);
  
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(""); // State for error message
  const [successMessage, setSuccessMessage] = useState(""); // State for success message
  const [products, setProducts] = useState([]);
  const buttonColor = '#5ddec2'; // The color of the button in the navbar and modal
  const hoverColor = '#51c7ad'; // The hover color of the button in the navbar
  useEffect(() => {
    const fetchData = async () => {
      try {
        const tourGuideResponse = await axios.get('http://localhost:3002/tour_guide');
        const sellerResponse = await axios.get('http://localhost:3002/sellers');
        const advertiserResponse = await axios.get('http://localhost:3002/advertisers');
        const productResponse = await axios.get('http://localhost:3002/products'); // Fetch product data
  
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
        setProducts(productResponse.data); // Store the fetched product data
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);
  
// Handle form submission
const handleSubmit = async (e) => {
  e.preventDefault();
  setErrorMessage('');
  // Example of sending the data to an API
  try {
      const response = await axios.post('http://localhost:3002/createTourismGoverner', {
          username: username,
          Password: password
      });
      console.log('TourismGoverner created:', response);
      // Clear the input fields after a successful request
      setUsername('');
      setPassword('');
  } catch (error) {
      // Display error message if request fails
      if (error.response && error.response.data && error.response.data.message) {
          setErrorMessage(error.response.data.message);
      } else {
          setErrorMessage("An unexpected error occurred.");
      }
  }
};

   // Function to view a document
   const viewDocument = (filePath) => {
    setCurrentDocument(filePath);
  };

  // Function to close document view
  const closeDocument = () => {
    setCurrentDocument(null);
  };


  const acceptApplication = async (username, type) => {
    try {
      const endpoint = type === 'Tour Guide'
        ? 'updateTourGuideStatus'
        : type === 'Seller'
        ? 'updateSellerStatus'
        : 'updateAdvertiserStatus';

      await axios.put(`http://localhost:3002/${endpoint}`, {
        username,
        status: 'Accepted',
      });

      alert('Application accepted');
      if (type === 'Tour Guide') {
        setTourGuides((prev) => prev.filter((guide) => guide.username !== username));
      } else if (type === 'Seller') {
        setSellers((prev) => prev.filter((seller) => seller.username !== username));
      } else if (type === 'Advertiser') {
        setAdvertisers((prev) => prev.filter((advertiser) => advertiser.username !== username));
      }
    } catch (error) {
      console.error('Error accepting application:', error);
    }
  };

  const rejectApplication = async (username, type) => {
    try {
      const endpoint = type === 'Tour Guide'
        ? 'updateTourGuideStatus'
        : type === 'Seller'
        ? 'updateSellerStatus'
        : 'updateAdvertiserStatus';

      await axios.put(`http://localhost:3002/${endpoint}`, {
        username,
        status: 'Rejected',
      });

      alert('Application rejected');
      if (type === 'Tour Guide') {
        setTourGuides((prev) => prev.filter((guide) => guide.username !== username));
      } else if (type === 'Seller') {
        setSellers((prev) => prev.filter((seller) => seller.username !== username));
      } else if (type === 'Advertiser') {
        setAdvertisers((prev) => prev.filter((advertiser) => advertiser.username !== username));
      }
    } catch (error) {
      console.error('Error rejecting application:', error);
    }
  };

  const renderTable = (data, type) => (
    <div className="admin-section">
      <h2 className="admin-title">{type} Applications</h2>
      <table className="admin-table">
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
                {type === 'Tour Guide' && (
                  <>
                        <button
                      className="admin-btn"
                      onClick={() => viewDocument(item.documents?.idProof)}
                      disabled={!item.documents || !item.documents.idProof}
                    >
                      ID 
                    </button>
                    <button
                      className="admin-btn"
                      onClick={() => viewDocument(item.documents?.certificates)}
                      disabled={!item.documents || !item.documents.certificates}
                    >
                      Certificates
                    </button>
                  </>
                )}
                {type === 'Seller' && (
                  <>
                     <button
                      className="admin-btn"
                      onClick={() => viewDocument(item.documents?.idSellerProof)}
                      disabled={!item.documents || !item.documents.idSellerProof}
                    >
                      ID 
                    </button>
                    <button
                      className="admin-btn"
                      onClick={() => viewDocument(item.documents?.taxationRegisteryCard)}
                      disabled={!item.documents || !item.documents.taxationRegisteryCard}
                    >
                      Taxation Card
                    </button>
                  </>
                )}
                {type === 'Advertiser' && (
                  <>
                   
                    <button
                      className="admin-btn"
                      onClick={() => viewDocument(item.documents?.idAdvertiserProof)}
                      disabled={!item.documents || !item.documents.idAdvertiserProof}
                    >
                      ID
                    </button>
                    <button
                      className="admin-btn"
                      onClick={() => viewDocument(item.documents?.taxationRegisteryCardAdvertiser)}
                      disabled={!item.documents || !item.documents.taxationRegisteryCardAdvertiser}
                    >
                      Taxation Card 
                    </button>
                  </>
                )}
              </td>
              <td>
                <button
                  className="admin-btn admin-btn-success"
                  onClick={() => acceptApplication(item.username, type)}
                >
                  Accept
                </button>
                <button
                  className="admin-btn admin-btn-danger"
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
  const renderProductTable = (data) => (
    <div className="admin-section">
      <h2 className="admin-title">Product Inventory</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Sold</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item._id}>
              <td>{item.Name}</td>
              <td>{item.Quantity}</td>
              <td>{item.Sold}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  
  return (
    <div className="admin-container">
      {/* Sidebar */}
      <nav className="main-menu">
        <ul>
          <li>
          <a href="#" onClick={() => setModalShow(true)}> {/* Button to open modal */}
              <i className="fa fa-home fa-2x"></i>
              <span className="nav-text">
                Add Tourism Governor
              </span>
            </a>
          </li>
          <li className="has-subnav">
  <Link to="/categories">
    <i className="fa fa-globe fa-2x"></i>
    <span className="nav-text">View Categories </span>
  </Link>
</li>

          <li className="has-subnav">
            <a href="/preferences">
              <i className="fa fa-comments fa-2x"></i>
              <span className="nav-text">View Preferences</span>
            </a>
          </li>
          <li className="has-subnav">
            <a href="/admin-complaints">
              <i className="fa fa-camera-retro fa-2x"></i>
              <span className="nav-text">View Complaints</span>
            </a>
          </li>
          <li>
            <a href="/adminsellerproduct">
              <i className="fa fa-film fa-2x"></i>
              <span className="nav-text">View Products</span>
            </a>
          </li>
          <li>
            <a href="/admin-delete-account">
              <i className="fa fa-book fa-2x"></i>
              <span className="nav-text">Delete Users</span>
            </a>
          </li>
          <li>
            <a href="#">
              <i className="fa fa-cogs fa-2x"></i>
              <span className="nav-text">Flag Events</span>
            </a>
          </li>
          
          <li>
            <a href="/admin-changepassword">
              <i className="fa fa-info fa-2x"></i>
              <span className="nav-text">Change Password</span>
            </a>
          </li>
          
          <li>
            <a href="/admin-productsales-table">
              <i className="fa fa-info fa-2x"></i>
              <span className="nav-text">View Product Sales</span>
            </a>
          </li>
        </ul>
        <ul className="logout">
          <li>
            <a href="#">
              <i className="fa fa-power-off fa-2x"></i>
              <span className="nav-text">Logout</span>
            </a>
          </li>
        </ul>
      </nav>

      <div className="admin-content">
        <AdminNavbar /> {/* Include Navbar here */}
        <div className="admin-profile">
          <h1 className="admin-title">Admin Profile</h1>

          {/* Render tables for each type */}
        
          {renderTable(tourGuides, 'Tour Guide')}
          {renderTable(sellers, 'Seller')}
          {renderTable(advertisers, 'Advertiser')}
          
      {currentDocument && (
        <div className="admin-modal">
          <div className="admin-modal-content">
            <span
              className="admin-modal-close"
              onClick={closeDocument}
            >
              &times;
            </span>
            <iframe
              src={`http://localhost:3002/${currentDocument}`}
              className="admin-iframe"
              title="Document View"
            />
          </div>
        </div>
      )}
        </div>
      </div>
      {modalShow && (
        <div
          className="modal fade show d-flex align-items-center justify-content-center"
          tabIndex="-1"
          style={{
            display: "block",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 1050,
          }}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            style={{
              maxWidth: "30%",
              width: "80%",
            }}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add New Tourism Governor</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setModalShow(false)}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                {/* Display error message if it exists */}
                {errorMessage && (
                  <div className="alert alert-danger" role="alert">
                    {errorMessage}
                  </div>
                )}
                {successMessage && (
                  <div className="alert alert-success" role="alert">
                    {successMessage}
                  </div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="form-group mb-3">
                    <label htmlFor="username">Username</label>
                    <input
                      type="text"
                      className="form-control"
                      id="username"
                      placeholder="Enter username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="d-flex justify-content-end">
                    <button type="submit" className="btn" 
                      style={{
                        backgroundColor: buttonColor,
                        color: 'white',
                        border: `2px solid ${buttonColor}`,
                        padding: '8px 16px',
                        borderRadius: '5px',
                      }}
                    >
                      Invite
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFinalProfile;
