import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";
import signup from "../assets/signup.png";
import Navbar from "../components/navbar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { signupUser } from "../slices/authSlice";
export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [contact, setContact] = useState("");
  const [role, setRole] = useState("reader");  
  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePic(file);
      setPreview(URL.createObjectURL(file));
    }
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      await dispatch(
        signupUser({ name, email, password, contact, role, profilePic, })).unwrap();
      toast.success("Account created!");
      navigate("/");
    }
    catch (err) {
      toast.error(err || "Signup failed");
    }
  };
  return (
    <div className="signup-page">
      <Navbar />
      <ToastContainer />
      <div className="signup-wrapper">
        <div className="signup-image-section">
          <img src={signup} alt="Sign Up" className="signup-image" />
        </div>
        <div className="signup-container">
          <form className="signup-form" onSubmit={submitHandler}>
            <h1 className="signup-title">Create Account</h1>
            <p className="signup-subtitle">
              <i>Join us and discover meaningful content</i>
            </p>
            <div className="signup-field">
              <label>Full Name:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="signup-field">
              <label>Email:</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="signup-field">
              <label>Contact:</label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
            </div>
            <div className="signup-field">
              <label>Password:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="signup-field">
              <label>Confirm Password:</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
            <div className="signup-field">
              <label>Profile Picture:</label>
              <input type="file" accept="image/*" onChange={handleImageChange} />
              {preview && (
                <img src={preview} alt="Preview" className="preview-image" />
              )}
            </div>
            <div className="signup-field">
              <label>Sign up as:</label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="reader">Reader</option>
                <option value="publisher">Publisher</option>
              </select>
            </div>
            <button type="submit" className="signup-btn">
              Sign Up
            </button>
            <p className="signup-login-text">
              Already have an account? <Link to="/signin">Sign in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
