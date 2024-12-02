import React, { useState, useEffect, useCallback } from "react";
import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdvertiserNavbar from "./AdvertiserNavbar";
import backButtonImage from '../../images/backbutton.png';

const libraries = ["places"];
const mapContainerStyle = {
  width: "100%",
  height: "400px",
};
const center = { lat: 37.7749, lng: -122.4194 };
const options = { disableDefaultUI: true, zoomControl: true };

export default function CreateActivity() {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "AIzaSyAZ_foEGeTZijojjEF1999g6l9GPufNjSM", // Replace with your Google Maps API key
    libraries,
  });

  const [marker, setMarker] = useState(null);
  const [activityDetails, setActivityDetails] = useState({
    advertiserUsername: "",
    name: "",
    date: "",
    time: "",
    price: "",
    category: "",
    tags: [],
    specialDiscounts: "",
    bookingOpen: true,
    rating: "",
    isFlagged: false,
    pictures: [],
  });
  const [categories, setCategories] = useState([]);
  const [tagsList, setTagsList] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const [pictureUrl, setPictureUrl] = useState("");

  const handleAddPictureUrl = () => {
    if (pictureUrl) {
      const urls = pictureUrl.split(",").map((url) => url.trim());
      setActivityDetails((prevDetails) => ({
        ...prevDetails,
        pictures: [...prevDetails.pictures, ...urls],
      }));
      setPictureUrl("");
    }
  };

  useEffect(() => {
    const fetchCategoriesAndTags = async () => {
      try {
        const [categoriesResponse, tagsResponse] = await Promise.all([
          axios.get("http://localhost:3002/categories"),
          axios.get("http://localhost:3002/preferences"),
        ]);
        setCategories(categoriesResponse.data);
        setTagsList(tagsResponse.data);
      } catch (error) {
        console.error("Error fetching data:", error);
        setErrorMessage("Error fetching categories or tags. Please try again.");
      }
    };

    fetchCategoriesAndTags();
  }, []);

  const onMapClick = useCallback((event) => {
    setMarker({ lat: event.latLng.lat(), lng: event.latLng.lng() });
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setActivityDetails((prevDetails) => {
      if (type === "checkbox" && name.startsWith("tag_")) {
        const updatedTags = checked
          ? [...prevDetails.tags, value]
          : prevDetails.tags.filter((tag) => tag !== value);
        return { ...prevDetails, tags: updatedTags };
      }
      return {
        ...prevDetails,
        [name]: type === "checkbox" ? checked : value,
      };
    });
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
      advertiserUsername,
      name,
      date,
      time,
      price,
      category,
    } = activityDetails;

    if (!advertiserUsername || !name || !date || !time || !price || !category) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3002/wael/activities", {
        ...activityDetails,
        location: `${marker.lat}, ${marker.lng}`,
      });

      if (response.status === 201) {
        setSuccessMessage("Activity created successfully!");
        setActivityDetails({
          advertiserUsername: "",
          name: "",
          date: "",
          time: "",
          price: "",
          category: "",
          tags: [],
          specialDiscounts: "",
          bookingOpen: true,
          rating: "",
          pictures: [],
        });
        setMarker(null);
      }
    } catch (error) {
      console.error("Error creating activity:", error);
      setErrorMessage(
        error.response?.data?.message || "Error creating activity. Please try again."
      );
    }
  };

  if (loadError) return <div style={styles.error}>Error loading maps. Please try again.</div>;
  if (!isLoaded) return <div>Loading Maps...</div>;

  return (
    <div>
      <AdvertiserNavbar />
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
      <div style={styles.container}>
        <h1 style={styles.title}>Create New Activity</h1>
        {successMessage && <p style={{ ...styles.message, ...styles.success }}>{successMessage}</p>}
        {errorMessage && <p style={{ ...styles.message, ...styles.error }}>{errorMessage}</p>}

        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          zoom={8}
          center={center}
          options={options}
          onClick={onMapClick}
        >
          {marker && <Marker position={{ lat: marker.lat, lng: marker.lng }} />}
        </GoogleMap>

        <form onSubmit={handleSubmit} style={styles.form}>
          {[
            { label: "Advertiser Username", name: "advertiserUsername" },
            { label: "Activity Name", name: "name" },
            { label: "Date", name: "date", type: "date" },
            { label: "Time", name: "time", type: "time" },
            { label: "Price", name: "price", type: "number" },
            { label: "Special Discounts", name: "specialDiscounts" },
          ].map(({ label, name, type = "text" }, i) => (
            <div style={styles.formGroup} key={i}>
              <label style={styles.label}>
                {label} {name !== "specialDiscounts" && <span style={styles.required}>*</span>}
              </label>
              <input
                type={type}
                name={name}
                value={activityDetails[name]}
                onChange={handleInputChange}
                style={styles.input}
                required={name !== "specialDiscounts"}
              />
            </div>
          ))}

          <div style={styles.formGroup}>
            <label style={styles.label}>Category<span style={styles.required}>*</span></label>
            <select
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

          <div style={styles.formGroup}>
            <label style={styles.label}>Tags<span style={styles.required}>*</span></label>
            <div style={styles.tagsContainer}>
              {tagsList.map((tag, index) => (
                <label key={index} style={styles.tagLabel}>
                  <input
                    type="checkbox"
                    name={`tag_${tag}`}
                    value={tag}
                    checked={activityDetails.tags.includes(tag)}
                    onChange={handleInputChange}
                    style={styles.checkbox}
                  />
                  {tag}
                </label>
              ))}
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              Booking Open
              <input
                type="checkbox"
                name="bookingOpen"
                checked={activityDetails.bookingOpen}
                onChange={handleInputChange}
                style={styles.checkbox}
              />
            </label>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Add Picture URLs (comma-separated):</label>
            <input
              type="text"
              value={pictureUrl}
              onChange={(e) => setPictureUrl(e.target.value)}
              style={styles.input}
            />
            <button type="button" onClick={handleAddPictureUrl} style={styles.button}>
              Add URLs
            </button>
          </div>

          <button type="submit" style={styles.submitButton}>
            Create Activity
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: "800px", margin: "0 auto", padding: "20px" },
  title: { textAlign: "center", marginBottom: "20px" },
  form: { marginTop: "20px" },
  formGroup: { marginBottom: "15px" },
  label: { display: "block", marginBottom: "5px", fontWeight: "bold" },
  required: { color: "red" },
  input: { width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" },
  select: { width: "100%", padding: "8px", border: "1px solid #ccc", borderRadius: "4px" },
  tagsContainer: { display: "flex", flexWrap: "wrap" },
  tagLabel: { marginRight: "10px" },
  checkbox: { marginRight: "5px" },
  button: { marginTop: "5px", padding: "8px 15px", backgroundColor: "#007BFF", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" },
  submitButton: { width: "100%", padding: "10px", backgroundColor: "#28a745", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" },
  message: { padding: "10px", borderRadius: "4px" },
  success: { backgroundColor: "#d4edda", color: "#155724" },
  error: { backgroundColor: "#f8d7da", color: "#721c24" },
};




// import React, { useState, useEffect, useCallback } from "react";
// import { GoogleMap, useLoadScript, Marker } from "@react-google-maps/api";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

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

// export default function CreateActivity() {
//   const { isLoaded, loadError } = useLoadScript({
//     googleMapsApiKey: "AIzaSyAZ_foEGeTZijojjEF1999g6l9GPufNjSM", // Replace with your Google Maps API key
//     libraries,
//   });

//   const [marker, setMarker] = useState(null);
//   const [activityDetails, setActivityDetails] = useState({
//     advertiserUsername: "",
//     name: "",
//     date: "",
//     time: "",
//     price: "",
//     category: "",
//     tags: [], // Initialize tags as an empty array
//     specialDiscounts: "",
//     bookingOpen: true,
//     rating: "",
//     isFlagged: false,
//     pictures: [],
//   });
//   const [categories, setCategories] = useState([]);
//   const [tagsList, setTagsList] = useState([]); // Fetch and store the list of available tags
//   const [successMessage, setSuccessMessage] = useState("");
//   const [errorMessage, setErrorMessage] = useState("");
//   const navigate = useNavigate();
//   const [pictureUrl, setPictureUrl] = useState("");

//   const handleAddPictureUrl = () => {
//     if (pictureUrl) {
//       const urlArray = pictureUrl.split(",").map((url) => url.trim()); // Split by commas and remove extra spaces
//       setActivityDetails({
//         ...activityDetails,
//         pictures: [...activityDetails.pictures, ...urlArray], // Add the URLs to the pictures array
//       });
//       setPictureUrl(""); // Clear input field after adding
//     }
//   };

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

//     fetchCategories();
//     fetchTags();
//   }, []);

//   const onMapClick = useCallback((event) => {
//     setMarker({
//       lat: event.latLng.lat(),
//       lng: event.latLng.lng(),
//     });
//   }, []);

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;

//     // Handle advertiserUsername, name, date, time, price, specialDiscounts, rating
//     if (
//       name === "advertiserUsername" ||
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
//       advertiserUsername,
//       name,
//       date,
//       time,
//       price,
//       category,
//       tags,
//       specialDiscounts,
//       bookingOpen,
//       rating,
//       isFlagged,
//       pictures,
//     } = activityDetails;

//     if (!advertiserUsername || !name || !date || !time || !price || !category) {
//       setErrorMessage("Please fill in all required fields.");
//       return;
//     }

//     try {
//       const response = await axios.post(
//         "http://localhost:3002/wael/activities",
//         {
//           advertiserUsername,
//           name,
//           date,
//           time,
//           price,
//           category,
//           tags,
//           specialDiscounts,
//           bookingOpen,
//           rating,
//           isFlagged,
//           location: `${marker.lat}, ${marker.lng}`,
//           pictures,
//         }
//       );

//       if (response.status === 201) {
//         setSuccessMessage(
//           `Activity created successfully!`
//         );
//         // Reset form
//         setActivityDetails({
//           advertiserUsername: "",
//           name: "",
//           date: "",
//           time: "",
//           price: "",
//           category: "",
//           tags: [],
//           specialDiscounts: "",
//           bookingOpen: true,
//           rating: "",
//           pictures:[]
//         });
//         setMarker(null);
//       }
//     } catch (error) {
//       console.error("Error creating activity:", error);
//       setErrorMessage(
//         error.response?.data?.message ||
//           "Error creating activity. Please try again later."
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
//       <h1>Create New Activity</h1>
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
//         {/* Advertiser Username */}
//         <div style={styles.formGroup}>
//           <label htmlFor="advertiserUsername" style={styles.label}>
//             Advertiser Username<span style={styles.required}>*</span>:
//           </label>
//           <input
//             type="text"
//             id="advertiserUsername"
//             name="advertiserUsername"
//             value={activityDetails.advertiserUsername}
//             onChange={handleInputChange}
//             placeholder="Enter advertiser's username"
//             style={styles.input}
//             required
//           />
//         </div>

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
//             min="0"
//             step="0.01"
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
//             style={styles.select}
//             required
//           >
//             <option value="">Select a category</option>
//             {categories.map((category, index) => (
//               <option key={index} value={category}>
//                 {category}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Tags Selection */}
//         <div style={styles.formGroup}>
//           <label style={styles.label}>
//             Tags<span style={styles.required}>*</span>:
//           </label>
//           <div style={styles.tagsContainer}>
//             {tagsList.map((tag, index) => (
//               <label key={index} style={styles.tagLabel}>
//                 <input
//                   type="checkbox"
//                   name={`tag_${tag}`} // Checkbox name for the tag
//                   value={tag} // Value of the checkbox
//                   checked={activityDetails.tags.includes(tag)} // Check if it's selected
//                   onChange={handleInputChange}
//                   style={styles.checkbox}
//                 />
//                 {tag} {/* Display tag name */}
//               </label>
//             ))}
//           </div>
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
//             placeholder="Enter any special discounts"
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
//             style={styles.checkbox}
//           />
//         </div>
//         <div>
//           <label>Add Picture URLs (comma-separated): </label>
//           <input
//             type="text"
//             value={pictureUrl}
//             onChange={(e) => setPictureUrl(e.target.value)}
//             placeholder="Enter picture URLs"
//           />
//           <button type="button" onClick={handleAddPictureUrl}>
//             Add URLs
//           </button>
//         </div>

//         {/* Submit Button */}
//         <button type="submit" style={styles.button}>
//           Create Activity
//         </button>
//       </form>
//     </div>
//   );
// }

// const styles = {
//   container: {
//     maxWidth: "800px",
//     margin: "0 auto",
//     padding: "20px",
//   },
//   form: {
//     marginTop: "20px",
//   },
//   formGroup: {
//     marginBottom: "15px",
//   },
//   label: {
//     display: "block",
//     marginBottom: "5px",
//     fontWeight: "bold",
//   },
//   required: {
//     color: "red",
//   },
//   input: {
//     width: "100%",
//     padding: "8px",
//     fontSize: "16px",
//     border: "1px solid #ccc",
//     borderRadius: "4px",
//   },
//   select: {
//     width: "100%",
//     padding: "8px",
//     fontSize: "16px",
//     border: "1px solid #ccc",
//     borderRadius: "4px",
//   },
//   tagsContainer: {
//     display: "flex",
//     flexWrap: "wrap",
//   },
//   tagLabel: {
//     marginRight: "10px",
//   },
//   checkbox: {
//     marginRight: "5px",
//   },
//   button: {
//     padding: "10px 20px",
//     backgroundColor: "#28a745",
//     color: "#fff",
//     border: "none",
//     borderRadius: "4px",
//     cursor: "pointer",
//     fontSize: "16px",
//   },
//   message: {
//     padding: "10px",
//     marginBottom: "15px",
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
