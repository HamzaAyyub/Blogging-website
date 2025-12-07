import React from "react";
import { Link } from "react-router-dom";
import "../App.css";
export default function CategorySection() {
  return (
    <div className="category-wrapper">
      <h2 className="section-title">Categories</h2>
      <div className="category-grid">
        {categories.map((cat) => (
          <Link to={cat.path} key={cat.name} className="category-card"
            style={{ backgroundImage: `url(${cat.img})` }}>
            <div className="category-overlay">
              <h3>{cat.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
