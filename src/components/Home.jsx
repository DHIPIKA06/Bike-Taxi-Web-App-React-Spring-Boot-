import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-card">
        <h1>Faster Bike Taxi</h1>
        <p>
          Join our bike taxi service and start earning with flexible working
          hours and daily payouts.
        </p>

        <Link to="/apply" className="apply-btn">
          Apply Now
        </Link>
      </div>
    </div>
  );
}
