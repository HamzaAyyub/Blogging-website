import React, { useState } from "react";
import "../App.css";
import FashionShopping from "../assets/fashion-shopping.jpg";
import makeupkit from "../assets/makeup-kit.jpg";
const FashionSection = () => {
  const [activeExpertise, setActiveExpertise] = useState("");
  const [expandedArticle, setExpandedArticle] = useState(null);
  const toggleExpertise = (item) => {
    setActiveExpertise(activeExpertise === item ? "" : item);
  };
  const toggleArticle = (index) => {
    setExpandedArticle(expandedArticle === index ? null : index);
  };
  const expertiseItems = [
    {
      title: "Style",
      text: "Discover timeless looks, smart styling tips, and confidence through effortless personal expression.",
    },
    {
      title: "Trending Fashion",
      text: "Learn about this season’s trending fashion and how to incorporate it into your wardrobe.",
    },
    {
      title: "People and Places",
      text: "Explore fashion inspiration from people and places around the world.",
    },
    {
      title: "Before-After",
      text: "See transformational style tips and before-after comparisons.",
    },
  ];

  const articles = [
    {
      img: FashionShopping,
      title: "How To Nail Seasonal Trends Without Overdoing It",
      shortText:
        "Discover timeless pieces that effortlessly elevate any outfit and simplify your everyday styling choices.",
      fullText:
        "Discover timeless pieces that effortlessly elevate any outfit and simplify your everyday styling choices. Learn how to mix and match colors, textures, and accessories to create versatile looks for every season.",
    },
    {
      img: makeupkit,
      title: "5 Wardrobe Essentials Every Woman Should Own",
      shortText:
        "Learn practical tips to seamlessly incorporate this season’s while staying true to your personal style.",
      fullText:
        "Learn practical tips to seamlessly incorporate this season’s hottest trends while staying true to your personal style. From versatile basics to statement pieces, these essentials help you build a functional and stylish wardrobe.",
    },
  ];

  return (
    <div className="fashion-section">
      <div className="expertise">
        <h2>Area Of Expertise</h2>
        <ul>
          {expertiseItems.map((item) => (
            <li key={item.title} onClick={() => toggleExpertise(item.title)}>
              <div
                className={`dropdown-title ${activeExpertise === item.title ? "active" : ""
                  }`}
              >
                {item.title} <span className="arrow">▸</span>
              </div>
              {activeExpertise === item.title && (
                <p className="dropdown-text">{item.text}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="articles">
        {articles.map((article, index) => (
          <div className="article" key={index}>
            <img src={article.img} alt={article.title} />
            <h3>{article.title}</h3>
            <p>
              {expandedArticle === index ? article.fullText : article.shortText}
            </p>
            <button onClick={() => toggleArticle(index)}>
              {expandedArticle === index ? "Read Less ←" : "Read More →"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default FashionSection;
