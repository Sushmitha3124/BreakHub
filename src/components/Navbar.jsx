import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMicrophone } from "react-icons/fa";
import "./Navbar.css";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

// Icons / Images
import homeImg from "../assets/bread-home.jpg";
import loginImg from "../assets/bread-login.png";
import aboutImg from "../assets/bread-about.png";
import contactImg from "../assets/bread-contact.png";
import profileImg from "../assets/profile.png";

const Navbar = () => {
  const { logout, isAuthenticated } = useAuth();
  const { getCartCount } = useCart();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const cartCount = getCartCount();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/");
  };

  const handleProfileClick = () => {
    navigate("/profile");
    setDropdownOpen(false);
  };

  const handleAddressClick = () => {
    // Navigate to address page or show address modal
    alert("Address functionality will be implemented");
    setDropdownOpen(false);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  // Close dropdown when clicking anywhere
  useEffect(() => {
    const handleClickOutside = () => {
      if (dropdownOpen) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Left: Mic + Logo */}
        <div className={`nav-brand ${!isAuthenticated ? "not-logged-in" : ""}`}>
          <button
            type="button"
            className="nav-mic-btn"
            title="Voice assistant"
            onClick={() => {
              // This just visually indicates voice is available;
              // actual listening happens from the bottom-right button.
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <FaMicrophone />
          </button>

          <h1 className="nav-logo-text">BakeHub</h1>
        </div>

        {/* Menu */}
        <ul className="nav-menu">
          <li className="nav-item">
            <a href="/" className="nav-link">
              <img src={homeImg} alt="Home" className="nav-icon" />
              Home
            </a>
          </li>

          <li className="nav-item">
            <a href="/about" className="nav-link">
              <img src={aboutImg} alt="About" className="nav-icon" />
              About
            </a>
          </li>

          <li className="nav-item">
            <a href="/contact" className="nav-link">
              <img src={contactImg} alt="Contact" className="nav-icon" />
              Contact
            </a>
          </li>

          {isAuthenticated ? (
            <li className="nav-item profile-dropdown">
              <a
                href="#"
                className="nav-link profile-link"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleDropdown();
                }}
              >
                <div className="profile-image-wrapper">
                  <img
                    src={profileImg}
                    alt="Profile"
                    className="profile-icon-img"
                  />
                </div>
              </a>

              {dropdownOpen && (
                <ul className="profile-dropdown-menu">
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={handleProfileClick}
                    >
                      🧑 Profile
                    </button>
                  </li>
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={handleAddressClick}
                    >
                      📍 Address
                    </button>
                  </li>
                  <li>
                    <button
                      className="dropdown-item logout-button"
                      onClick={handleLogout}
                    >
                      🔐 Logout
                    </button>
                  </li>
                </ul>
              )}
            </li>
          ) : (
            <li className="nav-item">
              <a href="/login" className="nav-link">
                <img src={loginImg} alt="Login" className="nav-icon" />
                Login
              </a>
            </li>
          )}

          {/* Cart always shown for manual access */}
          <li className="nav-item cart-item">
            <button
              onClick={() => navigate("/cart")}
              className="nav-link cart-link"
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <span className="cart-icon">🛒</span>
              {cartCount > 0 && (
                <span className="cart-count">{cartCount}</span>
              )}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;