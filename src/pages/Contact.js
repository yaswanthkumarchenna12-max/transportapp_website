import React, { useState, useReducer } from 'react';
import './Contact.css';

// Reducer function - demonstrates useReducer Hook
function formReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return { ...state, [action.field]: action.value };
    case 'RESET':
      return { name: '', email: '', phone: '', subject: '', message: '' };
    default:
      return state;
  }
}

// Functional Component demonstrating useState and useReducer Hooks
function Contact() {
  // useReducer Hook for form state
  const [formState, dispatch] = useReducer(formReducer, {
    name: '', email: '', phone: '', subject: '', message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    dispatch({ type: 'UPDATE_FIELD', field: e.target.name, value: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formState;

    if (!name || !email || !message) {
      setError('⚠️ Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('⚠️ Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
    dispatch({ type: 'RESET' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactInfo = [
    { icon: '📞', label: 'Phone', value: '+91-9876543210' },
    { icon: '✉️', label: 'Email', value: 'support@transporthub.in' },
    { icon: '📍', label: 'Address', value: '45, Anna Salai, Chennai - 600002' },
    { icon: '🕐', label: 'Support Hours', value: 'Mon–Sat, 8 AM – 8 PM' },
  ];

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>📬 Contact Us</h1>
        <p>We're here to help — reach out anytime</p>
      </div>

      <div className="contact-container">
        {/* Contact Info Cards */}
        <div className="contact-info">
          <h2>Get In Touch</h2>
          {contactInfo.map((info) => (
            <div key={info.label} className="info-card">
              <div className="info-icon">{info.icon}</div>
              <div>
                <div className="info-label">{info.label}</div>
                <div className="info-value">{info.value}</div>
              </div>
            </div>
          ))}

          <div className="social-links">
            <h3>Follow Us</h3>
            <div className="social-icons">
              <span title="Facebook">📘</span>
              <span title="Twitter">🐦</span>
              <span title="Instagram">📸</span>
              <span title="YouTube">▶️</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-section">
          <h2>Send a Message</h2>

          {submitted && (
            <div className="success-msg">
              ✅ Message sent successfully! We'll reply within 24 hours.
            </div>
          )}
          {error && <div className="error-msg">{error}</div>}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formState.phone}
                  onChange={handleChange}
                  placeholder="+91-XXXXXXXXXX"
                />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <select name="subject" value={formState.subject} onChange={handleChange}>
                  <option value="">Select a topic</option>
                  <option value="Booking Issue">Booking Issue</option>
                  <option value="Refund Request">Refund Request</option>
                  <option value="Driver Complaint">Driver Complaint</option>
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Message *</label>
              <textarea
                name="message"
                value={formState.message}
                onChange={handleChange}
                rows={5}
                placeholder="Describe your issue or question..."
              />
            </div>

            <button type="submit" className="submit-btn">
              Send Message 📤
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
