import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Tourist.css"
import SideBarTourist from "../Navigation/SideBarTourist";

const TouristChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: '',
    newPassword: ''
  });
  const navigate = useNavigate();

  const handleChangePassword = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user")); // Retrieve logged-in user's data

    try {
      const response = await axios.put("http://localhost:3002/tourist/change-password", {
        username: user.username,
        currentPassword,
        newPassword,
      });

      // Check response data for success
      if (response.data.success) {
        setMessage("Password changed successfully!");
        setTimeout(() => {
          navigate("/tourist-login"); // Change this to your actual login route
        }, 2000); // Redirect after 2 seconds
      } else {
        setMessage(response.data.message || "Current password is incorrect.");
      }
    } catch (err) {
      console.error('Error changing password:', err.response);
      setMessage(err.response?.data?.message || "An error occurred. Please try again.");
    }
  };

  return (
    <div className="d-flex">
      <SideBarTourist/>
    <div style={styles.container}>
      <h1 className='title text-start mb-4' style={styles.header}>Change Password</h1>
      <div style={styles.formContainer}>
          <form className='form' onSubmit={handleChangePassword} style={styles.form}>
            <div style={styles.inputGroup}>
              <label>
              <input
                type={showCurrentPassword ? "text" : "password"}
                id="password"
                name="password"
                className='input'
                placeholder=''
                value={formData.password}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                style={styles.input}
              />
                <span className='span'>Current Password</span>
              <span
                className="toggle-password"
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                role="button"
                aria-label={showCurrentPassword ? "Hide password" : "Show password"}
                >
                {showCurrentPassword ? "👁️" : "🙈"}
              </span>
                </label>
            </div>
            <div style={styles.inputGroup}>
              <label>
              <input
                type={showNewPassword ? "text" : "password"}
                id="password"
                name="password"
                className='input'
                placeholder=''
                value={formData.newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                style={styles.input}
              />
                <span className='span'>New Password</span>
              <span
                className="toggle-password"
                onClick={() => setShowNewPassword(!showNewPassword)}
                role="button"
                aria-label={showNewPassword ? "Hide password" : "Show password"}
                >
                {showNewPassword ? "👁️" : "🙈"}
              </span>
                </label>
            </div>
            <button type="submit" style={styles.submitButton}>Submit</button>
          </form>
      </div>
    </div>
    </div>
  );
};

const styles = {
  container: {
    width: '35vw',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#f9f9f988',
    border: '1px solid #fff',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  formContainer: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '5px',
    fontWeight: 'bold',
    color: '#444',

  },
  select: {
    marginBottom: '15px',
    padding: '10px',
    borderRadius: '5px',
    border: '1px dashed #ccc',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginBottom: '20px',
    transition: 'background-color 0.3s',
  },
  buttonHover: {
    backgroundColor: '#0056b3',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    marginTop: '20px',
  },
  inputGroup: {
    marginBottom: '15px',
  },
  input: {
    padding: '10px',
    borderRadius: '5px',
    border: '1px dashed #ccc',
    width: '100%',
  },
  submitButton: {
    padding: '10px 20px',
    backgroundColor: '#5ddec2',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
};

export default TouristChangePassword;
