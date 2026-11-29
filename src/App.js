import React from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import MovieCard from "./components/MovieCard";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Header />

      <h2>Popular Movies</h2>

      <div className="movie-container">
        <MovieCard
          name="Oppenheimer"
          year="2023"
          rating="8.3"
          image="https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg"
        />

        <MovieCard
          name="Avatar"
          year="2009"
          rating="7.9"
          image="https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"
        />

        <MovieCard
          name="The Batman"
          year="2022"
          rating="7.8"
          image="https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
        />

        <MovieCard
          name="Interstellar"
          year="2014"
          rating="8.7"
          image="https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
        />

        <MovieCard
          name="Inception"
          year="2010"
          rating="8.8"
          image="https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
        />

        <MovieCard
          name="Joker"
          year="2019"
          rating="8.2"
          image="https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
        />

        <MovieCard
          name="Dune"
          year="2021"
          rating="8.0"
          image="https://image.tmdb.org/t/p/w500/7S56MF6XA1jIzD9I2ejMjd6aNvN.jpg"
        />

        <MovieCard
          name="Avengers Endgame"
          year="2019"
          rating="8.4"
          image="https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
        />

        <MovieCard
          name="Titanic"
          year="1997"
          rating="7.9"
          image="https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"
        />

        <MovieCard
          name="Iron Man"
          year="2008"
          rating="7.9"
          image="https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg"
        />

        <MovieCard
          name="Black Panther"
          year="2018"
          rating="7.3"
          image="https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg"
        />

        <MovieCard
          name="Doctor Strange"
          year="2016"
          rating="7.5"
          image="https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg"
        />
      </div>

      <Footer />
    </div>
  );
}

export default App;
