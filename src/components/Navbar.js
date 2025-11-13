import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.js";

function Navbar() {
  return ( 
    <nav className="navbar">
      <h2 className="logo">Learnify<span>.</span></h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/courses">Courses</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/login" className="btn">Login</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
