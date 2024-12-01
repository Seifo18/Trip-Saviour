import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Tourist.css";
import TouristNavbar from "./TouristNavbar";

import SideBarTourist from "../Navigation/SideBarTourist";
import Level1badge from "../../images/Level1.jpeg";
import Level2badge from "../../images/Level2.jpeg";
import Level3badge from "../../images/Level3.jpeg";

function ViewProfile() {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  //   const location = useLocation();
  const [message, setMessage] = useState("");
  const [wallet, setWallet] = useState(0); // Assuming wallet state is available
  const [loyaltyPoints, setLoyaltyPoints] = useState(0); // Assuming loyalty points are fetched initially
  const [level, setLevel] = useState(1); // Tourist level
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [editMode, setEditMode] = React.useState(false);
  const [formData, setFormData] = useState({});

  const [tags, setTags] = useState([]); // Stores all tags from API
  const [filteredTags, setFilteredTags] = useState([]); // Stores filtered tags based on search
  const [selectedTags, setSelectedTags] = useState([]); // Stores selected tags
  const [searchQuery, setSearchQuery] = useState(""); // Search input value

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPreferences, setSelectedPreferences] = useState([]);

 
  
  useEffect(() => {
    const fetchPreferences = async () => {
      try {
        const response = await axios.get("http://localhost:3002/itinerary-preferences");
        if (response.status === 200) {
          setTags(response.data);
        } else {
          console.error("Failed to fetch preferences list");
        }
      } catch (error) {
        console.error("Error fetching preferences list:", error);
      }
    };

    fetchPreferences();
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSelect = async (preference) => {
    if (!selectedPreferences.includes(preference)) {
      try {
        // Add the selected preference to the database
        const response = await axios.post("http://localhost:3002/tourist/preferences", {
          username: localStorage.getItem("user"), // Assuming you store the logged-in user's username in localStorage
          preference,
          action: "add", // Specify the action
        });
  
        if (response.status === 200) {
          setSelectedPreferences([...selectedPreferences, preference]);
        } else {
          console.error("Failed to add preference to the database");
        }
      } catch (error) {
        console.error("Error adding preference:", error);
      }
    }
  };
  
  const handleRemove = async (preference) => {
    try {
      // Remove the selected preference from the database
      const response = await axios.post("http://localhost:3002/tourist/preferences", {
        username: localStorage.getItem("user"), // Assuming you store the logged-in user's username in localStorage
        preference,
        action: "remove", // Specify the action
      });
  
      if (response.status === 200) {
        setSelectedPreferences(
          selectedPreferences.filter((item) => item !== preference)
        );
      } else {
        console.error("Failed to remove preference from the database");
      }
    } catch (error) {
      console.error("Error removing preference:", error);
    }
  };

  const filteredPreferences = tags.filter((preference) =>
    preference.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  const levelBadge = () => {
    if (profileData?.level === 1) {
      return Level1badge;
    } else if (profileData?.level === 2) {
      return Level2badge;
    } else if (profileData?.level === 3) {
      return Level3badge;
    } else {
      return null;
      console.log("No level badge found");
    }
  };

  const handleEditMode = () => {
    setEditMode(true); // Enable edit mode
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    const { username } = user;
    try {
      const response = await fetch(
        `http://localhost:3002/tourists/${username}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData), // Send the updated formData
        }
      );

      if (!response.ok) {
        const errorResponse = await response.json();
        throw new Error(
          errorResponse.message || "Failed to update profile data."
        );
      }

      const result = await response.json();
      console.log(result);
      alert(result.message);
      setEditMode(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  useEffect(() => {
    levelBadge();
    fetchData();
  }, []);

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

      setMessage(response.data.message);
      setIsSuccess(true);
      setWallet(response.data.newWalletBalance);
      setLoyaltyPoints(response.data.remainingPoints);
      setLevel(response.data.newlevel); // Set new level

      fetchData();
    } catch (error) {
      console.error("Error redeeming points:", error);
      setMessage("Failed to redeem points. Please try again.");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!profileData) {
    return <div>No profile data available</div>;
  }

  return (
    <div>
      <TouristNavbar />
      <div className="container mw-100">
        <div className="row justify-content-center">
          <div className="col-md-3 ps-5 mt-5 text-start">
            {levelBadge() && (
              <img
                style={{ maxWidth: "80%" }}
                src={levelBadge()}
                alt={`Level Badge`}
              />
            )}
            <h2>{profileData.username}</h2>
            <p className="" style={{ color: "#666" }}>
              {profileData.email}
            </p>
            {editMode ? (
              <button className="btn btn-edit w-75" onClick={handleUpdate}>
                Submit changes
              </button>
            ) : (
              <button className="btn btn-edit w-75" onClick={handleEditMode}>
                Edit profile
              </button>
            )}
          </div>
          <div className="col-md-3 mt-5">
            <p className="fw-bold">Contact</p>
            <div className="d-flex">
              <svg
                style={{ marginTop: "4px", color: "#5ddec2" }}
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-phone"
                viewBox="0 0 16 16"
              >
                <path d="M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z" />
                <path d="M8 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
              </svg>
              {editMode ? (
                <input
                  type="text"
                  name="mobileNumber"
                  value={formData.mobileNumber || ""}
                  className="form-control"
                  onChange={handleChange}
                />
              ) : (
                <p className="ms-2"> {profileData.mobileNumber}</p>
              )}
            </div>
            <div className="d-flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginTop: "4px", color: "#5ddec2" }}
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-envelope-at"
                viewBox="0 0 16 16"
              >
                <path d="M2 2a2 2 0 0 0-2 2v8.01A2 2 0 0 0 2 14h5.5a.5.5 0 0 0 0-1H2a1 1 0 0 1-.966-.741l5.64-3.471L8 9.583l7-4.2V8.5a.5.5 0 0 0 1 0V4a2 2 0 0 0-2-2zm3.708 6.208L1 11.105V5.383zM1 4.217V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v.217l-7 4.2z" />
                <path d="M14.247 14.269c1.01 0 1.587-.857 1.587-2.025v-.21C15.834 10.43 14.64 9 12.52 9h-.035C10.42 9 9 10.36 9 12.432v.214C9 14.82 10.438 16 12.358 16h.044c.594 0 1.018-.074 1.237-.175v-.73c-.245.11-.673.18-1.18.18h-.044c-1.334 0-2.571-.788-2.571-2.655v-.157c0-1.657 1.058-2.724 2.64-2.724h.04c1.535 0 2.484 1.05 2.484 2.326v.118c0 .975-.324 1.39-.639 1.39-.232 0-.41-.148-.41-.42v-2.19h-.906v.569h-.03c-.084-.298-.368-.63-.954-.63-.778 0-1.259.555-1.259 1.4v.528c0 .892.49 1.434 1.26 1.434.471 0 .896-.227 1.014-.643h.043c.118.42.617.648 1.12.648m-2.453-1.588v-.227c0-.546.227-.791.573-.791.297 0 .572.192.572.708v.367c0 .573-.253.744-.564.744-.354 0-.581-.215-.581-.8Z" />
              </svg>
              {editMode ? (
                <input
                  type="text"
                  name="email"
                  value={formData.email || ""}
                  className="form-control"
                  onChange={handleChange}
                />
              ) : (
                <p className="ms-2"> {profileData.email}</p>
              )}
            </div>
          </div>
          <div className="col-md-3 mt-5">
            <p className="fw-bold">Personal info</p>
            <div className="d-flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginTop: "4px", color: "#5ddec2" }}
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-flag"
                viewBox="0 0 16 16"
              >
                <path d="M14.778.085A.5.5 0 0 1 15 .5V8a.5.5 0 0 1-.314.464L14.5 8l.186.464-.003.001-.006.003-.023.009a12 12 0 0 1-.397.15c-.264.095-.631.223-1.047.35-.816.252-1.879.523-2.71.523-.847 0-1.548-.28-2.158-.525l-.028-.01C7.68 8.71 7.14 8.5 6.5 8.5c-.7 0-1.638.23-2.437.477A20 20 0 0 0 3 9.342V15.5a.5.5 0 0 1-1 0V.5a.5.5 0 0 1 1 0v.282c.226-.079.496-.17.79-.26C4.606.272 5.67 0 6.5 0c.84 0 1.524.277 2.121.519l.043.018C9.286.788 9.828 1 10.5 1c.7 0 1.638-.23 2.437-.477a20 20 0 0 0 1.349-.476l.019-.007.004-.002h.001M14 1.221c-.22.078-.48.167-.766.255-.81.252-1.872.523-2.734.523-.886 0-1.592-.286-2.203-.534l-.008-.003C7.662 1.21 7.139 1 6.5 1c-.669 0-1.606.229-2.415.478A21 21 0 0 0 3 1.845v6.433c.22-.078.48-.167.766-.255C4.576 7.77 5.638 7.5 6.5 7.5c.847 0 1.548.28 2.158.525l.028.01C9.32 8.29 9.86 8.5 10.5 8.5c.668 0 1.606-.229 2.415-.478A21 21 0 0 0 14 7.655V1.222z" />
              </svg>
              {editMode ? (
                <input
                  type="text"
                  name="nationality"
                  value={formData.nationality || ""}
                  className="form-control"
                  onChange={handleChange}
                />
              ) : (
                <p className="ms-2"> {profileData.nationality}</p>
              )}
            </div>
            <div className="d-flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginTop: "4px", color: "#5ddec2" }}
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-calendar-event"
                viewBox="0 0 16 16"
              >
                <path d="M11 6.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5z" />
                <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z" />
              </svg>
              {editMode ? (
                <input
                  type="date"
                  name="date_of_birth"
                  value={formData.date_of_birth || ""}
                  className="form-control"
                  onChange={handleChange}
                />
              ) : (
                <p className="ms-2">
                  {" "}
                  {new Date(profileData.date_of_birth).toLocaleDateString(
                    "en-GB"
                  )}
                </p>
              )}
            </div>
            <div className="d-flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginTop: "4px", color: "#5ddec2" }}
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-suitcase-lg"
                viewBox="0 0 16 16"
              >
                <path d="M5 2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2h3.5A1.5 1.5 0 0 1 16 3.5v9a1.5 1.5 0 0 1-1.5 1.5H14a.5.5 0 0 1-1 0H3a.5.5 0 0 1-1 0h-.5A1.5 1.5 0 0 1 0 12.5v-9A1.5 1.5 0 0 1 1.5 2zm1 0h4a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1M1.5 3a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5H3V3zM15 12.5v-9a.5.5 0 0 0-.5-.5H13v10h1.5a.5.5 0 0 0 .5-.5m-3 .5V3H4v10z" />
              </svg>
              {editMode ? (
                <input
                  type="text"
                  name="work_status"
                  value={formData.work_status || ""}
                  className="form-control"
                  onChange={handleChange}
                />
              ) : (
                <p className="ms-2"> {profileData.work_status}</p>
              )}
            </div>
          </div>
          <div className="col-md-3 mt-5">
            <p className="fw-bold">Wallet</p>
            <div className="d-flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginTop: "4px", color: "#5ddec2" }}
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-wallet"
                viewBox="0 0 16 16"
              >
                <path d="M0 3a2 2 0 0 1 2-2h13.5a.5.5 0 0 1 0 1H15v2a1 1 0 0 1 1 1v8.5a1.5 1.5 0 0 1-1.5 1.5h-12A2.5 2.5 0 0 1 0 12.5zm1 1.732V12.5A1.5 1.5 0 0 0 2.5 14h12a.5.5 0 0 0 .5-.5V5H2a2 2 0 0 1-1-.268M1 3a1 1 0 0 0 1 1h12V2H2a1 1 0 0 0-1 1" />
              </svg>
              <p className="ms-2"> {profileData.wallet}</p>
            </div>

            <div className="d-flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginTop: "4px", color: "#5ddec2" }}
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-coin"
                viewBox="0 0 16 16"
              >
                <path d="M5.5 9.511c.076.954.83 1.697 2.182 1.785V12h.6v-.709c1.4-.098 2.218-.846 2.218-1.932 0-.987-.626-1.496-1.745-1.76l-.473-.112V5.57c.6.068.982.396 1.074.85h1.052c-.076-.919-.864-1.638-2.126-1.716V4h-.6v.719c-1.195.117-2.01.836-2.01 1.853 0 .9.606 1.472 1.613 1.707l.397.098v2.034c-.615-.093-1.022-.43-1.114-.9zm2.177-2.166c-.59-.137-.91-.416-.91-.836 0-.47.345-.822.915-.925v1.76h-.005zm.692 1.193c.717.166 1.048.435 1.048.91 0 .542-.412.914-1.135.982V8.518z" />
                <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                <path d="M8 13.5a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11m0 .5A6 6 0 1 0 8 2a6 6 0 0 0 0 12" />
              </svg>
              <p className="ms-2"> {profileData.loyaltyPoints} Points</p>
            </div>
            <div className="d-flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginTop: "4px", color: "#5ddec2" }}
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-dice-2"
                viewBox="0 0 16 16"
              >
                <path d="M13 1a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zM3 0a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V3a3 3 0 0 0-3-3z" />
                <path d="M5.5 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m8 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
              </svg>
              <p className="ms-2">Level {profileData.level}</p>
            </div>
            <button className="btn btn-edit w-50" onClick={handleRedeemPoints}>
              Redeem Points
            </button>
            {message && (
              <p
                className="mt-2"
                style={{ color: isSuccess ? "green" : "black" }}
              >
                {message}
              </p>
            )}
          </div>
        </div>
        <div className="col-12 mt-5 w-100">
          <div className="select-preferences-container w-50 ps-5" style={{marginTop: "-250px", marginRight: "250px"}}>
            <p className="fs-3">Select My Preferences</p>
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search preferences..."
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
            <div className="selected-preferences">
              {selectedPreferences.map((preference) => (
                <div key={preference} className="selected-item px-2">
                  {preference}
                  <div class="close-pref" onClick={() => handleRemove(preference)}>
         	<div class="line one"></div>
         	<div class="line two"></div>
        </div>
                </div>
              ))}
            </div>
            <div className="preferences-list mt-2">
              {filteredPreferences.map((preference) => (
                <div
                  key={preference}
                  className="preference-item"
                  onClick={() => handleSelect(preference)}
                >
                  {preference}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewProfile;
