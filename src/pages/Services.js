import React, { useState } from 'react';
import ServiceCard from '../components/ServiceCard';
import './Services.css';

// Functional component with useState Hook
function Services() {
  const [filter, setFilter] = useState('All');

  const services = [
    { icon: '🚌', title: 'City Bus', description: 'Comfortable AC and non-AC city buses running every 15 minutes across major routes.', price: 20, category: 'Bus' },
    { icon: '🚎', title: 'Express Bus', description: 'Long-distance express buses connecting major cities with reclining seats.', price: 350, category: 'Bus' },
    { icon: '🚗', title: 'Cab Booking', description: 'Private cab service with air-conditioning and professional drivers 24/7.', price: 80, category: 'Cab' },
    { icon: '🚙', title: 'Shared Cab', description: 'Affordable shared cab service on popular inter-city routes.', price: 150, category: 'Cab' },
    { icon: '🚂', title: 'Train Tickets', description: 'Book train tickets for all classes across Indian Railways network.', price: 50, category: 'Train' },
    { icon: '🚐', title: 'Mini Bus Charter', description: 'Charter a mini bus for group travel — weddings, tours, corporate events.', price: 2000, category: 'Bus' },
    { icon: '🛺', title: 'Auto Rickshaw', description: 'Quick and affordable last-mile connectivity in urban areas.', price: 30, category: 'Cab' },
    { icon: '✈️', title: 'Airport Transfer', description: 'Reliable airport pickup and drop service with flight tracking.', price: 500, category: 'Cab' },
  ];

  const categories = ['All', 'Bus', 'Cab', 'Train'];
  const filtered = filter === 'All' ? services : services.filter((s) => s.category === filter);

  return (
    <div className="services-page">
      <div className="services-hero">
        <h1>Our Transport Services</h1>
        <p>Choose from a wide range of transport options across India</p>
      </div>

      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="services-grid">
        {filtered.map((service) => (
          <ServiceCard
            key={service.title}
            icon={service.icon}
            title={service.title}
            description={service.description}
            price={service.price}
          />
        ))}
      </div>
    </div>
  );
}

export default Services;
