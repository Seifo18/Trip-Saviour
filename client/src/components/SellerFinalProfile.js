import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import { AiOutlineDelete } from "react-icons/ai";
import defaultProfileImage from "../images/no-profile-picture-icon.jpeg";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { BsPersonSquare } from "react-icons/bs"; // Add this import
import { Link } from "react-router-dom";

const SellerFinalProfile = () => {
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
          const response = await fetch(`http://localhost:3002/sellers/login?username=${username}&email=${email}`);
          if (!response.ok) throw new Error("Failed to fetch profile data");
          const data = await response.json();
          setProfileData(data);

          // Ensure description field is always present
          setEditedData({
            ...data,
            description: data.description || "", // Default to empty string if no description
          });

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

  const handleEditToggle = () => {
    setEditMode(!editMode);
  };

  const handleInputChange = (e) => {
    const { name,description, value } = e.target;
    setEditedData((prev) => ({
      ...prev,
      [name]: value,
      [description]:value,
    }));
  };

  

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
        const user = JSON.parse(localStorage.getItem("user"));
        if (user) {
          const { username } = user;
          localStorage.setItem(`sellerProfileImage_${username}`, reader.result);
        }
        setShowImageModal(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageDelete = () => {
    setProfileImage(defaultProfileImage);
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      const { username } = user;
      localStorage.removeItem(`sellerProfileImage_${username}`);
    }
  };

  const handleAddInfo = () => {
    setEditMode(false); // Make sure edit mode for profile is off
    setShowCreateProfileForm(true); // Open the profile creation form
  };
  const handleSave = async () => {
    try {
      const response = await fetch(`http://localhost:3002/sellers`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editedData), // Send updated name and description
      });
  
      if (!response.ok) throw new Error("Failed to save profile data");
  
      setProfileData(editedData); // Update the profile data on success
      setEditMode(false); // Turn off edit mode after saving
    } catch (err) {
      setError("Error saving profile. Please try again.");
      console.error(err);
    }
  };
  
  const handleCreateProfileSave = async (newProfileData) => {
    try {
      const response = await fetch(`http://localhost:3002/sellers`, {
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
    {/* Navbar */}
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/adminsellerproduct2">
          Seller Dashboard
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link" to="/sellerchange-password">
                Change Password
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/request-account-deletion">
                Request Account Deletion
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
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
        name="name"
        value={editedData.name || ""} // Default to empty string if no description
        onChange={handleInputChange}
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
        name="description"
        value={editedData.description || ""} // Default to empty string if no description
        onChange={handleInputChange}
        placeholder="Description"
      />
    ) : (
      <>{profileData?.description}</> // Display updated description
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
    <h2>Create Profile</h2>
    {error && <div className="alert alert-danger">{error}</div>}
    <form>
      <div className="mb-2">
        <label htmlFor="name" className="form-label custom-label">Name</label>
        <input
          type="text"
          className="form-control custom-input"
          id="name"
          name="name"
          value={editedData.name || ""}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="description" className="form-label custom-label">Description</label>
        <input
          type="text"
          className="form-control custom-input"
          id="description"
          name="description"
          value={editedData.description || ""}
          onChange={handleInputChange}
          required
        />
      </div>

      <button type="button" className="btn1" onClick={() => handleCreateProfileSave(editedData)}>
        Save Profile
      </button>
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

export default SellerFinalProfile;
