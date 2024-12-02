import React, { useState, useEffect } from "react";
import axios from "axios";
import AdvertiserNavbar from "./AdvertiserNavbar";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // Core Swiper CSS
import "swiper/css/navigation"; // Navigation buttons
import "swiper/css/pagination"; // Pagination dots
import { Navigation, Pagination } from "swiper/modules";
import "../../styles/HistoricalGuest.css";
import backButtonImage from '../../images/backbutton.png';
import CreateActivity from "./CreateActivity";
import DeleteActivityButton from "./DeleteActivityButton";
import { useNavigate } from "react-router-dom";


const ActivitiesView = () => {
  // State variables
  const [advertiserUsername, setAdvertiserUsername] = useState("");
  const [activities, setActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [error, setError] = useState("");
  const [editIndex, setEditIndex] = useState(-1); // Index of the activity being edited
  const [updatedData, setUpdatedData] = useState({}); // Data being edited

  const navigate = useNavigate();


  // Fetch all activities on component mount
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3002/advertiser/getAllActivities"
        );
        setActivities(response.data);
        console.log("Fetched Activities:", response.data);
      } catch (err) {
        console.error("Error fetching activities:", err);
        setError("Error fetching activities. Please try again.");
      }
    };

    fetchActivities();
  }, [activities]);

  // Handle input change for advertiserUsername
  const handleAdvertiserUsernameChange = (event) => {
    setAdvertiserUsername(event.target.value);
  };

  // Filter activities based on advertiserUsername
  const handleShowActivities = () => {
    console.log("Advertiser Username Entered:", advertiserUsername);
    const filtered = activities.filter((activity) => {
      const advertiserFromActivity = activity.advertiserUsername;
      return (
        advertiserFromActivity &&
        advertiserFromActivity.toLowerCase() ===
          advertiserUsername.toLowerCase()
      );
    });

    console.log("Filtered Activities:", filtered);

    if (filtered.length === 0) {
      setError("No activities found for this advertiser.");
      setFilteredActivities([]);
    } else {
      setFilteredActivities(filtered);
      setError("");
    }
  };

  // Handle input changes in the edit form
  //   const handleInputChange = (event) => {
  //     const { name, value } = event.target;
  //     setUpdatedData((prev) => ({
  //       ...prev,
  //       [name]: name === "price" ? Number(value) : value, // Convert to number if necessary
  //     }));
  //   };

  // The following functions are commented out to disable Edit and Delete functionalities

  /*
  // Handle updating an activity
  const handleUpdateActivity = async (id) => {
    try {
      const response = await axios.put(
        `http://localhost:3002/advertiser/updateActivity/${id}`,
        updatedData
      );
      setFilteredActivities((prev) =>
        prev.map((activity, index) =>
          index === editIndex ? response.data : activity
        )
      );
      setActivities((prev) =>
        prev.map((activity) => (activity._id === id ? response.data : activity))
      );
      setEditIndex(-1); // Exit edit mode
      setError("");
      console.log("Activity updated successfully");
    } catch (err) {
      console.error("Error updating activity:", err);
      setError("Error updating activity. Please try again.");
    }
  };

  // Handle deleting an activity
  const handleDeleteActivity = async (id) => {
    try {
      await axios.delete(`http://localhost:3002/advertiser/deleteActivity/${id}`);
      setFilteredActivities((prev) =>
        prev.filter((activity) => activity._id !== id)
      );
      setActivities((prev) => prev.filter((activity) => activity._id !== id));
      console.log("Activity deleted successfully");
    } catch (err) {
      console.error("Error deleting activity:", err);
      setError("Error deleting activity. Please try again.");
    }
  };

  // Handle clicking the edit button
  const handleEditClick = (index) => {
    setEditIndex(index);
    setUpdatedData(filteredActivities[index]); // Pre-fill with current data
  };
  */

  // Handle canceling the edit
  const handleCancelEdit = () => {
    setEditIndex(-1);
    setUpdatedData({});
  };

  // Inline styles for a professional, modern look
  const containerStyle = {
    padding: "20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: "1200px",
    margin: "auto",
    backgroundColor: "#f8f9fa",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  };

  const headerStyle = {
    textAlign: "center",
    color: "#343a40",
    marginBottom: "30px",
    fontSize: "2.5rem",
    fontWeight: "600",
  };

  const sortContainerStyle = {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  };

  const selectStyle = {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ced4da",
    fontSize: "16px",
    cursor: "pointer",
    backgroundColor: "#fff",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
  };

  const swiperStyle = {
    maxWidth: "100%",
    borderRadius: "8px"
  }

  const arrowStyle = {
    color: "rgba(128, 128, 128, 0.6)", // Grey with 60% opacity
    transition: "color 0.3s", // Smooth color transition
  };

  return (
    <div className="container-fluid w-100">
      <AdvertiserNavbar />
    <div className="container pt-4">
    <div className="d-flex justify-content-between">
      </div>

        
        
    <div style={containerStyle}>
    <div className="d-flex justify-content-between">
    <button 
          onClick={() => window.history.back()} 
          className=""
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            top: '13%',
         
            padding: 0,
          }}
        >
          <img 
            src={backButtonImage} 
            alt="Back to previous page" 
            style={{
              width: '85px',
              height: '85px',
            }}
            onClick={() => window.location.href = '/'}
          />
        </button>

        {/* Button */}
        </div>
      <h1 style={headerStyle}>My Activities</h1>
      <div className="d-flex justify-content-center align-items-center mb-4">
      <button onClick={() => navigate("/advertiser-create-activity")} className="icon-btn add-complaint-btn">
        <div className="add-complaint-icon"></div>
        <div className="btn-txt">Add Activity</div>
      </button>
      </div>

      


      {/* Dropdown for sorting */}

      {activities.filter(activity => !activity.isFlagged).map((activity, index) => (
  <div className="row my-5" key={activity._id}>
    {/* Alternate the order based on the index */}
    {index % 2 === 0 ? (
      <div className="card d-flex flex-row">
        {/* Text First, Image Second */}
        <div className="col-md-6 col-12 order-md-1 order-2 p-4">
          <div className="ms-md-5 ps-lg-5 text-md-start text-center">
            <div className="d-flex justify-content-start align-items-center">
              <h1 className="mb-4 text-nowrap">
                {activity.name}
              </h1>
              {/* Delete button next to activity name */}
              <DeleteActivityButton activityNameParam={activity.name} />
            </div>
            <div className="d-flex align-items-center">
              {/* Render stars based on the rating */}
              {[...Array(5)].map((_, index) => (
                <span
                  key={index}
                  className={`me-1 ${index < activity.rating ? "text-warning" : "text-secondary"}`}
                >
                  ★
                </span>
              ))}
            </div>

            <hr className="d-md-block d-none" style={{ width: "40%", color: "rgb(5, 5, 112)" }} />

            <div className="d-flex">
              <p className="fw-bold me-1">Location:</p>
              <p>{activity.location}</p>
            </div>
            <div className="d-flex">
              <p className="fw-bold me-1">Date:</p>
              <p>{activity.date ? new Date(activity.date).toLocaleDateString() : "N/A"}</p>
            </div>
            <div className="d-flex">
              <p className="fw-bold me-1">Category:</p>
              <p>{activity.category}</p>
            </div>
            <div className="d-flex">
              <p className="fw-bold me-1">Special Discounts:</p>
              <p>{activity.specialDiscounts || "N/A"}</p>
            </div>
            <div className="d-flex">
              <p className="fw-bold me-1">Price:</p>
              <p>${activity.price}</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-12 order-md-2 order-1 text-center align-content-center mb-md-0 mb-4">
          {activity.pictures.length > 0 && (
            <Swiper
              modules={[Navigation, Pagination]}
              navigation={{
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }}
              pagination={{ clickable: true }}
              spaceBetween={10}
              slidesPerView={1}
              style={swiperStyle}
            >
              {activity.pictures.map((picture, index) => (
                <SwiperSlide key={index}>
                  <img
                    className="img-square"
                    src={picture}
                    alt={`Activity ${activity.name} ${index + 1}`}
                    style={{ width: "75%", height: "300px", objectFit: "cover", borderRadius: "8px" }}
                  />
                </SwiperSlide>
              ))}
              <div className="swiper-button-next" style={arrowStyle}></div>
              <div className="swiper-button-prev" style={arrowStyle}></div>
            </Swiper>
          )}
        </div>
        <hr />
      </div>
    ) : (
      <div className="card d-flex flex-row p-4">
        {/* Image First, Text Second */}
        <div className="col-md-6 col-12 order-md-1 order-1 text-center align-content-center mb-md-0 mb-4">
          {activity.pictures.length > 0 && (
            <Swiper
              modules={[Navigation, Pagination]}
              navigation={{
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }}
              pagination={{ clickable: true }}
              spaceBetween={10}
              slidesPerView={1}
              style={swiperStyle}
            >
              {activity.pictures.map((picture, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={picture}
                    alt={`Activity ${activity.name} ${index + 1}`}
                    style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px" }}
                  />
                </SwiperSlide>
              ))}
              <div className="swiper-button-next" style={arrowStyle}></div>
              <div className="swiper-button-prev" style={arrowStyle}></div>
            </Swiper>
          )}
        </div>
        <div className="col-md-6 col-12 order-md-2 order-2">
          <div className="ms-md-5 ps-lg-5 text-md-start text-center">
            <div className="d-flex justify-content-start align-items-center">
              <h1 className="mb-4">
                {activity.name}
              </h1>
              {/* Delete button next to activity name */}
              <DeleteActivityButton activityNameParam={activity.name} />
            </div>
            <div className="d-flex align-items-center">
              {/* Render stars based on the rating */}
              {[...Array(5)].map((_, index) => (
                <span
                  key={index}
                  className={`me-1 ${index < activity.rating ? "text-warning" : "text-secondary"}`}
                >
                  ★
                </span>
              ))}
            </div>

            <hr className="d-md-block d-none" style={{ width: "40%", color: "rgb(5, 5, 112)" }} />

            <div className="d-flex">
              <p className="fw-bold me-1">Location:</p>
              <p>{activity.location}</p>
            </div>
            <div className="d-flex">
              <p className="fw-bold me-1">Date:</p>
              <p>{activity.date ? new Date(activity.date).toLocaleDateString() : "N/A"}</p>
            </div>
            <div className="d-flex">
              <p className="fw-bold me-1">Category:</p>
              <p>{activity.category}</p>
            </div>
            <div className="d-flex">
              <p className="fw-bold me-1">Special Discounts:</p>
              <p>{activity.specialDiscounts || "N/A"}</p>
            </div>
            <div className="d-flex">
              <p className="fw-bold me-1">Price:</p>
              <p>${activity.price}</p>
            </div>
          </div>
        </div>
      </div>
    )}
  </div>
))}



      </div>
      </div>
      </div>
  );
};

{/* <div style={styles.container}>
    //   <h1 style={styles.header}>Activities Search</h1>
    //   <div style={styles.inputContainer}>
    //     <input */}
    //       type="text"
    //       placeholder="Enter Advertiser Username"
    //       value={advertiserUsername}
    //       onChange={handleAdvertiserUsernameChange}
    //       style={styles.input}
    //     />
    //     <button onClick={handleShowActivities} style={styles.button}>
    //       Show Activities
    //     </button>
    //   </div>

    //   {error && <p style={styles.error}>{error}</p>}

    //   {filteredActivities.length > 0 && (
    //     <div style={styles.activitiesContainer}>
    //       <h2 style={styles.subHeader}>Activities:</h2>
    //       {filteredActivities.map((activity, index) => (
    //         <div key={activity._id} style={styles.activityBox}>
    //           <div style={styles.buttonContainer}>
    //             {/*
    //             <button
    //               onClick={() => handleEditClick(index)}
    //               style={styles.editButton}
    //             >
    //               Edit
    //             </button>
    //             <button
    //               onClick={() => handleDeleteActivity(activity._id)}
    //               style={styles.deleteButton}
    //             >
    //               Delete
    //             </button>
    //             */}
    //           </div>

    //           {editIndex === index ? (
    //             <div style={styles.editContainer}>
    //               {/* Editable Fields
    //               <label style={styles.label}>Name:</label>
    //               <input
    //                 type="text"
    //                 name="name"
    //                 value={updatedData.name || ""}
    //                 onChange={handleInputChange}
    //                 style={styles.input}
    //               />

    //               <label style={styles.label}>Advertiser Username:</label>
    //               <input
    //                 type="text"
    //                 name="advertiserUsername"
    //                 value={updatedData.advertiserUsername || ""}
    //                 onChange={handleInputChange}
    //                 style={styles.input}
    //               />

    //               <label style={styles.label}>Location:</label>
    //               <input
    //                 type="text"
    //                 name="location"
    //                 value={updatedData.location || ""}
    //                 onChange={handleInputChange}
    //                 style={styles.input}
    //               />

    //               <label style={styles.label}>Description:</label>
    //               <textarea
    //                 name="description"
    //                 value={updatedData.description || ""}
    //                 onChange={handleInputChange}
    //                 style={{ ...styles.input, height: "80px" }}
    //               />

    //               <label style={styles.label}>Date:</label>
    //               <input
    //                 type="date"
    //                 name="date"
    //                 value={updatedData.date ? updatedData.date.substring(0, 10) : ""}
    //                 onChange={handleInputChange}
    //                 style={styles.input}
    //               />

    //               <label style={styles.label}>Price:</label>
    //               <input
    //                 type="number"
    //                 name="price"
    //                 value={updatedData.price || ""}
    //                 onChange={handleInputChange}
    //                 style={styles.input}
    //               />

    //               <label style={styles.label}>Category:</label>
    //               <input
    //                 type="text"
    //                 name="category"
    //                 value={updatedData.category || ""}
    //                 onChange={handleInputChange}
    //                 style={styles.input}
    //               />

    //               {/* Add other fields as necessary */}
    //               {/* 
    //               <button
    //                 onClick={() => handleUpdateActivity(activity._id)}
    //                 style={styles.button}
    //               >
    //                 Update
    //               </button> */}
    //               {/* <button
    //                 onClick={handleCancelEdit}
    //                 style={styles.cancelButton}
    //               >
    //                 Cancel
    //               </button> */}
    //             </div>
    //           ) : (
    //             <div style={styles.activityDetails}>
    //               <p>
    //                 <strong>Name:</strong> {activity.name}
    //               </p>
    //               <p>
    //                 <strong>Advertiser Username:</strong>{" "}
    //                 {activity.advertiserUsername}
    //               </p>
    //               <p>
    //                 <strong>Location:</strong> {activity.location}
    //               </p>
    //               <p>
    //                 <strong>Description:</strong> {activity.description}
    //               </p>
    //               <p>
    //                 <strong>Date:</strong>{" "}
    //                 {new Date(activity.date).toLocaleDateString()}
    //               </p>
    //               <p>
    //                 <strong>Price:</strong> ${activity.price}
    //               </p>
    //               <p>
    //                 <strong>Category:</strong> {activity.category}
    //               </p>
    //               {activity.pictures && activity.pictures.length > 0 && (
    //                 <div>
    //                   <h4>Pictures:</h4>
    //                   {activity.pictures.map((pic, idx) => (
    //                     <img
    //                       key={idx}
    //                       src={pic}
    //                       alt={`Activity ${activity.name} - pic ${idx + 1}`}
    //                       width="150"
    //                       style={{ marginRight: "10px", marginBottom: "10px" }}
    //                     />
    //                   ))}
    //                 </div>
    //               )}
    //             </div>
    //           )}
    //         </div>
    //       ))}
    //     </div>
    //   )}
    // </div>

// // Inline styles for the component
// const styles = {
//   container: {
//     padding: "20px",
//     maxWidth: "900px",
//     margin: "0 auto",
//     fontFamily: "Arial, sans-serif",
//   },
//   header: {
//     textAlign: "center",
//     marginBottom: "20,
//   },
//   inputContainer: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginBottom: "20px",
//     flexWrap: "wrap",
//   },
//   input: {
//     padding: "10px",
//     width: "70%",
//     border: "1px solid #ccc",
//     borderRadius: "4px",
//     marginBottom: "10px",
//   },
//   button: {
//     padding: "10px 15px",
//     backgroundColor: "#4CAF50",
//     color: "white",
//     border: "none",
//     borderRadius: "4px",
//     cursor: "pointer",
//     height: "42px",
//     marginBottom: "10px",
//   },
//   error: {
//     color: "red",
//     textAlign: "center",
//   },
//   activitiesContainer: {
//     marginTop: "20px",
//   },
//   subHeader: {
//     marginBottom: "10px",
//   },
//   activityBox: {
//     border: "1px solid #ccc",
//     padding: "15px",
//     marginBottom: "10px",
//     borderRadius: "4px",
//     position: "relative",
//   },
//   buttonContainer: {
//     position: "absolute",
//     top: "10px",
//     right: "10px",
//   },
//   editButton: {
//     background: "#FFA500",
//     color: "white",
//     border: "none",
//     cursor: "pointer",
//     padding: "5px 10px",
//     borderRadius: "4px",
//     marginRight: "5px",
//   },
//   deleteButton: {
//     background: "red",
//     color: "white",
//     border: "none",
//     cursor: "pointer",
//     padding: "5px 10px",
//     borderRadius: "4px",
//   },
//   editContainer: {
//     marginTop: "20px",
//   },
//   label: {
//     marginTop: "10px",
//     fontWeight: "bold",
//     display: "block",
//   },
//   activityDetails: {
//     marginTop: "10px",
//   },
//   cancelButton: {
//     padding: "10px 15px",
//     backgroundColor: "#f44336",
//     color: "white",
//     border: "none",
//     borderRadius: "4px",
//     cursor: "pointer",
//     marginTop: "10px",
//     marginLeft: "10px",
//   },
// };

export default ActivitiesView;
