// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// function EditActivity() {
//   const [activityId, setActivityId] = useState('');
//   const [activityDetails, setActivityDetails] = useState(null);
//   const [categories, setCategories] = useState([]);
//   const [tags, setTags] = useState([]);
//   const [error, setError] = useState('');
//   const [successMessage, setSuccessMessage] = useState('');
//   const navigate = useNavigate();

//   useEffect(() => {
//     // Fetch categories and tags when the component mounts
//     const fetchOptions = async () => {
//       try {
//         const [categoriesResponse, tagsResponse] = await Promise.all([
//           axios.get('http://localhost:3002/categories'),
//           axios.get('http://localhost:3002/preferences')
//         ]);
//         setCategories(categoriesResponse.data);
//         setTags(tagsResponse.data);
//       } catch (error) {
//         console.error('Error fetching categories or tags:', error);
//       }
//     };

//     fetchOptions();
//   }, []);

//   const handleFetchActivity = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.get(`http://localhost:3002/activities/${activityId}`);
//       setActivityDetails({
//         ...response.data,
//         tags: response.data.tags.join(', ') // Convert array to string for display
//       });
//       setError(''); // Clear any previous errors
//     } catch (err) {
//       setError('Activity not found. Please check the ID and try again.');
//       setActivityDetails(null); // Clear activity details
//     }
//   };

//   const handleChange = (e) => {
//     setActivityDetails({ ...activityDetails, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const updatedActivity = {
//         ...activityDetails,
//         tags: activityDetails.tags.split(',').map(tag => tag.trim()) // Convert back to an array
//       };
//       await axios.put(`http://localhost:3002/activities/${activityId}`, updatedActivity);
//       setSuccessMessage('Activity updated successfully!');
//       setTimeout(() => {
//         navigate('/dashboard'); // Redirect to dashboard after a short delay
//       }, 2000);
//     } catch (error) {
//       console.error('Error updating activity:', error);
//       setError('Error updating activity. Please try again.');
//     }
//   };

//   return (
//     <div>
//       <h2>Edit Activity</h2>
//       <form onSubmit={handleFetchActivity}>
//         <div>
//           <label>Enter Activity Object ID:</label>
//           <input
//             type="text"
//             value={activityId}
//             onChange={(e) => setActivityId(e.target.value)}
//             required
//           />
//         </div>
//         <button type="submit">Fetch Activity</button>
//       </form>

//       {error && <p style={{ color: 'red' }}>{error}</p>}
//       {activityDetails && (
//         <form onSubmit={handleSubmit}>
//           <h3>Editing: {activityDetails.name}</h3>
//           <div>
//             <label>Activity Name:</label>
//             <input
//               type="text"
//               name="name"
//               value={activityDetails.name}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div>
//             <label>Date:</label>
//             <input
//               type="date"
//               name="date"
//               value={activityDetails.date.substring(0, 10)} // Format date for input
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div>
//             <label>Time:</label>
//             <input
//               type="time"
//               name="time"
//               value={activityDetails.time}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div>
//             <label>Price:</label>
//             <input
//               type="text"
//               name="price"
//               value={activityDetails.price}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div>
//             <label>Category:</label>
//             <select
//               name="category"
//               value={activityDetails.category}
//               onChange={handleChange}
//               required
//             >
//               <option value="">Select Category</option>
//               {categories.map((cat) => (
//                 <option key={cat._id} value={cat.Name}>{cat.Name}</option>
//               ))}
//             </select>
//           </div>
//           <div>
//             <label>Tags (comma-separated):</label>
//             <select
//               name="tags"
//               value={activityDetails.tags}
//               onChange={handleChange}
//               required
//             >
//               {tags.map((tag) => (
//                 <option key={tag._id} value={tag.name}>{tag.name}</option>
//               ))}
//             </select>
//           </div>
//           <div>
//             <label>Special Discounts:</label>
//             <input
//               type="text"
//               name="specialDiscounts"
//               value={activityDetails.specialDiscounts}
//               onChange={handleChange}
//             />
//           </div>
//           <div>
//             <label>Rating:</label>
//             <input
//               type="number"
//               name="rating"
//               value={activityDetails.rating}
//               onChange={handleChange}
//             />
//           </div>
//           <button type="submit">Update Activity</button>
//         </form>
//       )}
//       {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
//     </div>
//   );
// }

// export default EditActivity;

// import React, { useState, useEffect, useCallback } from "react";
// import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";
// import axios from "axios";
// import { useNavigate, useParams } from "react-router-dom";

// const libraries = ["places"];
// const mapContainerStyle = {
//   width: "100%",
//   height: "400px",
// };
// const center = {
//   lat: 37.7749, // Default latitude (San Francisco example)
//   lng: -122.4194, // Default longitude
// };
// const options = {
//   disableDefaultUI: true,
//   zoomControl: true,
// };

// export default function EditActivity() {
//   const { id } = useParams(); // Get the activity ID from the URL
//   const { isLoaded, loadError } = useLoadScript({
//     googleMapsApiKey: "YOUR_GOOGLE_MAPS_API_KEY", // Replace with your Google Maps API key
//     libraries,
//   });

//   const [marker, setMarker] = useState(null);
//   const [activityDetails, setActivityDetails] = useState({
//     name: "",
//     date: "",
//     time: "",
//     price: "",
//     category: "",
//     tags: [], // Initialize tags as an empty array
//     specialDiscounts: "",
//     bookingOpen: true,
//     rating: "",
//   });
//   const [categories, setCategories] = useState([]);
//   const [tagsList, setTagsList] = useState([]); // Fetch and store the list of available tags
//   const [successMessage, setSuccessMessage] = useState("");
//   const [errorMessage, setErrorMessage] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const response = await axios.get("http://localhost:3002/categories");
//         setCategories(response.data);
//       } catch (error) {
//         console.error("Error fetching categories:", error);
//         setErrorMessage("Error fetching categories. Please try again later.");
//       }
//     };

//     const fetchTags = async () => {
//       try {
//         const response = await axios.get("http://localhost:3002/preferences"); // Assuming 'preferences' endpoint returns tags
//         setTagsList(response.data);
//       } catch (error) {
//         console.error("Error fetching tags:", error);
//         setErrorMessage("Error fetching tags. Please try again later.");
//       }
//     };

//     const fetchActivityDetails = async () => {
//       try {
//         const response = await axios.get(
//           `http://localhost:3002/activities/${id}`
//         );
//         const activity = response.data;
//         setActivityDetails({
//           name: activity.name,
//           date: activity.date,
//           time: activity.time,
//           price: activity.price,
//           category: activity.category,
//           tags: activity.tags || [],
//           specialDiscounts: activity.specialDiscounts,
//           bookingOpen: activity.bookingOpen,
//           rating: activity.rating,
//         });
//         const [lat, lng] = activity.location.split(",").map(Number);
//         setMarker({ lat, lng });
//       } catch (error) {
//         console.error("Error fetching activity details:", error);
//         setErrorMessage(
//           "Error fetching activity details. Please try again later."
//         );
//       }
//     };

//     fetchCategories();
//     fetchTags();
//     fetchActivityDetails();
//   }, [id]);

//   const onMapClick = useCallback((event) => {
//     setMarker({
//       lat: event.latLng.lat(),
//       lng: event.latLng.lng(),
//     });
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     // Handle name, date, time, price, specialDiscounts, rating
//     if (
//       name === "name" ||
//       name === "date" ||
//       name === "time" ||
//       name === "price" ||
//       name === "specialDiscounts" ||
//       name === "rating"
//     ) {
//       setActivityDetails({ ...activityDetails, [name]: value });
//     }

//     // Handle category selection
//     if (name === "category") {
//       setActivityDetails({ ...activityDetails, category: value });
//     }

//     // Handle tags selection (checkboxes)
//     if (name.startsWith("tag_")) {
//       const tagValue = value;
//       const isChecked = checked;
//       let updatedTags = [...activityDetails.tags];

//       if (isChecked) {
//         // Add tag if it's not already in the array
//         if (!updatedTags.includes(tagValue)) {
//           updatedTags.push(tagValue);
//         }
//       } else {
//         // Remove tag if unchecked
//         updatedTags = updatedTags.filter((tag) => tag !== tagValue);
//       }

//       setActivityDetails({ ...activityDetails, tags: updatedTags });
//     }

//     // Handle bookingOpen (checkbox)
//     if (name === "bookingOpen") {
//       setActivityDetails({ ...activityDetails, bookingOpen: checked });
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Reset messages
//     setSuccessMessage("");
//     setErrorMessage("");

//     // Form validation
//     if (!marker) {
//       setErrorMessage("Please select a location on the map.");
//       return;
//     }

//     const {
//       name,
//       date,
//       time,
//       price,
//       category,
//       tags,
//       specialDiscounts,
//       bookingOpen,
//       rating,
//     } = activityDetails;

//     if (!name || !date || !time || !price || !category) {
//       setErrorMessage("Please fill in all required fields.");
//       return;
//     }

//     try {
//       const response = await axios.put(
//         `http://localhost:3002/activities/${id}`,
//         {
//           name,
//           date,
//           time,
//           price,
//           category,
//           tags,
//           specialDiscounts,
//           bookingOpen,
//           rating,
//           location: `${marker.lat}, ${marker.lng}`,
//         }
//       );

//       if (response.status === 200) {
//         setSuccessMessage(
//           `Activity updated successfully! Activity ID: ${response.data.activity._id}.`
//         );
//         // Reset form
//         setActivityDetails({
//           name: "",
//           date: "",
//           time: "",
//           price: "",
//           category: "",
//           tags: [],
//           specialDiscounts: "",
//           bookingOpen: true,
//           rating: "",
//         });
//         setMarker(null);
//       }
//     } catch (error) {
//       console.error("Error updating activity:", error);
//       setErrorMessage(
//         error.response?.data?.message ||
//           "Error updating activity. Please try again later."
//       );
//     }
//   };

//   if (loadError)
//     return (
//       <div style={styles.error}>Error loading maps. Please try again.</div>
//     );
//   if (!isLoaded) return <div>Loading Maps...</div>;

//   return (
//     <div style={styles.container}>
//       <h1>Edit Activity</h1>
//       {successMessage && (
//         <p style={{ ...styles.message, ...styles.success }}>{successMessage}</p>
//       )}
//       {errorMessage && (
//         <p style={{ ...styles.message, ...styles.error }}>{errorMessage}</p>
//       )}
//       <GoogleMap
//         mapContainerStyle={mapContainerStyle}
//         zoom={8}
//         center={center}
//         options={options}
//         onClick={onMapClick}
//       >
//         {marker && <Marker position={{ lat: marker.lat, lng: marker.lng }} />}
//       </GoogleMap>
//       <form onSubmit={handleSubmit} style={styles.form}>
//         {/* Activity Name */}
//         <div style={styles.formGroup}>
//           <label htmlFor="name" style={styles.label}>
//             Activity Name<span style={styles.required}>*</span>:
//           </label>
//           <input
//             type="text"
//             id="name"
//             name="name"
//             value={activityDetails.name}
//             onChange={handleInputChange}
//             placeholder="Enter activity name"
//             style={styles.input}
//             required
//           />
//         </div>

//         {/* Date */}
//         <div style={styles.formGroup}>
//           <label htmlFor="date" style={styles.label}>
//             Date<span style={styles.required}>*</span>:
//           </label>
//           <input
//             type="date"
//             id="date"
//             name="date"
//             value={activityDetails.date}
//             onChange={handleInputChange}
//             style={styles.input}
//             required
//           />
//         </div>

//         {/* Time */}
//         <div style={styles.formGroup}>
//           <label htmlFor="time" style={styles.label}>
//             Time<span style={styles.required}>*</span>:
//           </label>
//           <input
//             type="time"
//             id="time"
//             name="time"
//             value={activityDetails.time}
//             onChange={handleInputChange}
//             style={styles.input}
//             required
//           />
//         </div>

//         {/* Price */}
//         <div style={styles.formGroup}>
//           <label htmlFor="price" style={styles.label}>
//             Price<span style={styles.required}>*</span>:
//           </label>
//           <input
//             type="number"
//             id="price"
//             name="price"
//             value={activityDetails.price}
//             onChange={handleInputChange}
//             placeholder="Enter price"
//             style={styles.input}
//             required
//           />
//         </div>

//         {/* Category */}
//         <div style={styles.formGroup}>
//           <label htmlFor="category" style={styles.label}>
//             Category<span style={styles.required}>*</span>:
//           </label>
//           <select
//             id="category"
//             name="category"
//             value={activityDetails.category}
//             onChange={handleInputChange}
//             style={styles.input}
//             required
//           >
//             <option value="" disabled>
//               Select a category
//             </option>
//             {categories.map((category) => (
//               <option key={category._id} value={category.name}>
//                 {category.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Tags */}
//         <div style={styles.formGroup}>
//           <label style={styles.label}>Tags:</label>
//           {tagsList.map((tag) => (
//             <div key={tag} style={styles.checkboxContainer}>
//               <input
//                 type="checkbox"
//                 id={`tag_${tag}`}
//                 name={`tag_${tag}`}
//                 value={tag}
//                 checked={activityDetails.tags.includes(tag)}
//                 onChange={handleInputChange}
//               />
//               <label htmlFor={`tag_${tag}`}>{tag}</label>
//             </div>
//           ))}
//         </div>

//         {/* Special Discounts */}
//         <div style={styles.formGroup}>
//           <label htmlFor="specialDiscounts" style={styles.label}>
//             Special Discounts:
//           </label>
//           <input
//             type="text"
//             id="specialDiscounts"
//             name="specialDiscounts"
//             value={activityDetails.specialDiscounts}
//             onChange={handleInputChange}
//             placeholder="Enter special discounts"
//             style={styles.input}
//           />
//         </div>

//         {/* Booking Open */}
//         <div style={styles.formGroup}>
//           <label htmlFor="bookingOpen" style={styles.label}>
//             Booking Open:
//           </label>
//           <input
//             type="checkbox"
//             id="bookingOpen"
//             name="bookingOpen"
//             checked={activityDetails.bookingOpen}
//             onChange={handleInputChange}
//           />
//         </div>

//         {/* Rating */}
//         <div style={styles.formGroup}>
//           <label htmlFor="rating" style={styles.label}>
//             Rating:
//           </label>
//           <input
//             type="number"
//             id="rating"
//             name="rating"
//             value={activityDetails.rating}
//             onChange={handleInputChange}
//             placeholder="Enter rating (1-5)"
//             style={styles.input}
//             min="1"
//             max="5"
//           />
//         </div>

//         <button type="submit" style={styles.submitButton}>
//           Update Activity
//         </button>
//       </form>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     maxWidth: "600px",
//     margin: "0 auto",
//     padding: "20px",
//     backgroundColor: "#f9f9f9",
//     borderRadius: "8px",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
//   },
//   form: {
//     display: "flex",
//     flexDirection: "column",
//   },
//   formGroup: {
//     marginBottom: "15px",
//   },
//   label: {
//     marginBottom: "5px",
//     fontWeight: "bold",
//   },
//   required: {
//     color: "red",
//     marginLeft: "5px",
//   },
//   input: {
//     padding: "10px",
//     borderRadius: "4px",
//     border: "1px solid #ccc",
//   },
//   submitButton: {
//     padding: "10px",
//     backgroundColor: "#28a745",
//     color: "#fff",
//     border: "none",
//     borderRadius: "4px",
//     cursor: "pointer",
//   },
//   checkboxContainer: {
//     display: "flex",
//     alignItems: "center",
//   },
//   message: {
//     padding: "10px",
//     borderRadius: "4px",
//     marginBottom: "10px",
//   },
//   success: {
//     backgroundColor: "#d4edda",
//     color: "#155724",
//   },
//   error: {
//     backgroundColor: "#f8d7da",
//     color: "#721c24",
//   },
// };
import React, { useState, useEffect, useCallback } from "react";
import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const libraries = ["places"];
const mapContainerStyle = {
  width: "100%",
  height: "400px",
};
const center = {
  lat: 37.7749, // Default latitude (San Francisco example)
  lng: -122.4194, // Default longitude
};
const options = {
  disableDefaultUI: true,
  zoomControl: true,
};

export default function EditActivity() {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "AIzaSyAZ_foEGeTZijojjEF1999g6l9GPufNjSM", // Replace with your Google Maps API key
    libraries,
  });

  const [marker, setMarker] = useState(null);
  const [activityDetails, setActivityDetails] = useState({
    name: "",
    date: "",
    time: "",
    price: "",
    category: "",
    tags: [],
    specialDiscounts: "",
    bookingOpen: true,
    rating: "",
  });
  const [categories, setCategories] = useState([]);
  const [tagsList, setTagsList] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [activityNameInput, setActivityNameInput] = useState(""); // For activity search
  const [isFormVisible, setIsFormVisible] = useState(false); // To toggle form visibility
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get("http://localhost:3002/categories");
        setCategories(response.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setErrorMessage("Error fetching categories. Please try again later.");
      }
    };

    const fetchTags = async () => {
      try {
        const response = await axios.get("http://localhost:3002/preferences"); // Assuming 'preferences' endpoint returns tags
        setTagsList(response.data);
      } catch (error) {
        console.error("Error fetching tags:", error);
        setErrorMessage("Error fetching tags. Please try again later.");
      }
    };

    fetchCategories();
    fetchTags();
  }, []);

  const onMapClick = useCallback((event) => {
    setMarker({
      lat: event.latLng.lat(),
      lng: event.latLng.lng(),
    });
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (
      name === "name" ||
      name === "date" ||
      name === "time" ||
      name === "price" ||
      name === "specialDiscounts" ||
      name === "rating"
    ) {
      setActivityDetails({ ...activityDetails, [name]: value });
    }

    if (name === "category") {
      setActivityDetails({ ...activityDetails, category: value });
    }

    if (name.startsWith("tag_")) {
      const tagValue = value;
      const isChecked = checked;
      let updatedTags = [...activityDetails.tags];

      if (isChecked) {
        if (!updatedTags.includes(tagValue)) {
          updatedTags.push(tagValue);
        }
      } else {
        updatedTags = updatedTags.filter((tag) => tag !== tagValue);
      }

      setActivityDetails({ ...activityDetails, tags: updatedTags });
    }

    if (name === "bookingOpen") {
      setActivityDetails({ ...activityDetails, bookingOpen: checked });
    }
  };

  const handleSearch = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3002/wael/activities/${activityNameInput}`
      );
      const activity = response.data;
      setActivityDetails({
        name: activity.name,
        date: activity.date,
        time: activity.time,
        price: activity.price,
        category: activity.category,
        tags: activity.tags,
        specialDiscounts: activity.specialDiscounts,
        bookingOpen: activity.bookingOpen,
        rating: activity.rating,
      });
      // setMarker({
      //   lat: activity.location.split(", ")[0],
      //   lng: activity.location.split(", ")[1],
      // });
      setIsFormVisible(true); // Show form once the activity is found
      setSuccessMessage(""); // Clear previous messages
    } catch (error) {
      console.error("Error fetching activity:", error);
      setErrorMessage(
        error.response?.data?.message || "Activity not found. Please try again."
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccessMessage("");
    setErrorMessage("");

    if (!marker) {
      setErrorMessage("Please select a location on the map.");
      return;
    }

    const {
      name,
      date,
      time,
      price,
      category,
      tags,
      specialDiscounts,
      bookingOpen,
      rating,
    } = activityDetails;

    if (!name || !date || !time || !price || !category) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:3002/wael/activities/${activityNameInput}`,
        {
          name,
          date,
          time,
          price,
          category,
          tags,
          specialDiscounts,
          bookingOpen,
          rating,
          location: `${marker.lat}, ${marker.lng}`,
        }
      );

      if (response.status === 200) {
        setSuccessMessage("Activity updated successfully!");
        setIsFormVisible(false);
      }
    } catch (error) {
      console.error("Error updating activity:", error);
      setErrorMessage(
        error.response?.data?.message ||
          "Error updating activity. Please try again later."
      );
    }
  };

  if (loadError) return <div>Error loading maps. Please try again.</div>;
  if (!isLoaded) return <div>Loading Maps...</div>;

  return (
    <div style={styles.container}>
      <h1>Edit Activity</h1>
      {successMessage && (
        <p style={{ ...styles.message, ...styles.success }}>{successMessage}</p>
      )}
      {errorMessage && (
        <p style={{ ...styles.message, ...styles.error }}>{errorMessage}</p>
      )}

      {!isFormVisible && (
        <div style={styles.formGroup}>
          <label htmlFor="activityName" style={styles.label}>
            Enter Activity Name to Edit:
          </label>
          <input
            type="text"
            id="activityName"
            value={activityNameInput}
            onChange={(e) => setActivityNameInput(e.target.value)}
            style={styles.input}
            placeholder="Activity Name"
          />
          <button onClick={handleSearch} style={styles.button}>
            Search
          </button>
        </div>
      )}

      {isFormVisible && (
        <>
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            zoom={8}
            center={center}
            options={options}
            onClick={onMapClick}
          >
            {marker && (
              <Marker position={{ lat: marker.lat, lng: marker.lng }} />
            )}
          </GoogleMap>

          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Activity Name */}
            <div style={styles.formGroup}>
              <label htmlFor="name" style={styles.label}>
                Activity Name<span style={styles.required}>*</span>:
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={activityDetails.name}
                onChange={handleInputChange}
                placeholder="Enter activity name"
                style={styles.input}
                required
              />
            </div>

            {/* Date */}
            <div style={styles.formGroup}>
              <label htmlFor="date" style={styles.label}>
                Date<span style={styles.required}>*</span>:
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={activityDetails.date}
                onChange={handleInputChange}
                style={styles.input}
                required
              />
            </div>

            {/* Time */}
            <div style={styles.formGroup}>
              <label htmlFor="time" style={styles.label}>
                Time<span style={styles.required}>*</span>:
              </label>
              <input
                type="time"
                id="time"
                name="time"
                value={activityDetails.time}
                onChange={handleInputChange}
                style={styles.input}
                required
              />
            </div>

            {/* Price */}
            <div style={styles.formGroup}>
              <label htmlFor="price" style={styles.label}>
                Price<span style={styles.required}>*</span>:
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={activityDetails.price}
                onChange={handleInputChange}
                style={styles.input}
                required
              />
            </div>

            {/* Category */}
            <div style={styles.formGroup}>
              <label htmlFor="category" style={styles.label}>
                Category<span style={styles.required}>*</span>:
              </label>
              <select
                id="category"
                name="category"
                value={activityDetails.category}
                onChange={handleInputChange}
                style={styles.select}
                required
              >
                <option value="">Select a category</option>
                {categories.map((category, index) => (
                  <option key={index} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Tags */}
            <div style={styles.formGroup}>
              <label style={styles.label}>
                Tags<span style={styles.required}>*</span>:
              </label>
              <div style={styles.tagsContainer}>
                {tagsList.map((tag, index) => (
                  <label key={index} style={styles.tagLabel}>
                    <input
                      type="checkbox"
                      name={`tag_${tag}`} // Checkbox name for the tag
                      value={tag} // Value of the checkbox
                      checked={activityDetails.tags.includes(tag)} // Check if it's selected
                      onChange={handleInputChange}
                      style={styles.checkbox}
                    />
                    {tag} {/* Display tag name */}
                  </label>
                ))}
              </div>
            </div>

            {/* Special Discounts */}
            <div style={styles.formGroup}>
              <label htmlFor="specialDiscounts" style={styles.label}>
                Special Discounts:
              </label>
              <input
                type="text"
                id="specialDiscounts"
                name="specialDiscounts"
                value={activityDetails.specialDiscounts}
                onChange={handleInputChange}
                style={styles.input}
                placeholder="Enter special discounts (optional)"
              />
            </div>

            {/* Booking Open */}
            <div style={styles.formGroup}>
              <label htmlFor="bookingOpen" style={styles.label}>
                Booking Open:
              </label>
              <input
                type="checkbox"
                id="bookingOpen"
                name="bookingOpen"
                checked={activityDetails.bookingOpen}
                onChange={handleInputChange}
                style={styles.checkbox}
              />
            </div>

            {/* Rating */}
            <div style={styles.formGroup}>
              <label htmlFor="rating" style={styles.label}>
                Rating:
              </label>
              <input
                type="number"
                id="rating"
                name="rating"
                value={activityDetails.rating}
                onChange={handleInputChange}
                style={styles.input}
                placeholder="Enter rating (optional)"
                step="0.1"
                min="0"
                max="5"
              />
            </div>

            {/* Submit */}
            <div style={styles.formGroup}>
              <button type="submit" style={styles.button}>
                Update Activity
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    width: "100%",
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
  },
  form: {
    marginTop: "20px",
  },
  formGroup: {
    marginBottom: "15px",
  },
  label: {
    display: "block",
    fontWeight: "bold",
    marginBottom: "5px",
  },
  input: {
    width: "100%",
    padding: "8px",
    boxSizing: "border-box",
  },
  checkboxGroup: {
    display: "flex",
    alignItems: "center",
    marginBottom: "5px",
  },
  checkbox: {
    marginRight: "10px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
  message: {
    padding: "10px",
    marginBottom: "20px",
    borderRadius: "5px",
  },
  success: {
    backgroundColor: "#d4edda",
    color: "#155724",
  },
  error: {
    backgroundColor: "#f8d7da",
    color: "#721c24",
  },
  required: {
    color: "red",
  },
};
