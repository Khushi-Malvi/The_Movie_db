import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">
      <h1 className="logo">THE MOVIE DB</h1>

      <ul className="nav-links">
        <li>Home</li>
        <li>TV Shows</li>
        <li>Movies</li>
        <li>My List</li>
      </ul>

      <div className="nav-right">
        <input type="text" placeholder="Search Movies..." />
        <span>🔔</span>
        <span>👤</span>
      </div>
    </div>
  );
}

export default Navbar;
