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
  const { username, email, nationality, mobileNumber, work_status } = location.state || {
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
          </button> {/* New button added here */}
        </div>
      </div>
    </div>
  );
};

export default TouristProfile;
