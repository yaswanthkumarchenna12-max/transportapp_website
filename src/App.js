import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Booking from './pages/Booking';
import Tracking from './pages/Tracking';
import Contact from './pages/Contact';
import './App.css';

// Root App Component - demonstrates React Components, JSX, State, Routing
class App extends React.Component {
  constructor(props) {
    super(props);
    // Constructor with initial state - demonstrates Component API & Constructors
    this.state = {
      bookings: [],
      theme: 'light',
    };
    this.addBooking = this.addBooking.bind(this);
    this.toggleTheme = this.toggleTheme.bind(this);
  }

  // Method to add a booking - demonstrates State management
  addBooking(booking) {
    this.setState((prevState) => ({
      bookings: [...prevState.bookings, { ...booking, id: Date.now() }],
    }));
  }

  toggleTheme() {
    this.setState((prevState) => ({
      theme: prevState.theme === 'light' ? 'dark' : 'light',
    }));
  }

  render() {
    const { bookings, theme } = this.state;
    return (
      // JSX - wrapping entire app
      <div className={`app ${theme}`}>
        <Router>
          <Navbar theme={theme} toggleTheme={this.toggleTheme} />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home bookingCount={bookings.length} />} />
              <Route path="/services" element={<Services />} />
              <Route
                path="/booking"
                element={<Booking onAddBooking={this.addBooking} bookings={bookings} />}
              />
              <Route path="/tracking" element={<Tracking bookings={bookings} />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </Router>
      </div>
    );
  }
}

export default App;
