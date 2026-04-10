import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import './Tracking.css';

// Functional Component demonstrating multiple Hooks: useState, useEffect, useRef
function Tracking({ bookings }) {
  const [selectedId, setSelectedId] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Waiting');
  const intervalRef = useRef(null); // useRef Hook

  const statuses = ['Booked', 'Driver Assigned', 'En Route', 'Arriving Soon', 'Completed'];

  // useEffect to simulate tracking progress
  useEffect(() => {
    if (selectedId === null) return;

    setProgress(0);
    setStatus(statuses[0]);
    let step = 0;

    intervalRef.current = setInterval(() => {
      step++;
      const pct = Math.min((step / 20) * 100, 100);
      setProgress(pct);
      const sIdx = Math.floor((step / 20) * (statuses.length - 1));
      setStatus(statuses[Math.min(sIdx, statuses.length - 1)]);
      if (step >= 20) clearInterval(intervalRef.current);
    }, 300);

    return () => clearInterval(intervalRef.current); // Cleanup
  }, [selectedId]);

  const selected = bookings.find((b) => b.id === selectedId);

  return (
    <div className="tracking-page">
      <div className="tracking-hero">
        <h1>📍 Track Your Ride</h1>
        <p>Real-time tracking of your booked transport</p>
      </div>

      <div className="tracking-container">
        <div className="bookings-panel">
          <h2>Select a Booking</h2>
          {bookings.length === 0 ? (
            <div className="no-track">
              <p>No bookings to track.</p>
              <p>Make a booking first from the Book Now page.</p>
            </div>
          ) : (
            bookings.map((b) => (
              <div
                key={b.id}
                className={`track-item ${selectedId === b.id ? 'selected' : ''}`}
                onClick={() => setSelectedId(b.id)}
              >
                <div className="track-route">{b.from} → {b.to}</div>
                <div className="track-meta">
                  📅 {b.date} &nbsp;|&nbsp; {b.type}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="tracking-display">
          {selected ? (
            <>
              <h2>Tracking: {selected.from} → {selected.to}</h2>
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="progress-pct">{Math.round(progress)}% Complete</div>

              <div className="status-steps">
                {statuses.map((s, i) => {
                  const currentIdx = statuses.indexOf(status);
                  return (
                    <div key={s} className={`status-step ${i <= currentIdx ? 'done' : ''}`}>
                      <div className="step-dot" />
                      <span>{s}</span>
                    </div>
                  );
                })}
              </div>

              <div className="live-status">
                <span className="pulse" />
                Live Status: <strong>{status}</strong>
              </div>
            </>
          ) : (
            <div className="select-prompt">
              <div className="big-icon">🗺️</div>
              <p>Select a booking from the left to start tracking</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Props Validation
Tracking.propTypes = {
  bookings: PropTypes.array.isRequired,
};

export default Tracking;
