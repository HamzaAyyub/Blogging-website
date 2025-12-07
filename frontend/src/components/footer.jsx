import React from 'react';
import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li style={{ marginLeft: "8px" }}><Link to="/about">About Us</Link></li>
              <li style={{ marginLeft: "-5px" }}><Link to="/services">Our Services</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Get Help</h4>
            <ul>
              <li style={{ marginLeft: "18px" }}><Link to="/faq">FAQ</Link></li>
              <li style={{ marginLeft: "-14px" }}><Link to="/payment">Payment Options</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 >Blog Categories</h4>
            <ul>
              <li style={{ marginLeft: "32px" }}><Link to="/products/clothes">Fashion</Link></li>
              <li style={{ marginLeft: "34px" }}><Link to="/products/electronics">Sports</Link></li>
              <li style={{ marginLeft: "36px" }}><Link to="/products/electronics">News</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 style={{ marginLeft: "65px" }}>Follow Us</h4>
            <div className="social-links" >
              <a href="https://facebook.com" target="_blank"><i className="fab fa-facebook-f"></i></a>
              <a href="https://twitter.com" target="_blank"><i className="fab fa-twitter"></i></a>
              <a href="https://instagram.com" target="_blank"><i className="fab fa-instagram"></i></a>
              <a href="https://linkedin.com" target="_blank"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}