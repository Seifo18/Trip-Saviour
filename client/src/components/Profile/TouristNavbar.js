import React from "react";
import { useNavigate } from 'react-router-dom';

function TouristCustomNavbar({ handleSignup, handleLogin }) {
  const navigate = useNavigate();

  return (
    <nav className="container-fluid navbar navbar-expand-lg navbar-light bg-white ">
      <a
        className="navbar-brand ms- fs-3"
        href="/"
        style={{ color: "#9095A1" }}
      >
        <img alt="Logo" className="logo" />
      </a>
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
              onClick={() => navigate("/tourist-itinerary")}
            >
              Home
            </a>
          </li>
          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle me-lg-4"
              style={{ color: "#9095A1" }}
              href="#"
              id="navbarDropdownMenuLink"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Book
            </a>
            <ul
              className="dropdown-menu"
              aria-labelledby="navbarDropdownMenuLink"
            >
              <li>
                <a
                  style={{ cursor: "pointer" }}
                  className="dropdown-item"
                  onClick={() => navigate("/tourist-itinerary")}
                >
                  Itinerary
                </a>
              </li>
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => navigate("/tourist-activitypage")}
                >
                  Activity
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="/book-flight">
                  Flight
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="/book-hotel">
                  Hotel
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="/book-transportation">
                  Transportation
                </a>
              </li>
            </ul>
          </li>
          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle me-lg-4"
              style={{ color: "#9095A1" }}
              href="#"
              id="navbarDropdownMenuLink"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Products
            </a>
            <ul
              className="dropdown-menu"
              aria-labelledby="navbarDropdownMenuLink"
            >
              <li>
                <a
                  className="dropdown-item"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/product-tourist-page")}
                >
                  Products
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Purchases
                </a>
              </li>
            </ul>
          </li>
          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle me-lg-4"
              style={{ color: "#9095A1" }}
              href="#"
              id="navbarDropdownMenuLink"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              My Bookings
            </a>
            <ul
              className="dropdown-menu"
              aria-labelledby="navbarDropdownMenuLink"
            >
              <li>
                <a className="dropdown-item">Itineraries</a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Activities
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Flights
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Hotels
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Transportation
                </a>
              </li>
            </ul>
          </li>
          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle"
              style={{ color: "#9095A1" }}
              href="#"
              id="navbarDropdownMenuLink"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Complaints
            </a>
            <ul
              className="dropdown-menu"
              aria-labelledby="navbarDropdownMenuLink"
            >
              <li>
                <a className="dropdown-item">File a Complaint</a>
              </li>
              <li>
                <a className="dropdown-item">My Complaints</a>
              </li>
            </ul>
          </li>
        </ul>
        <div className="d-flex ms-auto">
          <li className="nav-item wishlist">
            <a
              className="nav-link navbar-link me-lg-2 ms-lg-0 ms-3"
              onClick={() => navigate("/wishlist")}
              style={{ cursor: "pointer" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-bag-heart"
                viewBox="0 0 16 16"
                style={{ color: "#5ddec2" }}
              >
                <path
                  fill-rule="evenodd"
                  d="M10.5 3.5a2.5 2.5 0 0 0-5 0V4h5zm1 0V4H15v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4h3.5v-.5a3.5 3.5 0 1 1 7 0M14 14V5H2v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1M8 7.993c1.664-1.711 5.825 1.283 0 5.132-5.825-3.85-1.664-6.843 0-5.132"
                />
              </svg>
            </a>
          </li>
          <li className="nav-item">
            <a
              className="nav-link navbar-link me-lg-4 ms-lg-0 ms-3"
              onClick={() => navigate("/cart")}
              style={{ color: "#9095A1" }}
            >
              My Cart
            </a>
          </li>
          <li className="nav-item dropdown">
            <img
              src="https://via.placeholder.com/40"
              alt="Profile"
              className="rounded-circle dropdown-toggle me-lg-3"
              style={{ cursor: "pointer" }}
              id="profileDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            />
            <ul
              className="dropdown-menu dropdown-menu-end me-2"
              aria-labelledby="navbarDropdownMenuLink"
            >
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => navigate("/tourist-profile2")}
                >
                  View Profile
                </a>
              </li>
              <li>
                <a
                  className="dropdown-item"
                  href="#"
                  onClick={() => navigate("/wishlist")}
                >
                  Change Password
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#" style={{ color: "red" }}>
                  Delete account
                </a>
              </li>
            </ul>
          </li>
        </div>
      </div>
    </nav>
  );
}

export default TouristCustomNavbar;
