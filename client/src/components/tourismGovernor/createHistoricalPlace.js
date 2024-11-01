import React, { useState } from "react";
import axios from "axios";

const CreateHistoricalPlace = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    location: "",
    entryFeeForeign: 250,
    entryFeeNative: 200,
    entryFeeStudent: 150,
    openingHours: "",
    category: "",
    pictures: [],
    governorUsername: "", // New field for username
  });
  const [message, setMessage] = useState("");
  const [pictureUrl, setPictureUrl] = useState(""); // State for picture URL input

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle file input change for pictures array
  const handlePicturesChange = (e) => {
    const files = Array.from(e.target.files);
    const fileNames = files.map((file) => file.name); // You can change this if you want to handle file uploads
    setFormData({
      ...formData,
      pictures: [...formData.pictures, ...fileNames],
    });
  };

  // Handle picture URL addition with comma separation
  const handleAddPictureUrl = () => {
    if (pictureUrl) {
      const urlArray = pictureUrl.split(",").map((url) => url.trim()); // Split by commas and remove extra spaces
      setFormData({
        ...formData,
        pictures: [...formData.pictures, ...urlArray], // Add the URLs to the pictures array
      });
      setPictureUrl(""); // Clear input field after adding
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3002/tourismGovernor/createHistoricalPlace",
        formData
      );
      if (response.status === 200) {
        setMessage("Historical place created successfully!");
        setFormData({
          name: "",
          description: "",
          location: "",
          entryFeeForeign: 250,
          entryFeeNative: 200,
          entryFeeStudent: 150,
          openingHours: "",
          category: "",
          pictures: [],
          governorUsername: "", // Clear username as well
        });
      } else {
        setMessage("Failed to create historical place.");
      }
    } catch (error) {
      setMessage("Error occurred while creating historical place.");
      console.error("There was an error!", error);
    }
  };

  return (
    <div>
      <h1>Create Historical Place</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter place name"
          required
        />
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter place description"
        />
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Enter location"
          required
        />
        <input
          type="number"
          name="entryFeeForeign"
          value={formData.entryFeeForeign}
          onChange={handleChange}
          placeholder="Entry fee for foreigners"
        />
        <input
          type="number"
          name="entryFeeNative"
          value={formData.entryFeeNative}
          onChange={handleChange}
          placeholder="Entry fee for natives"
        />
        <input
          type="number"
          name="entryFeeStudent"
          value={formData.entryFeeStudent}
          onChange={handleChange}
          placeholder="Entry fee for students"
        />
        <input
          type="text"
          name="openingHours"
          value={formData.openingHours}
          onChange={handleChange}
          placeholder="Opening hours"
        />
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select category</option>
          <option value="Museum">Museum</option>
          <option value="Monument">Monument</option>
          <option value="Religious Site">Religious Site</option>
          <option value="Palace">Palace</option>
          <option value="Castle">Castle</option>
        </select>

        {/* Add username input */}
        <input
          type="text"
          name="governorUsername"
          value={formData.governorUsername}
          onChange={handleChange}
          placeholder="Enter your username"
          required
        />

        {/* Add picture URL input */}
        <div>
          <label>Add Picture URLs (comma-separated): </label>
          <input
            type="text"
            value={pictureUrl}
            onChange={(e) => setPictureUrl(e.target.value)}
            placeholder="Enter picture URLs"
          />
          <button type="button" onClick={handleAddPictureUrl}>
            Add URLs
          </button>
        </div>

        <button type="submit">Create</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
};

export default CreateHistoricalPlace;