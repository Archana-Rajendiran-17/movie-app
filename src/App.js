import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const API_KEY = "1c178694"; // ✅ your real key

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=avengers&type=movie`)
      .then((res) => res.json())
      .then(async (data) => {
        if (data.Response === "True") {
          const detailedMovies = await Promise.all(
            data.Search.slice(0, 10).map((movie) =>
              fetch(
                `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}`
              ).then((res) => res.json())
            )
          );
          setMovies(detailedMovies);
        } else {
          setError(data.Error);
        }
      })
      .catch(() => setError("Failed to load movies"));
  }, []);

  return (
    <div className="app">
      <h1>🎬 Latest Movies (OMDb API)</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default App;