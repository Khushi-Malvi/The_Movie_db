import React from "react";
import "./MovieCard.css";

function MovieCard(props) {
  return (
    <div className="movie-card">
      <img src={props.image} alt={props.name} />

      <div className="movie-info">
        <h3>{props.name}</h3>
        <p>{props.year}</p>
        <span>⭐ {props.rating}/10</span>
      </div>
    </div>
  );
}

export default MovieCard;
