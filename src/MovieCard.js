import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450"
        }
        alt={movie.Title}
      />

      <div className="movie-info">
        <h2>{movie.Title}</h2>
        <p>Release Year: {movie.Year}</p>
        <p>⭐ Rating: {movie.imdbRating || "N/A"}</p>
      </div>
    </div>
  );
}

export default MovieCard;