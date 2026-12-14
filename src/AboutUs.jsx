import React from "react";
import { Link } from "react-router-dom";
import "./AboutUs.css";

function AboutUs() {
  return (
    <div className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-badge">❤️ WELCOME TO YUMM!!</span>
          <h1>
            We Make Food <span>More Delicious!</span>
          </h1>
          <p>
            Bringing happiness to your table, one delicious meal at a time.
            Discover pure veg classics, spicy non-veg feasts, and trending Korean flavors.
          </p>
          <Link to="/" className="about-primary-btn">
            Explore Our Food →
          </Link>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900"
            alt="Fresh delicious food"
          />
        </div>
      </section>

      {/* STORY */}
      <section className="about-story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900"
            alt="Freshly prepared meal"
          />
        </div>

        <div className="story-content">
          <span>OUR STORY</span>
          <h2>Food is not just food. It's happiness!</h2>
          <p>
            We started Yumm!! with one simple idea: make delicious, hygienic food
            accessible and fast for everyone.
          </p>
          <p>
            Whether you love traditional vegetarian dishes, spicy non-vegetarian
            favorites, or trending Korean street food, Yumm!! delivers hot meals
            straight to your door.
          </p>
        </div>
      </section>

      {/* MISSION, VISION & VALUES */}
      <section className="about-purpose">
        <div className="purpose-card">
          <div className="purpose-icon">🎯</div>
          <h3>Our Mission</h3>
          <p>
            To make great food easy to discover and enjoy through a simple,
            fast, and delightful ordering experience.
          </p>
        </div>

        <div className="purpose-card">
          <div className="purpose-icon">🌟</div>
          <h3>Our Vision</h3>
          <p>
            To become your favorite food destination for exploring diverse
            cuisines and authentic local kitchens.
          </p>
        </div>

        <div className="purpose-card">
          <div className="purpose-icon">❤️</div>
          <h3>Our Values</h3>
          <p>
            Fresh ingredients, hygienic preparation, fast delivery, and
            bringing people together through great meals.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us">
        <div className="why-heading">
          <span>WHY YUMM!!?</span>
          <h2>What Makes Us Special?</h2>
        </div>

        <div className="why-grid">
          <div className="why-card">
            <span>🥗</span>
            <h3>Curated Variety</h3>
            <p>Pure Veg, Non-Veg, and Korean specialties in one place.</p>
          </div>

          <div className="why-card">
            <span>✨</span>
            <h3>Quality First</h3>
            <p>Verified kitchens using fresh, high-grade ingredients.</p>
          </div>

          <div className="why-card">
            <span>🛵</span>
            <h3>30-Min Delivery</h3>
            <p>Hot and fresh meals delivered right on schedule.</p>
          </div>

          <div className="why-card">
            <span>😊</span>
            <h3>Happy Customers</h3>
            <p>Rated 4.8 ★ across thousands of daily orders.</p>
          </div>
        </div>
      </section>

      {/* SIMPLE FOOTER */}
      <footer className="about-footer">
        <h2>
          Yumm<span>!!</span>
        </h2>
        <p>Good food. Great mood. Delivered.</p>
        <p className="about-copy">© 2026 Yumm!! All rights reserved.</p>
      </footer>
    </div>
  );
}

export default AboutUs;