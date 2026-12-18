function MovieCard({
  movie,
  onIncreaseRating,
  onDecreaseRating,
  onResetRating,
  onToggleWatched,
}) {
  return (
    <div>
      <h2>{movie.title}</h2>
      <p>Rating: {movie.rating} ⭐️</p>
      <p>Status: {movie.watched ? "Watched" : "Unwatched"}</p>

      <button type="button" onClick={() => onIncreaseRating(movie)}>Add Star</button>
      <button type="button" onClick={() => onDecreaseRating(movie)}>Remove Star</button>
      <button type="button" onClick={() => onResetRating(movie)}>Reset</button>
      <button type="button" onClick={() => onToggleWatched(movie.id)}>
        {movie.watched ? "Mark Unwatched" : "Watched"}</button>
    </div>
  );
}

export default MovieCard;