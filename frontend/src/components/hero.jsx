import React, { useState, useEffect } from "react";
import "../App.css";
import homebanner from "../assets/homebanner.jpg";
import { Typewriter } from "react-simple-typewriter";
const Hero = () => {
  const fullText = "Explore Fashion Trends, Sports Updates, Hot News Articles";
  const [doneTyping, setDoneTyping] = useState(false);
  return (
    <section className="hero" style={{ backgroundImage: `url(${homebanner})` }}>
      <div className="hero-overlay">
        <div className="hero-content">
          <h3>Welcome to K.A.R.A Blog</h3>
          <h1 className="type-heading">
            <Typewriter
              words={[fullText]}
              loop={1}
              cursor={false}
              typeSpeed={60}
              deleteSpeed={0}
              delaySpeed={0}
              onDone={() => setDoneTyping(true)}
            />
          </h1>
          <div className="hero-buttons">
            <button className="btn-outline">Read More →</button>
            <button className="btn-video">▶ Watch Video</button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
