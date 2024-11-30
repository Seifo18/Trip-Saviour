import React from "react";

function TouristCustomNavbar({ handleSignup, handleLogin }) {
  return (
    <nav className="container-fluid navbar navbar-expand-lg navbar-light bg-white">
      {/* Navbar Toggler for Mobile View */}
      <button
        className="navbar-toggler me-3"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Navbar Items */}
      <div
        className="collapse navbar-collapse justify-content-end" // Align navbar items to the right
        id="navbarNav"
      >
        <ul className="navbar-nav me-3" style={{ fontSize: "1rem" }}> {/* Adjust font size */}
          <li className="nav-item">
            <a
              className="nav-link navbar-link me-lg-4 ms-lg-0 ms-3"
             
              style={{ color: "#9095A1" }}
            >
              My Wishlist
            </a>
          </li>
          <li className="nav-item">
            <a
              className="nav-link navbar-link me-lg-4 ms-lg-0 ms-3"
             
              style={{ color: "#9095A1" }}
            >
              My Cart
            </a>
          </li>
          
        </ul>
      </div>
    </nav>
  );
}

export default TouristCustomNavbar;
