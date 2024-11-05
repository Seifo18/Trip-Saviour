import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "../styles/Profile.module.css";
import travel1 from "../images/image_1.jpeg";
import travel2 from "../images/image_2.jpeg";
import travel3 from "../images/image3.jpeg";
import travel4 from "../images/image_4.jpeg";

const TouristProfile = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {_id , username, email, nationality, mobileNumber, work_status } = location.state || {
    _id: "" ,
    username: "", // Mock data
    email: "", // Mock data
    nationality: "", // Mock data
    mobileNumber: "", // Mock data
    work_status: "", // Mock data
  };
  

  const handleRead = () => {
    navigate("/read-tourist-profile", { state: { username, email, nationality, mobileNumber, work_status } });
  };

  const handleUpdate = () => {
    navigate("/update-tourist-profile", { state: { username, email, nationality, mobileNumber, work_status } });
  };

  const handleSearch = () => {
    navigate("/search"); // Redirect to the search page
  };

  const handleViewProducts = () => {
    navigate("/view-products"); // Corrected to match the route in App.js
  };
  const handleViewActivities = () => {
    navigate("/view-upcoming-activities")
  }
  const handleViewHistoricalPlaces = () =>{
    navigate("/view-historicalPlaces") 
  }
  const handleViewItenraries = () => {
    navigate("/view-upcoming-itenraries")
  }
  // New handlers for additional buttons
  const handleViewItinerariess = () => {
    navigate("/itineraries"); // Redirect to itineraries page
  };

  const handleViewHistoricalPlacess = () => {
    navigate("/historical-places"); // Redirect to historical places page
  };

  const handleViewActivitiess = () => {
    navigate("/activities"); // Redirect to activities page
  };
  const handleChangePassword = () => {
    navigate("/tourist-change-password"); // Redirect to the change password page
  };
  const handleComplaints = () => {
    navigate("/tourist-complaints"); // Redirect to the change password page
  };
  const handleViewPurchases = () => {
    // Navigate to the TouristPurchases page, passing the user ID from localStorage
    const user = JSON.parse(localStorage.getItem("user"));
    const id = user?._id; // Get the user ID

    if (id) {
        navigate("/tourist-purchases", { state: { id } });
    } else {
        alert("User ID not found.");
    }
};
  const handlefileComplaint = () => {
    navigate("/file-complaint"); // Redirect to the change password page
  };

  return (
    <div className={styles.container}>
      <div className={styles.imageColumn}>
        <img src={travel1} alt="Travel 1" />
        <img src={travel2} alt="Travel 2" />
        <img src={travel3} alt="Travel 3" />
        <img src={travel4} alt="Travel 4" />
      </div>
      <div className={styles.mainContent}>
        <h3 className={styles.header}>Profile Page</h3>
        <div className={styles.buttonContainer}>
          <button className={`${styles.btn} ${styles.btnInfo}`} onClick={handleRead}>
            Read Profile
          </button>
          <button className={`${styles.btn} ${styles.btnWarning}`} onClick={handleUpdate}>
            Update Profile
          </button>
          <button className={`${styles.btn} ${styles.btnSearch}`} onClick={handleSearch}>
            Search for Museums/Activities
          </button>
          <button className={`${styles.btn} ${styles.btnProducts}`} onClick={handleViewProducts}>
            View Products
          </button>
          <button className={`${styles.btn} ${styles.btnProducts}`} onClick={handleViewActivities}>
            View Activities 
          </button>
          <button className={`${styles.btn} ${styles.btnProducts}`} onClick={handleViewItenraries}>
            View Itenraries 
          </button>
          <button className={`${styles.btn} ${styles.btnProducts}`} onClick={handleViewHistoricalPlaces}>
            View HistoricalPlaces
          </button> {/* New button added here */}
         
          <button className={`${styles.btn} ${styles.btnInfo}`} onClick={handleViewItinerariess}>
            show Itineraries
          </button>
          <button className={`${styles.btn} ${styles.btnWarning}`} onClick={handleViewHistoricalPlacess}>
            Show Historical Places
          </button>
          <button className={`${styles.btn} ${styles.btnSearch}`} onClick={handleViewActivitiess}>
            Show Activities
          </button>
          <button className={`${styles.btn} ${styles.btnWarning}`} onClick={handleChangePassword}>
            Change Password
          </button>
          <button className={`${styles.btn} ${styles.btnWarning}`} onClick={handlefileComplaint}>
            File Complaint
          </button>
          <button className={`${styles.btn} ${styles.btnWarning}`} onClick={handleComplaints}>
            My Complaints
          </button>
          <button className={`${styles.btn} ${styles.btnWarning}`} onClick={handleViewPurchases}>
            My Purchases
          </button>

        </div>
      </div>
    </div>
  );
};

export default TouristProfile;