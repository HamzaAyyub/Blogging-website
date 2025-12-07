import React from "react";
import "../App.css";
import img1 from "../assets/model-1.jpg";
import img2 from "../assets/model-2.jpg";
import img3 from "../assets/model-3.jpg";
import img4 from "../assets/model-4.jpg";
export default function FashionServices() {
  return (
    <section className="services-section">
      <div className="services-container">
        <p className="services-subheading">What I Offer</p>
        <h2 className="services-heading">
          Personalized Fashion Services <br /> To Help You Define Your Style.
        </h2>
        <div className="services-images">
          <img src={img1} alt="Style 1" />
          <img src={img2} alt="Style 2" />
          <img src={img3} alt="Style 3" />
          <img src={img4} alt="Style 4" />
        </div>
        <div className="services-features">
          <div className="feature">
            <h3 className="feature-title"><span>01</span>  Style Coaching</h3>
            <p>Get one-on-one guidance to uncover your unique style and build confidence.</p>
          </div>
          <div className="feature">
            <h3 className="feature-title"><span>02</span>Wardrobe Edit</h3>
            <p>Refresh your closet by keeping what works and curating pieces that inspire.</p>
          </div>
          <div className="feature">
            <h3 className="feature-title"><span>03</span>Outfit Planning</h3>
            <p>Create effortless, coordinated looks for every occasion — from casual to chic.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
