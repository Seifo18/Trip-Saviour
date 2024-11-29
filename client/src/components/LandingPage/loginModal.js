// src/components/Registration.js
import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from "axios";
import '../LandingPage/csstest.css'

const LoginModal = () => {
  const [role, setRole] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [showFields, setShowFields] = useState(false);
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value} = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Set default role to 'tourist' and show fields initially
  useState(() => {
    setRole('tourist');
    setShowFields(true);
  }, []); 


      const handleLogin = async (e) => {
        e.preventDefault();
        try {
        const user = await axios.get("http://localhost:3002/search-username", {
            params: {  username: formData.username },
        });
    
        let response;
        let nav;
    
        if (user.data.role === "Tourguide"){
          response = await axios.get("http://localhost:3002/tour_guide", {
            params: {  username: formData.username, password: formData.password },
          });
    
          localStorage.setItem("selectedRole", user.data.role);
          nav = "/terms-and-conditions";
        }
        else if (user.data.role === "Seller"){
            response = await axios.get("http://localhost:3002/sellers/login", {
              params: { username: formData.username, password: formData.password },
            });
      
            localStorage.setItem("selectedRole", user.data.role);
            nav = "/terms-and-conditions";
        }
        else if (user.data.role === "Advertiser"){
            response = await axios.get("http://localhost:3002/advertisers", {
                params: { username: formData.username, password: formData.password },
            });
        
            localStorage.setItem("selectedRole", user.data.role);
            nav = "/terms-and-conditions";
        }
        else if (user.data.role === "Tourist"){
            response = await axios.post("http://localhost:3002/tourist/login", {
              username: formData.username, password: formData.password
            });
        
            localStorage.setItem("selectedRole", user.data.role);
            nav = "/tourist-profile";
        }
        else if (user.data.role === "Admin"){
            response = await axios.post("http://localhost:3002/adminlogin", {
                params: { Username: formData.username, password: formData.password },
            });

            console.log(response.data);
        
            localStorage.setItem("selectedRole", user.data.role);
            nav = "/admin-nav";
        }
        else if (user.data.role === "TourismGovernor"){
            response = await axios.get("http://localhost:3002/tourism-governor/login", {
                params: { Username: formData.username, password: formData.password },
            });
        
            localStorage.setItem("selectedRole", user.data.role);
            nav = "/view-historicalPlaces";
        }
    
        let account = '';
      if ((user.data.role === "Seller") || (user.data.role === "Tourist") || (user.data.role === "Admin") || (user.data.role === "TourismGovernor")){
        account = response.data;
      }else{
        account = response.data[0];
      }
        if (account) {
            
            if ((user.data.role === "Seller") || (user.data.role === "advertiser") || (user.data.role === "tourGuide")){
                // Check if the status is "Accepted"
                if (account.status === "Accepted") {
                // Store the user's details including the username in localStorage
                localStorage.setItem("user", JSON.stringify(account));
                localStorage.setItem("tourGuideName", account.username); // Store username for later comparison
                localStorage.setItem("tourGuidePassword", formData.password); // Store the password
                navigate(nav);
                // Redirect to Profile page
                // navigate("/profile");
                } else if (account.status === "Pending" || !account.status) {
                setError("Your account has not been accepted yet.");
                } else {
                setError("Invalid credentials. Please try again.");
                }
            }
            else{
                // Store the user's details including the username in localStorage
                localStorage.setItem("user", JSON.stringify(account));
                localStorage.setItem("tourGuideName", formData.username); // Store username for later comparison
                localStorage.setItem("tourGuidePassword", formData.password); // Store the password
                navigate(nav);
            }
          }
        else {
            setError("Invalid credentials. Please try again.");
          }
        } catch (err) {
          setError("Error logging in. Please try again.");
        }
      };
  

  return (
    <div style={styles.container}>
      <h1 className='title text-start mb-4' style={styles.header}>Login</h1>
      <div style={styles.formContainer}>
        {/* <label htmlFor="role" style={styles.label}>Register as:</label> */}
        {/* <button className='btn-go rounded-2 py-1 px-3 mt-2' onClick={handleGoClick} >Go</button> */}

        {showFields && (
          <form className='form' onSubmit={handleLogin} style={styles.form}>
            <div style={styles.inputGroup}>
              <label>
              <input
                type="text"
                id="username"
                name="username"
                className='input'
                placeholder=''
                value={formData.username}
                onChange={handleChange}
                required
                style={styles.input}
              />
              <span className='span'>Username</span>
              </label>
            </div>

            <div style={styles.inputGroup}>
              <label>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                className='input'
                placeholder=''
                value={formData.password}
                onChange={handleChange}
                required
                style={styles.input}
              />
                <span className='span'>Password</span>
              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                role="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                >
                {showPassword ? "👁️" : "🙈"}
              </span>
                </label>
            </div>
            <button type="submit" style={styles.submitButton}>Submit</button>
          </form>
        )}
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

export default LoginModal;
// appjsjs
//app jsjsjsjs

