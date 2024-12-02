import React from "react";
import { useNavigate } from "react-router-dom";

function AdvertiserNavbar() {
  const navigate = useNavigate();

  return (
    <nav className="container-fluid navbar navbar-expand-lg navbar-light bg-white mb-5">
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
      <div
        className="collapse navbar-collapse ms-1 mb-lg-0 mb-4 mt-lg-0 mt-4"
        id="navbarNav"
      >
        <ul className="navbar-nav fs-5 ms-0">
          <li className="nav-item">
            <a className="nav-link navbar-link me-lg-4 ms-lg-0 ms-3" style={{color: '#9095A1'}}>Home</a>
          </li>
          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle me-lg-4"
              style={{color: '#9095A1'}}
              href="#"
              id="navbarDropdownMenuLink"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Activity
            </a>
            <ul
              className="dropdown-menu"
              aria-labelledby="navbarDropdownMenuLink"
            >
              <li>
                <a className="dropdown-item" style={{ cursor: "pointer" }}  onClick={() => navigate("/activities-view")}>
                  My Activities
                </a>
              </li>
              <li>
                <button className="dropdown-item" style={{ cursor: "pointer" }} onClick={() => navigate("/advertiser-create-activity")}>
                  Create Activity
                </button>
              </li>
            </ul>
          </li>
          </ul>
        <div className="d-flex ms-auto">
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
                <a className="dropdown-item" onClick={() => navigate("/advertiser-finalprofile")}>
                  View Profile
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#" onClick={() => navigate("/wishlist")}>
                  Change Password
                </a>
              </li>
              <li>
                <a className="dropdown-item" onClick={() => navigate("/delete-reqs")} style={{ color: "red" }} >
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
export default AdvertiserNavbar;
