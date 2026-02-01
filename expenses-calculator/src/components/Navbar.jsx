import React from 'react';
import { FiBarChart2, FiUser, FiLogIn } from 'react-icons/fi';
import './Navbar.css';

const Navbar = ({ onSignUpClick, onProfileClick,onSignInClick }) => { // Added onProfileClick prop
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <FiBarChart2 className="chart-icon" />
        <button className="brand-btn">Budget Buddy</button>
      </div>
      <div className="navbar-right">
        <button className="nav-btn" onClick={onProfileClick}>
          <FiUser className="nav-icon" />
          Profile
        </button>
        <button className="nav-btn" onClick={onSignInClick}>
          <FiLogIn className="nav-icon" />
          Sign In
        </button>
        <button className="nav-btn" onClick={onSignUpClick}>
          <FiLogIn className="nav-icon" />
          Sign Up
        </button>
      </div>
    </nav>
  );
};

export default Navbar;