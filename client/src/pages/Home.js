import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaShoppingBag, FaShieldAlt, FaRocket, FaStar } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover Amazing Products
            <span className="highlight"> Just For You</span>
          </h1>
          <p className="hero-description">
            Welcome to ProductHub - your one-stop destination for quality products. 
            Browse through our curated collection and find exactly what you need.
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary btn-large">
              Explore Products <FaArrowRight />
            </Link>
            <Link to="/register" className="btn btn-secondary btn-large">
              Get Started
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-card">
            <FaShoppingBag className="hero-icon" />
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose ProductHub?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <FaShieldAlt />
              </div>
              <h3>Secure & Trusted</h3>
              <p>Your data and transactions are protected with industry-leading security measures.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FaRocket />
              </div>
              <h3>Fast Delivery</h3>
              <p>Quick and reliable shipping to get your products to you as soon as possible.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FaStar />
              </div>
              <h3>Quality Guaranteed</h3>
              <p>Every product is carefully vetted to ensure you receive only the best quality items.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Shopping?</h2>
            <p>Join thousands of satisfied customers and discover your next favorite product.</p>
            <Link to="/products" className="btn btn-primary btn-large">
              Browse Products Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

