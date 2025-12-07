import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, signout } from "../slices/authSlice";
import Navbar from "../components/navbar";
import "../App.css";
import { ToastContainer, toast } from "react-toastify";
import model from "../assets/model.jpg";
import "react-toastify/dist/ReactToastify.css";
export default function Signin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { userInfo, loading, error } = useSelector((state) => state.auth);
  const redirect = new URLSearchParams(location.search).get("redirect") || "/";
  useEffect(() => {
    dispatch(signout());
    setEmail("");
    setPassword("");
  }, [dispatch]);
  const submitHandler = async (e) => {
    e.preventDefault();
    const resultAction = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(resultAction)) {
      const loggedUser = resultAction.payload;
      toast.success(`Welcome ${loggedUser.name}`);
      navigate(redirect);
    } else {
      toast.error(resultAction.payload || "Login failed!");
    }
  };
  return (
    <div className="signin-page">
      <Navbar />
      <ToastContainer />
      <div className="signin-wrapper">
        <div className="signin-image-section">
          <img src={model} alt="Sign In" className="signin-image" />
        </div>
        <div className="signin-container">
          <form className="signin-form" onSubmit={submitHandler}>
            <h1 className="form-title">  Welcome Back</h1>
            <i>
              <p className="form-subtitle">
                Continue exploring insights, stories & ideas
              </p>
            </i>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="off"
            />
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
            />
            <button className="signin-btn" type="submit">
              {loading ? "Signing in..." : "Sign In"}
            </button>
            <p className="register-text">
              New here? <Link to={`/signup?redirect=${redirect}`}>Create your account</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}