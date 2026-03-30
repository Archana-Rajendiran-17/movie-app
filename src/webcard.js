import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.poster} alt={movie.title} />

      <div className="movie-info">
        <h2>{movie.title}</h2>
        <p>Release Year: {movie.year}</p>
        <p>⭐ Rating: {movie.rating}</p>
      </div>
    </div>
  );
}

export default MovieCard;