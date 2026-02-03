import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

import "../styles/Home.css";

function Home() {

  return (

    <div>


      {/* ================= HERO ================= */}

      <section className="hero-main">

        <div className="hero-left">

          <span className="hero-badge">
            🚀 India’s Trusted Learning Platform
          </span>

          <h1>
            Learn From <span>Experts</span> <br />
            Anytime. Anywhere.
          </h1>

          <p>
            MentorMesh helps students connect with certified teachers,
            book live sessions, and improve academic performance
            through structured digital learning.
          </p>

          <div className="hero-actions">

            <Link to="/register" className="btn-primary">
              Get Started
            </Link>

            <Link to="/login" className="btn-outline">
              Login
            </Link>

          </div>

        </div>


        <div className="hero-right">

          <div className="hero-image-box">

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="Online Education"
            />

          </div>

        </div>

      </section>


      {/* ================= TRUST ================= */}

      <section className="trust-section">

        <div>

          <h3>15K+</h3>
          <p>Students</p>

        </div>

        <div>

          <h3>700+</h3>
          <p>Teachers</p>

        </div>

        <div>

          <h3>25K+</h3>
          <p>Sessions</p>

        </div>

        <div>

          <h3>4.9★</h3>
          <p>Rating</p>

        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section className="about-section">

        <div className="about-text">

          <h2>Why MentorMesh?</h2>

          <p>
            We believe quality education should be accessible to everyone.
            MentorMesh combines technology with expert teaching to create
            a powerful learning ecosystem for students and educators.
          </p>

          <ul>

            <li>✔ Verified Teachers</li>
            <li>✔ Smart Scheduling</li>
            <li>✔ Secure Platform</li>
            <li>✔ Performance Tracking</li>

          </ul>

        </div>


        <div className="about-image">
<img
  src="https://imgs.search.brave.com/hQmAZJyhgNCyje14bYl3D7dUcAH9ygW3XhsRXe-I6f8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9pbWFnZS1w/aG90by9lbGVhcm5p/bmctdGVjaG5vbG9n/eS13ZWJpbmFyLW9u/bGluZS1lZHVjYXRp/b24tMjYwbnctMjMy/NDQ0OTU5Ny5qcGc"
  alt="Online Education"
/>


        </div>

      </section>


      {/* ================= FEATURES ================= */}

      <section className="feature-section">

        <h2>Powerful Features</h2>


        <div className="feature-grid">


          <div className="feature-card">

            <h3>Live Booking</h3>

            <p>
              Book teachers instantly based on availability.
            </p>

          </div>


          <div className="feature-card">

            <h3>Teacher Profiles</h3>

            <p>
              View experience, subjects, and ratings.
            </p>

          </div>


          <div className="feature-card">

            <h3>Reviews & Ratings</h3>

            <p>
              Transparent feedback system.
            </p>

          </div>


          <div className="feature-card">

            <h3>Admin Control</h3>

            <p>
              Verified teachers and moderated content.
            </p>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="cta-section">

        <h2>Start Your Learning Journey Today</h2>

        <p>
          Join thousands of students and teachers using MentorMesh
          to achieve academic excellence.
        </p>

        <Link to="/register" className="btn-primary big">
          Join Now
        </Link>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        © 2026 MentorMesh | Built with ❤️ for Education

      </footer>

    </div>
  );
}

export default Home;
