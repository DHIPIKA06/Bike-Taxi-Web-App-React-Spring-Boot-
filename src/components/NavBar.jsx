import React from 'react';
import { Link } from 'react-router-dom';
import './NavBar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="navbar-brand">Faster Bike Taxi</h1>

      <ul className="navbar-links">
        <li><Link className="nav-link" to="/">Home</Link></li>
        <li><Link className="nav-link" to="/bikedetails">Bike Details</Link></li>
      </ul>
    </nav>
  );
}
