import React, { useState } from 'react';
import axios from 'axios';

const AdminNavbar = () => {
  const [modalShow, setModalShow] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(""); // State for error message
  const [successMessage, setSuccessMessage] = useState(""); // State for success message

  const buttonColor = '#5ddec2'; // The color of the button in the navbar and modal
  const hoverColor = '#51c7ad'; // The hover color of the button in the navbar

  // Handle form submission for creating a new admin
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage(''); // Reset success message before submitting
    try {
      const response = await axios.post('http://localhost:3002/createAdmin', {
        username: username,
        Password: password
      });
      console.log('Admin created:', response);
      setSuccessMessage('Admin created successfully!');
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

  return (
    <div>
      <nav 
        className="navbar navbar-expand-lg navbar-light bg-white"
        style={{
          position: 'fixed',
          top: '0',
          right: '0',
          width: 'auto',
          zIndex: '1000',
        }}
      >
        <button
          className="navbar-toggler me-3"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{ border: 'none', background: 'transparent' }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse ms-1 mb-lg-0 mb-4 mt-lg-0 mt-4" id="navbarNav">
          <ul className="navbar-nav fs-5 ms-0 d-flex align-items-center" style={{ display: 'flex', alignItems: 'center' }}>
            <li className="nav-item">
              <button 
                className="button" 
                style={{
                  display: 'inline-flex', 
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: '6px 8px',
                  gap: '6px',
                  height: '35px',
                  width: '120px',
                  border: `2px solid ${buttonColor}`,
                  backgroundColor: buttonColor,
                  borderRadius: '50px',
                  cursor: 'pointer',
                  position: 'relative',
                  fontSize: '0.8rem',
                  color: 'white',
                  transition: 'all 0.3s ease',
                  marginRight: "20px"
                }}
                onClick={() => setModalShow(true)} // Open modal when clicked
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.border = `2px solid ${buttonColor}`;
                  e.currentTarget.style.backgroundColor = hoverColor;
                  e.currentTarget.style.boxShadow = '0px 0px 10px #5ddec2';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.border = `2px solid ${buttonColor}`;
                  e.currentTarget.style.backgroundColor = buttonColor;
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <span 
                  className="span" 
                  style={{
                    borderRadius: '50%',
                    backgroundColor: hoverColor,
                    padding: '8px',
                    position: 'absolute',
                    left: '0',
                  }}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 23 21" 
                    height="16"  
                    width="18"
                    className="svg-icon"
                  >
                    <path 
                      stroke-linejoin="round" 
                      stroke-linecap="round" 
                      stroke-width="2" 
                      stroke="black" 
                      d="M1.97742 19.7776C4.45061 17.1544 7.80838 15.5423 11.5068 15.5423C15.2053 15.5423 18.5631 17.1544 21.0362 19.7776M16.2715 6.54229C16.2715 9.17377 14.1383 11.307 11.5068 11.307C8.87535 11.307 6.74212 9.17377 6.74212 6.54229C6.74212 3.91082 8.87535 1.77759 11.5068 1.77759C14.1383 1.77759 16.2715 3.91082 16.2715 6.54229Z"
                    ></path>
                  </svg>
                </span>
                <span 
                  className="label" 
                  style={{
                    lineHeight: '20px',
                    fontSize: '12px',
                    color: 'white',
                    marginLeft: '27px',
                    fontFamily: 'sans-serif',
                    letterSpacing: '0.5px',
                  }}
                >
                  Add Admin
                </span>
              </button>
            </li>
            
          </ul>
        </div>
      </nav>

      {/* Modal */}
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
              maxWidth: "30%", // Reduced the width to 30%
              width: "80%",
            }}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add New Admin</h5>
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

export default AdminNavbar;
