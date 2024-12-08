// src/components/LandingPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundImage from '../../images/airplane.jpg'; // Ensure this path is correct
import "./LandingPage.css";

import CustomNavbar from "../CustomNavbar";
import Registration from '../Registration'; // Import the Registration component
import LoginModal from './loginModal';
import ForgotPassword from "./forgotPassword";

const Intro = () => {
  const navigate = useNavigate();

  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleSignup = () => {
    setShowSignup(true);
    setShowForgotPassword(false);
  };

  const handleLogin = () => {
    setShowLogin(true);
    setShowSignup(false);
    setShowForgotPassword(false);
  };

  const closeLogin = () => setShowLogin(false);

  const openForgotPassword = () => {
    setShowForgotPassword(true);
    setShowLogin(false);
  };

  const closeForgotPassword = () => setShowForgotPassword(false);

  const closeSignup = () => setShowSignup(false);

  return (
    <div>
      {/* Pass handleSignup and handleLogin to CustomNavbar */}
      <CustomNavbar handleSignup={handleSignup} handleLogin={handleLogin} />
      <div
        id="intro-section"
        className="container-fluid img-bg-plane d-flex justify-content-center align-items-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* Main Section */}
        {!showSignup && !showLogin && !showForgotPassword && (
          <div className="row filter-div text-center mt-5 py-5">
            <h1 className="text-white fw-bold fs-2">Discover Our Itineraries</h1>
            <form>
              <div className="d-flex justify-content-center">
                <select
                  className="select-zone rounded-2 p-2"
                  name="zone1"
                  id=""
                >
                  <option value="" disabled selected>
                    Select Preference
                  </option>
                </select>
                <select
                  className="select-zone rounded-2 p-2 mx-2 mt-md-0 mt-2"
                  name="zone1"
                  id=""
                >
                  <option value="" disabled selected>
                    Select Date
                  </option>
                </select>
              </div>
              <button
                className="btn-login btn-view rounded-2 py-1 px-3 mt-md-3 mt-2"
                type="submit"
              >
                View Selection
              </button>
            </form>
          </div>
        )}

        {/* Login Modal */}
        {showLogin && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="close" onClick={closeLogin}>
                <div className="line one"></div>
                <div className="line two"></div>
              </div>
              <LoginModal
                closeLogin={closeLogin}
                setShowForgotPassword={openForgotPassword}
              />
            </div>
          </div>
        )}

        {/* Forgot Password Modal */}
        {showForgotPassword && (
         <div className="model-overlay">
         <div className="model content">
              <div className="close" onClick={closeForgotPassword}>
                <div className="line one"></div>
                <div className="line two"></div>
              </div>
              <ForgotPassword />
            </div>
          </div>
        )}

        {/* Signup Modal */}
        {showSignup && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="close" onClick={closeSignup}>
                <div className="line one"></div>
                <div className="line two"></div>
              </div>
              <Registration closeSignup={closeSignup} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Intro;
