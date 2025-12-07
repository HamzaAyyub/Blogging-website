import React, { useEffect, useState } from "react";
import Navbar from "../components/navbar";
import "../App.css";
import { ToastContainer, toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile, deleteAccount, loadUser } from "../slices/profileSlice";
import update from "../assets/update.png";
export default function ProfileScreen() {
  const { user, loading } = useSelector((state) => state.profile);
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [bio, setBio] = useState("");
  const [password, setPassword] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState("");
  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);
  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setContact(user.contact || "");
      setBio(user.bio || "");
      setPreview(`http://localhost:3000/images/${user.profilePic}`);
    }
  }, [user]);
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePic(file);
      setPreview(URL.createObjectURL(file));
    }
  };
  const submitHandler = (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("name", name);
    form.append("email", email);
    form.append("contact", contact);
    form.append("bio", bio);
    if (password) form.append("password", password);
    if (profilePic) form.append("profilePic", profilePic);
    dispatch(updateProfile(form))
      .unwrap()
      .then(() => toast.success("Profile updated!"))
      .catch((err) => toast.error(err));
  };
  const deleteHandler = () => {
    if (window.confirm("Are you sure? This cannot be undone.")) {
      dispatch(deleteAccount())
        .unwrap()
        .then(() => {
          toast.success("Account deleted");
          setTimeout(() => {
            window.location.href = "/signup";
          }, 1500);
        })
        .catch((err) => toast.error(err));
    }
  };
  return (
    <div className="signup-page">
      <Navbar />
      <ToastContainer />
      <div className="signup-wrapper">
        <div className="signup-image-section">
          <img
            src={update}
            alt="profile"
            style={{
              objectFit: "cover",
              display: "block",
              width: "400px",
              height: "610px",
            }}
          />
        </div>
        <div className="signup-container">
          <form className="signup-form" onSubmit={submitHandler}>
            <div style={{ padding: "2rem", textAlign: "center" }}>
              <h1
                style={{
                  fontSize: "2rem",
                  fontWeight: "700",
                  color: "#1a1a1a",
                  marginBottom: "0.5rem",
                }}
              >
                Profile
              </h1>
              <p
                style={{
                  fontSize: "1.2rem",
                  fontStyle: "italic",
                  color: "#777",
                  marginTop: "0",
                }}>
                Edit your details
              </p>
            </div>
            <div className="signup-field">
              <label>Name:</label>
              <input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="signup-field">
              <label>Email:</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="signup-field">
              <label>Contact:</label>
              <input value={contact} onChange={(e) => setContact(e.target.value)} />
            </div>
            <div className="signup-field">
              <label>New Password:</label>
              <input
                type="password"
                placeholder="leave empty to keep same"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="signup-field">
              <label>Profile Picture:</label>
              <input type="file" accept="image/*" onChange={handleImage} />
            </div>
            <button type="submit" className="signup-btn" disabled={loading}>
              {loading ? "Updating..." : "Update"}
            </button>
            <button
              type="button"
              className="signup-btn"
              style={{ backgroundColor: "red", marginTop: "1rem" }}
              onClick={deleteHandler} >
              Delete Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
