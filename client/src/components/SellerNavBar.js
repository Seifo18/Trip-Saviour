import React from "react";
import { Link } from "react-router-dom";

const SellerNavigationBar = () => {
  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        backgroundColor: "#ffffff",
        zIndex: 1000,
        padding: "10px 20px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      }}
    >
      <div className="container-fluid">
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#sellerNavbar"
          aria-controls="sellerNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="sellerNavbar">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link
                className="nav-link text-secondary"
                to="/adminsellerproduct2"
                style={{ fontSize: "16px" }}
              >
                Seller Dashboard
              </Link>
            </li>
           
            <li className="nav-item">
              <Link
                className="nav-link text-secondary"
                to="/seller-productsales-table"
                style={{ fontSize: "16px" }}
              >
                View Sales
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link text-secondary"
                to="/sellerchange-password"
                style={{ fontSize: "16px" }}
              >
                Change Password
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link text-secondary"
                to="/request-account-deletion"
                style={{ fontSize: "16px" }}
              >
                Request Account Deletion
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default SellerNavigationBar;
