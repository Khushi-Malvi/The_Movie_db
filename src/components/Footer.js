import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <div className="footer">
      <h3>THE MOVIE DB</h3>

      <div className="footer-links">
        <p>Home</p>
        <p>Movies</p>
        <p>TV Shows</p>
        <p>My List</p>
        <p>Contact Us</p>
        <p>Privacy Policy</p>
      </div>

      <p className="copyright">© 2026 The Movie DB. All Rights Reserved.</p>
    </div>
  );
}

export default Footer;
