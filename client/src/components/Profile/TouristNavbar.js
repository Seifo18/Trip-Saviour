import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";

function TouristCustomNavbar({ handleSignup, handleLogin }) {
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [modalShow, setModalShow] = useState(false);
  const [modalType, setModalType] = useState(""); // Track modal type (admin or governor)
  const [messageType, setMessageType] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState(""); // State for confirming the new password
  const [message, setMessage] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false); // State for toggling password visibility
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [wallet, setWallet] = useState(0); // Assuming wallet state is available
  const [loyaltyPoints, setLoyaltyPoints] = useState(0); // Assuming loyalty points are fetched initially
  const [level, setLevel] = useState(1); // Tourist level
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({});
  const [alertMessage, setAlertMessage] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const handleChangePassword = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user")); // Retrieve logged-in user's data

    if (newPassword !== confirmNewPassword) {
      setMessage("New password and confirmation do not match.");
      return;
    }

    try {
      const response = await axios.put(
        "http://localhost:3002/tourist/change-password",
        {
          username: user.username,
          currentPassword,
          newPassword,
        }
      );

      // Check response data for success
      if (response.data.success) {
        setMessage("Password changed successfully!");
        setTimeout(() => {
          navigate("/tourist-profile2"); // Change this to your actual login route
        }, 2000); // Redirect after 2 seconds
      } else {
        setMessage(response.data.message || "Current password is incorrect.");
      }
    } catch (err) {
      console.error("Error changing password:", err.response);
      setMessage(
        err.response?.data?.message || "An error occurred. Please try again."
      );
    }
  };
  const handleAccountDeletionRequest = async () => {
    const user = JSON.parse(localStorage.getItem("user")); // Retrieve user data
    const username = user?.username || "";

    if (!username) {
      alert("User is not logged in or username is missing.");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3002/request-account-deletion",
        {
          Username: username,
          status: "pending",
          requestDate: new Date(),
        }
      );
      alert(response.data.message);
    } catch (error) {
      console.error("Error requesting account deletion:", error);
      alert(
        "Failed to submit account deletion request. Please try again later."
      );
    }

    setShowDeleteModal(false); // Close the modal after action
  };
  const handleRedeemPoints = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const username = user?.username;

      if (!username) {
        return alert("User not found.");
      }

      const response = await axios.post(
        "http://localhost:3002/tourist/redeem-points",
        { username }
      );

      // Set success message for the alert
      setAlertMessage(response.data.message);
      setShowAlert(true);

      // Hide the alert after 3 seconds
      setTimeout(() => {
        setShowAlert(false);
      }, 1000);

      // Update other data if necessary
      setWallet(response.data.newWalletBalance);
      setLoyaltyPoints(response.data.remainingPoints);
      setLevel(response.data.newlevel); // Set new level

      fetchData();
    } catch (error) {
      console.error("Error redeeming points:", error);
      setAlertMessage("Failed to redeem points. Please try again.");
      setShowAlert(true);

      setTimeout(() => {
        setShowAlert(false);
      }, 3000);
    }
  };

  const fetchData = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      const { username } = user;
      try {
        const response = await fetch(
          `http://localhost:3002/tourist/profile/${username}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch profile data");
        }

        const data = await response.json();
        setProfileData(data);
        setFormData(data); // Initialize form data with fetched data
      } catch (err) {
        console.error(err);
        setProfileData(null);
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  };
  return (
    <nav className="container-fluid shadow-sm navbar navbar-expand-lg navbar-light bg-white ">
      {showAlert && (
        <div
          style={{
            position: "fixed",
            top: "10px", // Adjusted to make it appear at the top
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "#5ddec2", // Light green color
            color: "white",
            padding: "10px 20px",
            borderRadius: "5px",
            fontSize: "16px",
            zIndex: 9999,
            width: "auto",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          }}
        >
          {alertMessage}
        </div>
      )}
      <a className="navbar-brand fs-3" href="/" style={{ color: "#9095A1" }}>
        <img alt="Logo" className="logo" />
      </a>
      <button
        className="navbar-toggler me-3"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Navbar Items */}
      <div
        className="collapse navbar-collapse justify-content-end" // Align navbar items to the right
        id="navbarNav"
      >
        <ul className="navbar-nav ms-0" style={{ fontSize: "18px" }}>
          <li className="nav-item">
            <a
              className="nav-link navbar-link me-lg-4 ms-lg-0 ms-3"
              onClick={() => navigate("/tourist-itinerary")}
            >
              Home
            </a>
          </li>
          <li className="nav-item dropdown">
            <a
              className="nav-link navbar-link dropdown-toggle me-lg-4"
              href="#"
              id="navbarDropdownMenuLink"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Book
            </a>
            <ul
              className="dropdown-menu"
              aria-labelledby="navbarDropdownMenuLink"
            >
              <li>
                <a
                  style={{ cursor: "pointer" }}
                  className="dropdown-item"
                  onClick={() => navigate("/tourist-itinerary")}
                >
                  Itinerary
                </a>
              </li>
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => navigate("/tourist-activity")}
                >
                  Activity
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="/book-flight">
                  Flight
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="/book-hotel">
                  Hotel
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="/book-transportation">
                  Transportation
                </a>
              </li>
            </ul>
          </li>
          <li className="nav-item dropdown">
            <a
              className="nav-link navbar-link dropdown-toggle me-lg-4"
              href="#"
              id="navbarDropdownMenuLink"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Products
            </a>
            <ul
              className="dropdown-menu"
              aria-labelledby="navbarDropdownMenuLink"
            >
              <li>
                <a
                  className="dropdown-item"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/product-tourist-page")}
                >
                  Products
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="/orders">
                  Purchases
                </a>
              </li>
            </ul>
          </li>
          <li className="nav-item">
            <a
              className="nav-link navbar-link me-lg-4 ms-lg-0 ms-3"
              onClick={() => navigate("/tourist-hp")}
            >
              Historical Places
            </a>
          </li>
          <li className="nav-item dropdown">
            <a
              className="nav-link navbar-link dropdown-toggle me-lg-4"
              href="#"
              id="navbarDropdownMenuLink"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              My Bookings
            </a>
            <ul
              className="dropdown-menu"
              aria-labelledby="navbarDropdownMenuLink"
            >
              <li>
                <a className="dropdown-item">Itineraries</a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Activities
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Flights
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Hotels
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Transportation
                </a>
              </li>
            </ul>
          </li>
          <li className="nav-item">
            <a
              className="nav-link navbar-link me-lg-4 ms-lg-0 ms-3"
              onClick={() => navigate("/tourist-complaints")}
            >
              Complaints
            </a>
          </li>
          <li className="nav-item dropdown">
            <a
              className="nav-link navbar-link dropdown-toggle me-lg-4"
              href="#"
              id="navbarDropdownMenuLink"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Rate
            </a>
            <ul
              className="dropdown-menu"
              aria-labelledby="navbarDropdownMenuLink"
            >
              <li>
                <a
                  className="dropdown-item"
                  style={{ cursor: "pointer" }}
                  onClick={() =>
                    navigate("/rate-comment-itineraries-tourguide")
                  }
                >
                  Itineraries & Tour Guides
                </a>
              </li>
              <li>
                <a
                  className="dropdown-item"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/attended-activites")}
                >
                  Activities
                </a>
              </li>
              <li>
                <a
                  className="dropdown-item"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/rate-products")}
                >
                  Products
                </a>
              </li>
            </ul>
          </li>
        </ul>
        <div className="d-flex ms-auto">
          <li className="nav-item wishlist">
            <a
              className="nav-link navbar-link me-lg-2 ms-lg-0 ms-3"
              onClick={() => navigate("/wishlist")}
              style={{ cursor: "pointer" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-bag-heart"
                viewBox="0 0 16 16"
                style={{ color: "#5ddec2" }}
              >
                <path
                  fill-rule="evenodd"
                  d="M10.5 3.5a2.5 2.5 0 0 0-5 0V4h5zm1 0V4H15v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4h3.5v-.5a3.5 3.5 0 1 1 7 0M14 14V5H2v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1M8 7.993c1.664-1.711 5.825 1.283 0 5.132-5.825-3.85-1.664-6.843 0-5.132"
                />
              </svg>
            </a>
          </li>
          <li className="nav-item">
            <a
              className="nav-link navbar-link me-lg-4 ms-lg-0 ms-3"
              onClick={() => navigate("/cart")}
              style={{ color: "#9095A1" }}
            >
              My Cart
            </a>
          </li>
          <li className="nav-item dropdown">
            <img
              src="https://via.placeholder.com/40"
              alt="Profile"
              className="rounded-circle dropdown-toggle me-lg-3"
              style={{ cursor: "pointer" }}
              id="profileDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            />
            <ul
              className="dropdown-menu dropdown-menu-end me-2"
              aria-labelledby="navbarDropdownMenuLink"
            >
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => navigate("/tourist-profile2")}
                >
                  View Profile
                </a>
              </li>
              <li>
                <a className="dropdown-item" onClick={handleRedeemPoints}>
                  Redeem Points
                </a>
              </li>
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => {
                    setModalShow(true);
                    setModalType("change-password");
                  }}
                >
                  Change Password
                </a>
              </li>
              <li>
                <a
                  className="dropdown-item"
                  onClick={() => setShowDeleteModal(true)}
                  style={{ color: "red" }}
                >
                  Delete account
                </a>
              </li>
            </ul>
          </li>
        </div>
      </div>
      {modalShow && (
        <div
          className="modal d-flex align-items-center justify-content-center"
          tabIndex="-1"
          style={{
            display: modalShow ? "block" : "none",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 1050,
          }}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            style={{
              maxWidth: "35%",
              width: "80%",
            }}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {modalType === "admin" && "Add New Admin"}
                  {modalType === "governor" && "Add Tourism Governor"}
                  {modalType === "change-password" && "Change Password"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setModalShow(false)}
                  aria-label="Close"
                ></button>
              </div>

              <div className="modal-body">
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
                {/* Change Password Form */}
                {modalType === "change-password" && (
                  <form
                    onSubmit={handleChangePassword}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "15px",
                    }}
                  >
                    <div
                      className="form-group"
                      style={{ position: "relative" }}
                    >
                      <label htmlFor="currentPassword">Current Password</label>
                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        className="form-control"
                        id="currentPassword"
                        placeholder="Enter current password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        required
                        style={{
                          padding: "10px 40px 10px 10px",
                          borderRadius: "5px",
                          border: "1px dashed #ccc",
                        }}
                      />
                      <span
                        role="button"
                        onClick={() =>
                          setShowCurrentPassword(!showCurrentPassword)
                        }
                        style={{
                          position: "absolute",
                          top: "50%",
                          right: "10px",
                          cursor: "pointer",
                          color: "#5ddec2",
                        }}
                      >
                        {showCurrentPassword ? "👁️" : "🙈"}
                      </span>
                    </div>

                    <div
                      className="form-group"
                      style={{ position: "relative" }}
                    >
                      <label htmlFor="newPassword">New Password</label>
                      <input
                        type={showNewPassword ? "text" : "password"}
                        className="form-control"
                        id="newPassword"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        style={{
                          padding: "10px 40px 10px 10px",
                          borderRadius: "5px",
                          border: "1px dashed #ccc",
                        }}
                      />
                      <span
                        role="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        style={{
                          position: "absolute",
                          top: "50%",
                          right: "10px",
                          cursor: "pointer",
                          color: "#5ddec2",
                        }}
                      >
                        {showNewPassword ? "👁️" : "🙈"}
                      </span>
                    </div>

                    <div
                      className="form-group"
                      style={{ position: "relative" }}
                    >
                      <label htmlFor="confirmNewPassword">
                        Confirm New Password
                      </label>
                      <input
                        type={showConfirmNewPassword ? "text" : "password"}
                        className="form-control"
                        id="confirmNewPassword"
                        placeholder="Confirm new password"
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        required
                        style={{
                          padding: "10px 40px 10px 10px",
                          borderRadius: "5px",
                          border: "1px dashed #ccc",
                        }}
                      />
                      <span
                        role="button"
                        onClick={() =>
                          setShowConfirmNewPassword(!showConfirmNewPassword)
                        }
                        style={{
                          position: "absolute",
                          top: "50%",
                          right: "10px",
                          cursor: "pointer",
                          color: "#5ddec2",
                        }}
                      >
                        {showConfirmNewPassword ? "👁️" : "🙈"}
                      </span>
                    </div>

                    <button type="submit" style={styles.submitButton}>
                      Change Password
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      {showDeleteModal && (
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
            <div
              className="modal-content"
              style={{
                borderRadius: "10px",
                padding: "20px",
              }}
            >
              <div className="modal-header">
                <h5 className="modal-title">Confirm Account Deletion</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <p
                  style={{
                    fontSize: "16px",
                    color: "#333",
                    marginBottom: "20px",
                  }}
                >
                  Are you sure you want to <strong>permanently delete</strong>{" "}
                  your account? This action cannot be undone, and all your data
                  will be lost.
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center", // Center-align the buttons
                    alignItems: "center",
                    gap: "10px", // Reduced gap between buttons
                    marginTop: "20px",
                  }}
                >
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    style={{
                      backgroundColor: "#d3d3d3", // Light gray for Cancel button
                      color: "#333",
                      border: "none",
                      padding: "10px 12px", // Reduced size
                      borderRadius: "4px",
                      fontSize: "13px",
                      width: "100px",
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAccountDeletionRequest}
                    style={{
                      backgroundColor: "#ff4d4d", // Red color for Delete button
                      color: "#fff",
                      border: "none",
                      padding: "10px 12px", // Reduced size
                      borderRadius: "4px",
                      fontSize: "13px",
                      width: "100px",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
const styles = {
  container: {
    width: "30vw",
    height: "auto",
    margin: "0 auto",
    padding: "20px",
    backgroundColor: "#f9f9f988",
    border: "1px solid #fff",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  },
  header: {
    textAlign: "center",
    marginBottom: "15px",
  },
  formContainer: {
    display: "flex",
    flexDirection: "column",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px dashed #ccc",
    width: "100%",
  },
  submitButton: {
    backgroundColor: "#5ddec2",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "5px",
    marginLeft: "auto", // This moves the button to the right
  },
  message: {
    textAlign: "center",
    color: "red",
    marginTop: "15px",
  },
};

export default TouristCustomNavbar;
