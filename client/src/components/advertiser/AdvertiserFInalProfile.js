import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import { AiOutlineDelete } from "react-icons/ai";
import defaultProfileImage from "../../images/no-profile-picture-icon.jpeg";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { BsPersonSquare } from "react-icons/bs"; // Add this import
import { Link } from "react-router-dom";
import AdvertiserNavbar from "./AdvertiserNavbar";

const AdvertiserFinalProfile = () => {
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState(defaultProfileImage);
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editedData, setEditedData] = useState({});
  const [showImageModal, setShowImageModal] = useState(false);
  const [showCreateProfileForm, setShowCreateProfileForm] = useState(false);
  const [error, setError] = useState(""); // For error handling
  

  useEffect(() => {
    const fetchData = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (user) {
        const { username, email } = user;
        try {
          const response = await fetch(`http://localhost:3002/advertisers?username=${username}&email=${email}`);
          if (!response.ok) throw new Error("Failed to fetch profile data");
          const data = await response.json();
          setProfileData(data[0]);

          // Ensure description field is always present
          setEditedData({...data[0]});

          const storedImage = localStorage.getItem(`sellerProfileImage_${username}`);
          setProfileImage(storedImage || defaultProfileImage);
        } catch (err) {
          console.error(err);
          setProfileData(null);
        }
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleEditToggle = async () => {
    if (editMode) {
      await handleSave(); // Save data before toggling off edit mode
    }
    setEditMode(!editMode); // Toggle the edit mode
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditedData((prev) => ({
      ...prev,
      [name]: value, // Only update the field that matches the name
    }));
  };
  

  const handleInfoChange = (e) => {
    const { name, value } = e.target;
    setEditedData((prev) => ({
      ...prev,
      [name]: value, // Correctly update the specific field based on the name
    }));
  };

  

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
        // Store the profile image uniquely tied to the advertiser’s username
        const user = JSON.parse(localStorage.getItem("user")); // Get current user
        if (user) {
          const { username } = user;
          localStorage.setItem(`advertiserProfileImage_${username}`, reader.result);
        }
        setShowImageModal(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageDelete = () => {
    setProfileImage(defaultProfileImage);
    const user = JSON.parse(localStorage.getItem("user")); // Get current user
    if (user) {
      const { username } = user;
      // Remove the advertiser’s unique profile image from localStorage
      localStorage.removeItem(`advertiserProfileImage_${username}`);
    }
  };

  const handleAddInfo = () => {
    setShowCreateProfileForm(!showCreateProfileForm); // Toggle the profile creation form
  };


  const handleSave = async () => {
    try {
      const response = await fetch(`http://localhost:3002/advertisers/${profileData._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editedData),
      });

  
      if (!response.ok) throw new Error("Failed to save profile data");

      
      // Update local state and profile data
      setProfileData(editedData);

      localStorage.setItem("user", JSON.stringify(editedData));
      setEditMode(false);
      setError(""); // Clear any existing errors
    } catch (err) {
      setError("Error saving profile. Please try again.");
      console.error(err);
    }
  };
  
  const handleCreateProfileSave = async (newProfileData) => {
    try {
      const response = await fetch(`http://localhost:3002/advertisers`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProfileData),
      });
      if (!response.ok) throw new Error("Failed to save profile data");
      setProfileData(newProfileData);
      setShowCreateProfileForm(false); // Hide the form after saving
    } catch (err) {
      console.error(err);
      setError("Error saving profile info.");
    }
  };

  return (
    <div>
    <AdvertiserNavbar />
    <div className="container mt-4 mb-4 p-3 d-flex justify-content-center">
      
      <div className="card p-4">
        <div className="image d-flex flex-column justify-content-center align-items-center">
          <button className="btn btn-secondary">
          <img
  src={profileImage}
  alt="Profile"
  height="100"
  width="100"
  onClick={() => setShowImageModal(true)}
  style={{ borderRadius: "50%" }} // Make image circular
/>

          </button>
             {/* Upload Icon next to profile image */}
<div className="upload-icon" style={{ position: 'relative', marginTop: '-25px' ,marginLeft:'100px'}}>
  <label htmlFor="file-upload" style={{ cursor: 'pointer' }}>
    <BsPersonSquare size={18} color="#5ddec2" /> {/* Updated icon */}
  </label>
  <input
    type="file"
    id="file-upload"
    style={{ display: 'none' }}
    accept="image/*"
    onChange={handleImageUpload}
  />
</div>



          <span className="idd">{profileData?.username}</span>
          <div className="d-flex flex-row justify-content-center align-items-center gap-2">
            <span className="idd1">{profileData?.email}</span>
          </div>

          <div className="d-flex mt-1 ">
            <button className="btn1 btn-dark" onClick={handleEditToggle}>
              {editMode ? "Save" : "Edit Profile"}
            </button>
            <button className="btn1 btn-dark ms-2" onClick={handleAddInfo}>
              Add Info
            </button>
          </div>
          <div className="text mt-3">
  <span>
    {editMode ? (
      <textarea
        style={{
          width: "100%",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "5px",
          border: "1px solid #ccc",
          alignItems: "left",
        }}
        name="username"
        value={editedData.username} // Default to empty string if no description
        onChange={handleEditChange}
        placeholder="Name"
      />
    ) : (
      <>{profileData?.name}</> // Display updated name
    )}
  </span>
</div>

<div className="text mt-3">
  <span>
    {editMode ? (
      <textarea
        style={{
          width: "100%",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "5px",
          border: "1px solid #ccc",
          alignItems: "left",
        }}
        name="email"
        value={editedData.email} // Default to empty string if no description
        onChange={handleEditChange}
        placeholder="E-Mail"
      />
    ) : (
      <>{profileData?.email}</> // Display updated description
    )}
  </span>
</div>

           {/* Footer with social media icons */}
        <div className="social-media-icons">
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebook size={24} style={{ marginRight: "10px" }} />
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram size={24} />
          </a>
        </div>
        </div>
        
      </div>


      {/* Create Profile Form */}
{showCreateProfileForm && (
  <div className="card p-4 ms-3" style={{ width: "500px" }}>
    <h2>Add Info</h2>
    {error && <div className="alert alert-danger">{error}</div>}
    <form>
      <div className="mb-2">
        <label htmlFor="name" className="form-label custom-label">Company Name</label>
        <input
          type="text"
          className="form-control custom-input"
          id="companyName"
          name="companyName"
          value={editedData.companyName || ""}
          onChange={handleInfoChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="hotline" className="form-label custom-label">Hotline</label>
        <input
          type="text"
          className="form-control custom-input"
          id="hotline"
          name="hotline"
          value={editedData.hotline || ""}
          onChange={handleInfoChange}
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="website" className="form-label custom-label">Website</label>
        <input
          type="text"
          className="form-control custom-input"
          id="website"
          name="website"
          value={editedData.website || ""}
          onChange={handleInfoChange}
          required
        />
      </div>

      <div className="mb-5">
        <label htmlFor="Company Profile" className="form-label custom-label">Company Profile</label>
        <input
          type="text"
          className="form-control custom-input"
          id="companyProfile"
          name="companyProfile"
          value={editedData.companyProfile || ""}
          onChange={handleInfoChange}
          required
        />
      </div>
      <div className="d-flex justify-content-between">
      <button type="button" className="btn1" onClick={() => handleSave(editedData)}>
        Save Profile
      </button>
      <button type="button" onClick={handleAddInfo}>
        Close
      </button>
      </div>
    </form>
  </div>
  
)}


      <style>
        {`
          * * {
    margin: 0;
    padding: 0
}
     /* Resize Navbar Font */
          .navbar-nav .nav-link {
            font-size: 14px; /* Change this to adjust font size */
          }

          .navbar-brand {
            font-size: 20px; /* Change this to adjust the brand font size */
          }

body {
    background-color: #f2f2f2
}
    .social-media-icons {
  display: flex;  /* Align icons in a row */
  justify-content: center;  /* Center the icons horizontally */
  gap: 2px;  /* Add some spacing between the icons */
  margin-top: -2px;  /* Push the icons to the bottom */
  padding-top: 20px;  /* Add some spacing from the top if necessary */
}


.card {
    width: 350px;
    background-color: #fcfcfc;
    border: none;
    cursor: pointer;
    transition: all 0.5s;
    margin-top:30px;
}

.image img {
    transition: all 0.5s
}

.card:hover .image img {
    transform: scale(1.5)
}

.btn {
    height: 140px;
    width: 140px;
    border-radius: 50%
}

.name {
    font-size: 22px;
    font-weight: bold
}

.idd {
    font-size: 16px;
    font-weight: 600;
    margin-top:10px;
}

.idd1 {
    font-size: 12px
}

.number {
    font-size: 22px;
    font-weight: bold
}

.follow {
    font-size: 12px;
    font-weight: 500;
    color: #444444
}

.btn1 {
    height: 40px;
    width: 150px;
    border: none;
    background-color: #c2fcef;
    color: #000;
    font-size: 15px;
    margin-top:5px;
}

.text span {
    font-size: 13px;
    color: #545454;
    font-weight: 500
}

.icons i {
    font-size: 19px
}

hr .new1 {
    border: 1px solid
}

.join {
    font-size: 14px;
    color: #a0a0a0;
    font-weight: bold
}

.date {
    background-color: #ccc
}
            .custom-input {
  color: black; /* Text color */
  border: 2px solid #5ddec2; /* Border color */
  border-radius: 5px; /* Optional: for rounded corners */
  padding: 10px; /* Optional: for padding inside the input */
}

.custom-input:focus {
  border-color: #5ddec2; /* Border color stays the same on focus */
  outline: none; /* Remove the default focus outline */
}

          .btn1:hover {
            background-color: #fff;
          }
        `}
      </style>
    </div>
    </div>
  );
};

export default AdvertiserFinalProfile;
