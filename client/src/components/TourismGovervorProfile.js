import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/HistoricalGuest.css";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import DeleteHistoricalPlace from './tourismGovernor/deleteHistoricalPlace';
import UpdateHistoricalPlace from './tourismGovernor/updateHistoricalPlace'; 
const CreatedHistoricalPlacesView = () => {
    const [historicalPlaces, setHistoricalPlaces] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [tags, setTags] = useState([]);
    const [filteredPlaces, setFilteredPlaces] = useState([]);
    const [selectedTags, setSelectedTags] = useState([]);
    const [showFilters, setShowFilters] = useState(false);
    const [editingPlaceId, setEditingPlaceId] = useState(null); // To track which place is being edited
    const [updatedPlaceData, setUpdatedPlaceData] = useState({
      location: "",
      historicalSignificance: "",
      established: "",
      entryFeeForeign: "",
      entryFeeNative: "",
      entryFeeStudent: "",
      openingHours: "",
      category: "",
      website: ""
    });
    const fetchTags = async () => {
      try {
        const response = await axios.get('http://localhost:3002/historical-places');
        const types = response.data.map((place) => place.tag?.type).filter(Boolean);
        const historicalPeriods = response.data.map((place) => place.tag?.historicalPeriod).filter(Boolean);
        const uniqueTags = Array.from(new Set([...types, ...historicalPeriods]));
        setTags(uniqueTags);
      } catch (err) {
        console.error('Error fetching tags:', err);
      }
    };
    // Handle delete success
  const handleDeleteSuccess = (deletedPlaceId) => {
    const updatedPlaces = historicalPlaces.filter((place) => place._id !== deletedPlaceId);
    setHistoricalPlaces(updatedPlaces);
    setFilteredPlaces(updatedPlaces);
  };

  // Handle delete action
  const handleDelete = async (placeId, placeName) => {
    try {
      await axios.delete(
        "http://localhost:3002/tourismGovernor/deleteHistoricalPlace",
        {
          data: { name: placeName }, // sending name in request body to match backend
        }
      );
      handleDeleteSuccess(placeId); // Call the callback after successful delete
    } catch (err) {
      console.error("Error deleting historical place", err);
    }
  };
  
    // Fetch historical places and filter by logged-in username
    const fetchTagsAndPlaces = async () => {
      try {
        const response = await axios.get("http://localhost:3002/historical-places");
  
        // Get the logged-in username (replace with your actual method)
        const loggedInUsername = localStorage.getItem("tourismGovernorName"); // Example of getting username from localStorage
  
        // Filter places based on the logged-in username
        const filteredData = response.data.filter(place => place.governorUsername === loggedInUsername); // Assuming 'userName' is the field
  
        // Extract tags
        const types = response.data.map((place) => place.tag?.type).filter(Boolean);
        const historicalPeriods = response.data.map((place) => place.tag?.historicalPeriod).filter(Boolean);
        const uniqueTags = Array.from(new Set([...types, ...historicalPeriods]));
  
        setTags(uniqueTags);
        setHistoricalPlaces(filteredData); // Only show places that match the logged-in username
        setFilteredPlaces(filteredData); // Initially display all data
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Error fetching historical places.");
        setLoading(false);
      }
    };
  
    useEffect(() => {
      fetchTagsAndPlaces();
    }, []);
  
 
    const handleCheckboxChange = (tag) => {
      const updatedSelectedTags = selectedTags.includes(tag)
        ? selectedTags.filter((t) => t !== tag)
        : [...selectedTags, tag];
  
      setSelectedTags(updatedSelectedTags);
  
      if (updatedSelectedTags.length > 0) {
        const filtered = historicalPlaces.filter((place) =>
          updatedSelectedTags.some(
            (tag) => place.tag?.type === tag || place.tag?.historicalPeriod === tag
          )
        );
        setFilteredPlaces(filtered);
      } else {
        setFilteredPlaces(historicalPlaces); // Show all if no filters selected
      }
    };
  
    useEffect(() => {
      fetchTags();
    }, []);
    const handleEditClick = (place) => {
      setEditingPlaceId(place._id);
      setUpdatedPlaceData({
        description: place.description,
        pictures: place.pictures.join(", "),
        location: place.location,
        openingHours: place.openingHours,
        entryFeeForeign: place.entryFeeForeign || 250,
        entryFeeNative: place.entryFeeNative || 200,
        entryFeeStudent: place.entryFeeStudent || 150,
      });
    };
  
    const handleSaveEdit = async () => {
      try {
        const updatedPlace = await axios.put("http://localhost:3002/tourismGovernor/updateHistoricalPlace", {
          id: editingPlaceId,
          updatedPlaceData,
        });
  
        const updatedPlaces = historicalPlaces.map((place) =>
          place._id === editingPlaceId ? updatedPlace.data : place
        );
  
        setHistoricalPlaces(updatedPlaces);
        setFilteredPlaces(updatedPlaces);
        setEditingPlaceId(null);
      } catch (err) {
        console.error("Error updating place:", err);
      }
    };
  
    if (loading) return <div>Loading...</div>;
    if (error) return <div style={{ color: "red" }}>{error}</div>;
  

  return (
    <div>
    {/* Navbar */}
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/tourismGovernor/changePassword">
                Change Password
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/create-historicalplace">
                Create New Historical Place
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <div className="container-fluid w-100">
      
    <div className="container pt-4">


<div className="d-flex justify-content-between">
  <div>
       
        </div>

        <div className="d-flex align-items-center">
  {/* Filter menu */}
  {showFilters && (
    <div className="filter-menu ms-3 justify-content-start position-relative">
      {tags.map((tag) => (
        <div className="d-flex me-3" key={tag}>
          <input
            type="checkbox"
            value={tag}
            checked={selectedTags.includes(tag)}
            onChange={() => handleCheckboxChange(tag)}
            className="form-check-input"
          />
          <label className="ms-2">{tag}</label>
        </div>
      ))}
    </div>
  )}

  
</div>

      </div>

      {filteredPlaces.length > 0 ? (
        filteredPlaces.map((place, index) => (
          <div className="row my-5" key={place._id}>
            {/* Alternate the order based on the index */}
            
            {index % 2 === 0 ? (
              <div className="card d-flex flex-row">
                
                {/* Text First, Image Second */}
                <div className="col-md-6 col-12 order-md-1 order-2 p-4">
                  <div className="ms-md-5 ps-lg-5 text-md-start text-center">
                    <h1 className="mb-4">{place.name}  <svg onClick={() => handleDelete(place._id, place.name)}  xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="red" class="bi bi-trash3" viewBox="0 0 16 16">
  <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
</svg></h1>
                   
                    <hr
                      className="d-md-block d-none"
                      style={{ width: "40%", color: "rgb(5, 5, 112)" }}
                    />
                    
                    <div className="d-flex">
                      <p className="fw-bold me-1">Location:</p>
                      <p>{place.location}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Significance:</p>
                      <p>{place.historicalSignificance}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Established:</p>
                      <p>
                        {place.established
                          ? new Date(place.established).toLocaleDateString()
                          : "N/A"}
                      </p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Entry Fees (Foreign):</p>
                      <p>${place.entryFeeForeign}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Entry Fees (Native):</p>
                      <p>${place.entryFeeNative}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Entry Fees (Student):</p>
                      <p>${place.entryFeeStudent}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Opening Hours:</p>
                      <p>{place.openingHours}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Category:</p>
                      <p>{place.category}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Website:</p>
                      <p>{place.website || "N/A"}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6 col-12 order-md-2 order-1 text-center align-content-center mb-md-0 mb-4">
                  {place.pictures?.length > 0 ? (
                    <img
                    className="img-square"
                      src={place.pictures[0]} // Display the first picture as the main image
                      alt={place.name}
                      style={{ maxWidth: "100%", borderRadius: "8px" }}
                    />
                  ) : (
                    <img
                      src="/placeholder-image.jpg" // Provide a fallback image
                      alt="No image available"
                      style={{ maxWidth: "100%", borderRadius: "8px" }}
                    />
                  )}
                </div>
                <hr/>
              </div>
            ) : (
              <div className="card d-flex flex-row p-4">
                {/* Image First, Text Second */}
                <div className="col-md-6 col-12 order-md-1 order-1 text-center align-content-center mb-md-0 mb-4">
                  {place.pictures?.length > 0 ? (
                    <img
                    className="img-square"
                      src={place.pictures[0]} // Display the first picture as the main image
                      alt={place.name}
                      style={{ maxWidth: "100%", borderRadius: "8px" }}
                    />
                  ) : (
                    <img
                      src="/placeholder-image.jpg" // Provide a fallback image
                      alt="No image available"
                      style={{ maxWidth: "100%", borderRadius: "8px" }}
                    />
                  )}
                </div>
                <div className="col-md-6 col-12 order-md-2 order-2">
                  <div className="ms-md-5 ps-lg-5 text-md-start text-center">
                  <h1 className="mb-4">{place.name}  <svg  onClick={() => handleDelete(place._id, place.name)} xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="red" class="bi bi-trash3" viewBox="0 0 16 16">
  <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
</svg></h1>
                    <hr
                      className="d-md-block d-none"
                      style={{ width: "40%", color: "rgb(5, 5, 112)" }}
                    />
                    <div className="d-flex">
                      <p className="fw-bold me-1">Location:</p>
                      <p>{place.location}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Significance:</p>
                      <p>{place.historicalSignificance}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Established:</p>
                      <p>
                        {place.established
                          ? new Date(place.established).toLocaleDateString()
                          : "N/A"}
                      </p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Entry Fees (Foreign):</p>
                      <p>${place.entryFeeForeign}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Entry Fees (Native):</p>
                      <p>${place.entryFeeNative}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Entry Fees (Student):</p>
                      <p>${place.entryFeeStudent}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Opening Hours:</p>
                      <p>{place.openingHours}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Category:</p>
                      <p>{place.category}</p>
                    </div>
                    <div className="d-flex">
                      <p className="fw-bold me-1">Website:</p>
                      <p>{place.website || "N/A"}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))
      ) : (
        <p>No historical places available.</p>
      )}
    </div>
    </div>
    </div>
  );
};

export default CreatedHistoricalPlacesView;
