import React from "react";
import "../App.css";
import model from "../assets/model.jpg";
export default function StyleSection() {
  return (
    <section className="style-section">
      <div className="style-container">
        <p className="style-small-heading">Great Style For Everyone</p>
        <h1 className="style-main-heading">
          I Love To Help People Feel Great <br /> About How They Look.
        </h1>
        <div className="style-content-box">
          <div className="style-image-wrapper">
            <img
              src={model}
              className="style-image"
              alt="fashion"
            />
          </div>
          <div className="style-text-box">
            <h2>Discover Your Personal Style And The Confidence That Comes With It.</h2>
            <p>
              Fashion isn’t just about what you wear — it’s how you express who you are.
              Explore tips, trends, and timeless looks that help you feel confident in your
              own skin every single day.
            </p>
            <button className="style-read-btn">Read More →</button>
          </div>
        </div>
      </div>
    </section>
  );
}
