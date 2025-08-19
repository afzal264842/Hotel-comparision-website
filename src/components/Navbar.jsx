import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../PRICE-NERDS.png";

const Navbar = ({ isLoggedIn, handleLogout, setShowAuth }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const role = localStorage.getItem("role");

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <img src={logo} alt="Logo" className="logo-img" />
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/trends">Price Trends</Link>
          <Link to="/AI">AI</Link>
          <Link to="/alerts">Alerts</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/funzone">Funzone</Link>
          {role === "admin" && <Link to="/admin">Admin</Link>}
        </div>

        <div className="auth-section">
          {isLoggedIn ? (
            <div className="profile-container">
              <button className="profile-icon" onClick={toggleDropdown}>👤</button>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  <p>Welcome, <strong>{localStorage.getItem("username")}</strong></p>
                  <button className="logout-btn" onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={() => setShowAuth(true)} className="login-btn">Login</button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
