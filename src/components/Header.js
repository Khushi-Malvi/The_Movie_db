import React from "react";
import "./Header.css";

function Header() {
  return (
    <div className="header">
      <div className="header-content">
        <h1>Stranger Things</h1>

        <p>
          When a young boy disappears, a small town uncovers a mystery involving
          secret experiments and supernatural forces.
        </p>

        <div className="header-buttons">
          <button className="play-btn">▶ Play</button>
          <button className="info-btn">More Info</button>
        </div>
      </div>
    </div>
  );
}

export default Header;
