import React from 'react';
import PropTypes from 'prop-types';
import './Booking.css';

// Class Component - demonstrates Component API, Constructors, State, Props
class Booking extends React.Component {
  constructor(props) {
    super(props);
    // State initialization in constructor
    this.state = {
      from: '',
      to: '',
      date: '',
      passengers: 1,
      type: 'Bus',
      submitted: false,
      error: '',
    };
    // Binding methods
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value, error: '' });
  }

  handleSubmit(e) {
    e.preventDefault();
    const { from, to, date, passengers, type } = this.state;

    if (!from || !to || !date) {
      this.setState({ error: '⚠️ Please fill all required fields.' });
      return;
    }

    if (from.toLowerCase() === to.toLowerCase()) {
      this.setState({ error: '⚠️ Origin and destination cannot be same.' });
      return;
    }

    const booking = { from, to, date, passengers, type, status: 'Confirmed' };
    this.props.onAddBooking(booking); // Pass data to parent via Props

    this.setState({
      from: '', to: '', date: '', passengers: 1, type: 'Bus',
      submitted: true, error: '',
    });

    setTimeout(() => this.setState({ submitted: false }), 4000);
  }

  render() {
    const { from, to, date, passengers, type, submitted, error } = this.state;
    const { bookings } = this.props; // Receiving Props from parent

    return (
      <div className="booking-page">
        <div className="booking-hero">
          <h1>📋 Book Your Ride</h1>
          <p>Fill in the details to book your transport</p>
        </div>

        <div className="booking-container">
          <div className="booking-form-section">
            <h2>New Booking</h2>

            {submitted && (
              <div className="success-msg">
                ✅ Booking confirmed! Check your bookings below.
              </div>
            )}
            {error && <div className="error-msg">{error}</div>}

            <form onSubmit={this.handleSubmit} className="booking-form">
              <div className="form-row">
                <div className="form-group">
                  <label>From *</label>
                  <input
                    type="text"
                    name="from"
                    value={from}
                    onChange={this.handleChange}
                    placeholder="e.g. Chennai"
                  />
                </div>
                <div className="form-group">
                  <label>To *</label>
                  <input
                    type="text"
                    name="to"
                    value={to}
                    onChange={this.handleChange}
                    placeholder="e.g. Bangalore"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Travel Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={date}
                    onChange={this.handleChange}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="form-group">
                  <label>Passengers</label>
                  <input
                    type="number"
                    name="passengers"
                    value={passengers}
                    onChange={this.handleChange}
                    min="1"
                    max="50"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Transport Type</label>
                <select name="type" value={type} onChange={this.handleChange}>
                  <option value="Bus">🚌 Bus</option>
                  <option value="Cab">🚗 Cab</option>
                  <option value="Train">🚂 Train</option>
                  <option value="Auto">🛺 Auto Rickshaw</option>
                </select>
              </div>

              <button type="submit" className="book-btn">
                Confirm Booking
              </button>
            </form>
          </div>

          {/* Booking List - receives bookings via Props */}
          <div className="bookings-list-section">
            <h2>My Bookings ({bookings.length})</h2>
            {bookings.length === 0 ? (
              <p className="no-bookings">No bookings yet. Book your first ride!</p>
            ) : (
              <div className="bookings-list">
                {bookings.map((b) => (
                  <div key={b.id} className="booking-card">
                    <div className="booking-route">
                      {b.from} → {b.to}
                    </div>
                    <div className="booking-details">
                      <span>📅 {b.date}</span>
                      <span>👥 {b.passengers} pax</span>
                      <span>{b.type === 'Bus' ? '🚌' : b.type === 'Cab' ? '🚗' : b.type === 'Train' ? '🚂' : '🛺'} {b.type}</span>
                    </div>
                    <div className="booking-status confirmed">✅ {b.status}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

// Props Validation
Booking.propTypes = {
  onAddBooking: PropTypes.func.isRequired,
  bookings: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      from: PropTypes.string,
      to: PropTypes.string,
      date: PropTypes.string,
      passengers: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      type: PropTypes.string,
      status: PropTypes.string,
    })
  ).isRequired,
};

export default Booking;
