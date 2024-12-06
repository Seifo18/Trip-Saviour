import React, { useEffect, useState } from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // Core Swiper CSS
import "swiper/css/navigation"; // Navigation buttons
import "swiper/css/pagination"; // Pagination dots
import { Navigation, Pagination } from "swiper/modules";
import "../../styles/HistoricalGuest.css";
import CustomNavbar from "../CustomNavbar";
import backButtonImage from "../../images/backbutton.png";
import ShareLinkItinerary from "../ShareLinkItinerary"; // Import the ShareLink component


const ActivityGuest = () => {
  const [activities, setActivities] = useState([]);
  const [sortBy, setSortBy] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(""); // Loading state
  const navigate = useNavigate(); // Initialize navigate

  const [error, setError] = useState("");
  const [categories, setCategories] = useState([]); // State to hold categories
  const [category, setCategory] = useState("");
  const [startPrice, setStartPrice] = useState(0);
  const [endPrice, setEndPrice] = useState(100000);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [rating, setRating] = useState("");

  const [showFilters, setShowFilters] = useState(false);

  const handleSliderChange = (values) => {
    setStartPrice(values[0]);
    setEndPrice(values[1]);
  };

  const fetchActivities = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        "http://localhost:3002/getUpcomingActivities"
      );
      const fetchedActivities = response.data;
      const filteredActivities = fetchedActivities.filter(activity => !activity.isFlagged);

      setActivities(filteredActivities);

      // Extract unique categories after fetching activities
      const uniqueCategories = [
        ...new Set(fetchedActivities.map((activity) => activity.category)),
      ];
      setCategories(uniqueCategories);

      setError("");
    } catch (err) {
      setError(
        err.response
          ? err.response.data.message
          : "Failed to load activities. Please try again."
      );
      setActivities([]);
    } finally {
      setLoading(false);
    }
  };
  //Function to fetch activities

  //this method is not needed anymore VVVVV

  // Fetch activities on component mount or when sortBy value changes
  // useEffect(() => {
  //   const fetchActivitiesSort = async (sortOption) => {
  //     setLoading(true);
  //     try {
  //       const response = await axios.get(`http://localhost:3002/activities-sort`, {
  //         params: { sortBy: sortOption }
  //       });
  //       setActivities(response.data);
  //     } catch (error) {
  //       console.error("Error fetching activities:", error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchActivitiesSort(sortBy);  // Fetch activities when sorting changes
  //   fetchActivities();
  // }, [sortBy]);

  useEffect(() => {
    const fetchActivitiesSort = (sortOption) => {
      setActivities((prevActivities) => {
        const sortedActivities = [...prevActivities];
        if (sortOption === "price") {
          sortedActivities.sort((a, b) => a.price - b.price); // Sort by price
        } else if (sortOption === "rating") {
          sortedActivities.sort((a, b) => b.rating - a.rating); // Sort by rating
        }
        return sortedActivities;
      });
    };

    fetchActivitiesSort(sortBy);
  }, [sortBy]);

  useEffect(() => {
    fetchActivities(); // Fetch activities once on component mount
  }, []);

  const handleFilter = async (event) => {
    event.preventDefault();
    const filterData = {
      category,
      startPrice,
      endPrice,
      startDate,
      endDate,
      rating,
    };
    console.log("Filter Data:", filterData);

    try {
      const response = await axios.get("http://localhost:3002/filterActivity", {
        params: { startPrice, endPrice, startDate, endDate, category, rating },
      });
      console.log(response.data);
      setActivities(response.data);
      setShowFilters(false);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Function to handle booking
  /*const handleBooking = async (activityName, activityPrice) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const username = user ? user.username : null;
  if (!username) {
      alert("You must be logged in to book an activity.");
      return;
  }

  try {
      const response = await axios.post("http://localhost:3002/activities/book-activity", {
          name: activityName,
          username,
      });
      alert(response.data.message);
      setActivities(prevActivities => 
          prevActivities.map(activity => 
              activity.name === activityName ? { ...activity, bookingOpen: false } : activity
          )
      );
  } catch (error) {
      console.error("Error booking activity:", error);
      alert("Failed to book activity. Please check your wallet balance and try again.");
  }
};*/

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
    borderRadius: "8px",
  };

  const arrowStyle = {
    color: "rgba(128, 128, 128, 0.6)", // Grey with 60% opacity
    transition: "color 0.3s", // Smooth color transition
  };

  if (loading) return <div style={containerStyle}>Loading activities...</div>;
  if (!loading && activities.length === 0)
    return (
      <div style={containerStyle}>No activities available at the moment.</div>
    );

  return (
    <>
      {/* <div
  key={backgroundImage}
  className="position-absolute top-0 start-0 w-100 h-100 transition-opacity"
  style={{
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: "blur(5px)",
    width: "100%",
    height: "100%",
    zIndex: "-1",
    transitionDuration: "1s", // Bootstrap doesn't have a built-in transition duration, so we add this directly in the style
    transitionTimingFunction: "ease-in-out",
  }}
/> */}
      <CustomNavbar />
      <div className="container-fluid">
        
   
        {/* Itineraries Section */}
        <div className="container my-5">
          <div className="row text-center">
          {activities
        .filter(activity => !activity.isFlagged) // Filter out flagged activities
        .map((activity, index) => (
              <div
                key={activity._id || index}
                className="col-lg-4 col-md-6 col-sm-12 mb-4 text-start d-flex"
              >
                <div className="card rounded-3 p-2 mt-lg-0 mt-4 flex-grow-1">
                  {/* Title */}
                  <div className="activity-img mb-2 d-flex align-items-end" style={{backgroundImage: `url(${activity.pictures[0]})`}}>
                    <div className="itinerary-title d-flex justify-content-between align-items-end w-100">
                      <div className="d-flex flex-column justify-content-start px-2 pb-2">
                        <h4
                          className="mb-1" /* Ensures consistent spacing below the title */
                          style={{
                            color: "white",
                            opacity: "0.9",
                            textAlign: "left", // Ensures alignment is consistent
                          }}
                        >
                          {activity.name}
                        </h4>
                        <a
                          className="text-white ps-0"
                          style={{ opacity: "0.7", fontSize: "14px" }}
                          onMouseEnter={(e) =>
                            (e.target.style.textDecoration = "underline")
                          }
                          onMouseLeave={(e) =>
                            (e.target.style.textDecoration = "none")
                          }
                          onClick={() => navigate(`/activity-guest/${activity._id}`)}
                        >
                          View Details
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            fill="currentColor"
                            className="bi bi-box-arrow-up-right ms-1 mb-1"
                            viewBox="0 0 16 16"
                          >
                            <path
                              fill-rule="evenodd"
                              d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5"
                            />
                            <path
                              fill-rule="evenodd"
                              d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0z"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between">
                    <div>
                      <p className="fw-bold">
                        {new Date(activity.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>

                      {/* <ul
                        style={{ padding: "0", margin: "0", listStyle: "none" }}
                      >
                        {itinerary.activity.map((act, index) => (
                          <li key={index}>
                            <span
                              className="rounded-pill text-center px-2 mb-1"
                              style={{
                                display: "inline-block",
                                backgroundColor: "#5ddec2",
                                color: "#ffffff",
                                width: "110px",
                              }}
                            >
                              {act.time}
                            </span>{" "}
                            {act.name}
                          </li>
                        ))}
                      </ul> */}
                    </div>
                    <div>
                      <div className="d-flex justify-content-end align-items-center mt-auto mb-2">
                        {/* Render stars based on the rating */}

                        {[...Array(5)].map((_, index) => (
                          <span
                            key={index}
                            className={`me-1 ${
                              index < activity.rating
                                ? "text-warning"
                                : "text-secondary"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between mt-3">
                    {/* <div
                      className="rounded-3 w-50 p-2"
                      style={{
                        background:
                          "linear-gradient(to bottom, #5ddec2, #a5e0d4, #c5e0da)",
                      }}
                    >
                      <span
                        className="fw-bold bg-white rounded-pill ms-2 px-2"
                        style={{ color: "#5ddec2" }}
                      >
                        Locations
                      </span>
                      <p className="mb-0 ms-2">
                        {itinerary.locationToBeVisited.join(", ")}
                      </p>
                    </div> */}
                    <div
                      className="d-flex flex-row ps-3"
                      style={{ width: "100%" }}
                    >
                      <div className="d-flex flex-column justify-content-start align-items-start w-50 ">
                        <div className="d-flex">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="35"
                            height="35"
                            fill="#5ddec2"
                            className="bi bi-geo-alt"
                            viewBox="0 0 16 16"
                          >
                            <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10" />
                            <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
                          </svg>
                          <span className="ms-2">{activity.location}</span>
                        </div>
                        <div className="d-flex align-items-center mt-2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
                            fill="#5ddec2"
                            class="bi bi-clock"
                            viewBox="0 0 16 16"
                          >
                            <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z" />
                            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0" />
                          </svg>
                          <span className="ms-2">{activity.time}</span>
                        </div>
                      </div>
                      <div className="w-100 ps-5 ">
                        <div
                          className="rounded-3 p-2 mb-2"
                          style={{
                            background:
                              "linear-gradient(to bottom, #5ddec2, #a5e0d4, #c5e0da)",
                          }}
                        >
                          <span
                            className="fw-bold bg-white rounded-pill ms-2 px-2"
                            style={{ color: "#5ddec2" }}
                          >
                            Tags
                          </span>
                          <p className="mb-0 ms-3">
                            {activity.tags.join(", ")}
                          </p>
                        </div>
                        {/* <div
                        className="rounded-3 p-2"
                        style={{
                          background:
                            "linear-gradient(to bottom, #5ddec2, #a5e0d4, #c5e0da)",
                        }}
                      >
                        <span
                          className="fw-bold bg-white rounded-pill ms-2 px-2"
                          style={{ color: "#5ddec2" }}
                        >
                          Discounts
                        </span>
                        <p className="mb-0">{activity.specialDiscounts}</p>
                      </div> */}
                      </div>
                    </div>
                  </div>

                  {/* Book Button */}
                  <div
                    style={{ bottom: "0" }}
                    className="d-flex justify-content-between text-center pt-1 mt-auto"
                  >
                    {/* Book Button */}
                    <div className="d-flex flex-column text-start w-50">
                      {/* <ShareLink type="itinerary" id={itinerary._id} /> */}
                    </div>
                    {/* Price */}
                    <div
                      className="d-flex  justify-content-end rounded p-2"
                      style={{ width: "50%" }}
                    >
                      <span className="text-black fs-3 fw-bold">
                        ${activity.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ActivityGuest;
