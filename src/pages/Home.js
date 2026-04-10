import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import './Home.css';

// Functional component using Hooks - demonstrates Hooks (useState, useEffect, useNavigate)
function Home({ bookingCount }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [stats, setStats] = useState({ rides: 0, cities: 0, drivers: 0 });
  const navigate = useNavigate();

  const slides = [
    { bg: '#1a73e8', title: 'Travel Anywhere in India 🚌', sub: 'Book buses, trains & cabs easily' },
    { bg: '#0d47a1', title: 'Fast & Reliable Rides 🚗', sub: 'On-time guarantee across 500+ cities' },
    { bg: '#1565c0', title: 'Safe & Affordable 🛡️', sub: 'Best prices with top-rated drivers' },
  ];

  // useEffect Hook - runs on mount
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval); // Cleanup
  }, []);

  // useEffect for animated stats counter
  useEffect(() => {
    const targets = { rides: 50000, cities: 500, drivers: 8000 };
    const steps = 50;
    let count = 0;
    const timer = setInterval(() => {
      count++;
      setStats({
        rides: Math.floor((targets.rides / steps) * count),
        cities: Math.floor((targets.cities / steps) * count),
        drivers: Math.floor((targets.drivers / steps) * count),
      });
      if (count >= steps) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <div className="hero" style={{ background: slides[currentSlide].bg }}>
        <h1>{slides[currentSlide].title}</h1>
        <p>{slides[currentSlide].sub}</p>
        {bookingCount > 0 && (
          <div className="booking-badge">
            ✅ You have {bookingCount} active booking{bookingCount > 1 ? 's' : ''}!
          </div>
        )}
        <div className="hero-btns">
          <button className="btn-primary" onClick={() => navigate('/booking')}>
            Book Now
          </button>
          <button className="btn-secondary" onClick={() => navigate('/services')}>
            Our Services
          </button>
        </div>
        <div className="slide-dots">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(i)}
            />
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="stat-item">
          <h2>{stats.rides.toLocaleString()}+</h2>
          <p>Happy Rides</p>
        </div>
        <div className="stat-item">
          <h2>{stats.cities}+</h2>
          <p>Cities Covered</p>
        </div>
        <div className="stat-item">
          <h2>{stats.drivers.toLocaleString()}+</h2>
          <p>Verified Drivers</p>
        </div>
      </div>

      {/* Features */}
      <div className="features-section">
        <h2>Why Choose TransportHub?</h2>
        <div className="features-grid">
          {[
            { icon: '⚡', title: 'Instant Booking', desc: 'Book your ride in under 60 seconds' },
            { icon: '📍', title: 'Live Tracking', desc: 'Track your vehicle in real-time' },
            { icon: '💳', title: 'Easy Payments', desc: 'Multiple secure payment options' },
            { icon: '🛡️', title: 'Safety First', desc: 'Background-verified drivers' },
          ].map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Props Validation
Home.propTypes = {
  bookingCount: PropTypes.number.isRequired,
};

export default Home;
