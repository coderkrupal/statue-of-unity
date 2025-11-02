import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate(); // ✅ Fix: Initialize navigate

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="overlay">
          <div className="hero-content">
            <h1>Welcome to Statue of Unity Tourism</h1>
            <p>
              Discover India’s pride — the world’s tallest statue dedicated to
              Sardar Vallabhbhai Patel. Explore, experience, and embrace unity.
            </p>
            <div className="hero-buttons">
              <button
                className="btn-primary"
                onClick={() => navigate("/booking")}
              >
                Book Tickets
              </button>
              <button
                className="btn-secondary"
                onClick={() => navigate("/gallery")}
              >
                View Gallery
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="about-content">
          <h2>About the Statue of Unity</h2>
          <p>
            Standing tall at 182 meters, the Statue of Unity is a tribute to
            India’s Iron Man, Sardar Vallabhbhai Patel. Located on the serene
            banks of the Narmada River, it symbolizes national unity, strength,
            and progress.
          </p>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="highlights">
        <h2>Key Attractions</h2>
        <div className="highlight-grid">
          <div className="highlight-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3039/3039393.png"
              alt="View Point"
            />
            <h3>Viewing Gallery</h3>
            <p>Witness panoramic views from 153 meters above ground.</p>
          </div>

          <div className="highlight-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/619/619034.png"
              alt="Garden"
            />
            <h3>Valley of Flowers</h3>
            <p>Explore 24 acres of lush floral landscapes and gardens.</p>
          </div>

          <div className="highlight-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/906/906175.png"
              alt="Light Show"
            />
            <h3>Light & Sound Show</h3>
            <p>
              Experience a spectacular audio-visual journey of Sardar Patel’s
              life.
            </p>
          </div>

          <div className="highlight-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/992/992700.png"
              alt="Museum"
            />
            <h3>Exhibition Hall</h3>
            <p>
              Learn about India’s unification through interactive displays and
              history exhibits.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience">
        <div className="experience-text">
          <h2>Experience Heritage & Innovation</h2>
          <p>
            The Statue of Unity is not just a monument — it’s an ecosystem of
            culture, architecture, and eco-tourism. From riverfront cycling to
            laser shows, every moment here is a celebration of unity.
          </p>
        </div>
      </section>

      {/* Visitor Info Section */}
      <section className="info">
        <h2>Plan Your Visit</h2>
        <div className="info-grid">
          <div className="info-item">
            <h4>⏰ Timings</h4>
            <p>8:00 AM – 6:00 PM (Closed on Mondays)</p>
          </div>
          <div className="info-item">
            <h4>📍 Location</h4>
            <p>Kevadia, Narmada District, Gujarat, India</p>
          </div>
          <div className="info-item">
            <h4>🎟️ Entry Fee</h4>
            <p>₹150 for Adults | ₹90 for Children</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Statue of Unity Tourism. All rights
          reserved.
        </p>
        <div className="socials">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
        </div>
      </footer>
    </div>
  );
}
