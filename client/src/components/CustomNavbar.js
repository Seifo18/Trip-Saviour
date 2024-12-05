import React from "react";
import logo from "../images/logo.jpg";

function CustomNavbar({ handleSignup, handleLogin }) {
return (
    <nav className="container-fluid shadow-sm navbar navbar-expand-lg navbar-light bg-white">
            <a className="navbar-brand ms- fs-3" href="/" style={{color: '#9095A1'}}>
                    <img  alt="Logo" className="logo"/>
            </a>
            <button className="navbar-toggler me-3" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse ms-1 mb-lg-0 mb-4 mt-lg-0 mt-4" id="navbarNav">
                    <ul className="navbar-nav ms-0" style={{fontSize: '18px'}}>
                            <li className="nav-item">
                                    <a className="nav-link navbar-link me-lg-4 ms-lg-0 ms-3" >Home</a>
                            </li>
                            <li className="nav-item">
                            <a className="nav-link navbar-link me-lg-4 ms-lg-0 ms-3" href="#intro-section" >Itineraries</a>
                            </li>
                            <li className="nav-item">
                                    <a className="nav-link navbar-link me-lg-4 ms-lg-0 ms-3"  href="#activities-section" >Activities</a>
                            </li>
                            <li className="nav-item">
                                    <a className="nav-link navbar-link me-lg-3 ms-lg-0 ms-3"  href="#historical-section" >Historical Places</a>
                            </li>
                    </ul>
                    <div className="d-flex ms-auto">
                            <button className="btn-navbar btn-more rounded-2 me-3 px-4 py-2 mt-2 mt-lg-0" onClick={handleLogin}>Login</button>
                            <button className="btn-navbar btn-login rounded-2 me-3 px-4 py-2 mt-2 mt-lg-0" onClick={handleSignup}>Sign Up</button>
                    </div>
            </div>
    </nav>
);
}
export default CustomNavbar;