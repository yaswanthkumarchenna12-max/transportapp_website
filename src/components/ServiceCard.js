import React from 'react';
import PropTypes from 'prop-types';
import './ServiceCard.css';

// Reusable Component - demonstrates Component API and Props
function ServiceCard({ icon, title, description, price }) {
  return (
    <div className="service-card">
      <div className="service-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="service-price">Starting from ₹{price}</div>
    </div>
  );
}

// Props Validation
ServiceCard.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
};

ServiceCard.defaultProps = {
  price: 100,
};

export default ServiceCard;
