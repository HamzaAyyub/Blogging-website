import React, { useState, useRef, useEffect } from "react";
import "../App.css";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { signout } from "../slices/authSlice";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);
    const token = useSelector((state) => state.auth.token);
  const hasSavedPosts = wishlistItems && wishlistItems.length > 0;
  const toggleDropdown = () => setShowDropdown(!showDropdown);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const handleSignout = () => {
    dispatch(signout());
    setShowDropdown(false);
    navigate("/signin");
  };
<div
  style={{
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 28,
    height: 28,
    borderRadius: "50%",
    background: hasSavedPosts ? "rgba(255,0,0,0.1)" : "#f0f0f0", 
    marginLeft: 10,
    transition: "background 0.3s",
  }}
  onClick={() => {
    if (!token) {
      toast.warning("Please login to see wishlist");
      navigate("/signin");
    } else {
      navigate("/wishlist/screen");
    }
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = "rgba(255,0,0,0.2)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = hasSavedPosts ? "rgba(255,0,0,0.1)" : "#f0f0f0";
  }}
>
  <i
    className={hasSavedPosts ? "fas fa-heart" : "far fa-heart"}
    style={{
      color: hasSavedPosts ? "red" : "#555", 
      fontSize: 18,
      transition: "color 0.3s",
    }}
  ></i>
</div>
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">
          <img src={logo} alt="Logo" className="logo-img" />
        </Link>
      </div>
      <div className="nav-right">
        <ul className="nav-links">
          <li>Home</li>
          <li>Blog</li>
        </ul>
        <div
          className="social-icons"
          ref={dropdownRef}
          style={{ position: "relative" }}
        >          
        {userInfo?.profilePic ? (
            <img
              src={`http://localhost:3000/images/${userInfo.profilePic}`}
              alt={userInfo.name}
              className="user-icon-img"
              onClick={toggleDropdown}
            />
          ) : (
            <i
              className="fas fa-user-circle user-icon"
              onClick={toggleDropdown}
            ></i>
          )}
          <i
            className={hasSavedPosts ? "fas fa-heart" : "far fa-heart"}
            style={{
              cursor: "pointer",
              marginLeft: 10,
              color: hasSavedPosts ? "red" : "#fff",
              fontSize: 20,
            }}
            onClick={() => {
              if (!token) {
                toast.warning("Please login to see wishlist");
                navigate("/signin");
              } else {
                navigate("/wishlist/screen");
              }
            }}          
            ></i>
          {showDropdown && (
            <div className="dropdown-box">
              {userInfo ? (
                <>
                  <span className="dropdown-user">{userInfo.name}</span>
                  {userInfo.role === "user" && (
                    <Link
                      to="/reader/dashboard"
                      className="dropdown-link"
                      onClick={() => setShowDropdown(false)}
                    >
                      Reader Dashboard
                    </Link>
                  )}
                  {userInfo.role === "publisher" && (
                    <Link
                      to="/publisher/dashboard"
                      className="dropdown-link"
                      onClick={() => setShowDropdown(false)}
                    >
                      Dashboard
                    </Link>
                  )}
                  {userInfo.role === "admin" && (
                    <Link
                      to="/admin/dashboard"
                      className="dropdown-link"
                      onClick={() => setShowDropdown(false)}
                    >
                      Admin Panel
                    </Link>
                  )}
                  <Link
                    to={`/profile/${userInfo._id}`}
                    className="dropdown-link"
                    onClick={() => setShowDropdown(false)}
                  >
                    Profile
                  </Link>
                  <button className="signout-btn" onClick={handleSignout}>
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/signin"
                    className="dropdown-link"
                    onClick={() => setShowDropdown(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="dropdown-link"
                    onClick={() => setShowDropdown(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
