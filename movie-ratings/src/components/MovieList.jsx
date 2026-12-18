import MovieCard from "./MovieCard";

function MovieList({
  movies,
  onIncreaseRating,
  onDecreaseRating,
  onResetRating,
  onToggleWatched,
}) {
  return (
    <>
      {movies.length === 0 ? (
        <p>No movies available</p>
      ) : (
        movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onIncreaseRating={onIncreaseRating}
            onDecreaseRating={onDecreaseRating}
            onResetRating={onResetRating}
            onToggleWatched={onToggleWatched}
          />
        ))
      )}
    </>
  );
}

export default MovieList;