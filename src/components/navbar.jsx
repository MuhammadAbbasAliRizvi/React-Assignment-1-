// src/components/Navbar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar" role="banner">
      <a className="brand" href="/" aria-label="Home link">
        <span className="logo" aria-hidden="true" />
        <span>WEbster</span>
      </a>

      <nav role="navigation" aria-label="Main navigation">
        <div className="nav-links">
          {/* NavLink uses a function to apply active class (react-router-dom v6) */}
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Home
          </NavLink>

          <NavLink
            to="/register"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Register
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Login
          </NavLink>
        </div>
      </nav>
    </header>
  );
}