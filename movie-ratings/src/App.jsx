import { useState, useEffect } from 'react';
import './App.css';
import MovieList from './components/MovieList';

function App() {
    const [movies, setMovies] = useState([
        { id: 1, title: 'Inception', rating: 0, watched: false },
        { id: 2, title: 'The Matrix', rating: 0, watched: false },
    ]);
    const [newMovieTitle, setNewMovieTitle] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        console.log(movies);
    }, [movies]);

    const handleIncreaseRating = (movie) => {
        setMovies((currentMovies) =>
            currentMovies.map((currentMovie) =>
                currentMovie.id === movie.id
                    ? { ...currentMovie, rating: currentMovie.rating + 1 }
                    : currentMovie
            )
        );
    };

    const handleDecreaseRating = (movie) => {
        setMovies((currentMovies) =>
            currentMovies.map((currentMovie) =>
                currentMovie.id === movie.id
                    ? { ...currentMovie, rating: currentMovie.rating - 1 }
                    : currentMovie
            )
        );
    };

    const handleResetRating = (movie) => {
        setMovies((currentMovies) =>
            currentMovies.map((currentMovie) =>
                currentMovie.id === movie.id
                    ? { ...currentMovie, rating: 0 }
                    : currentMovie
            )
        );
    };

    const handleToggleWatched = (movie) => {
        setMovies((currentMovies) =>
            currentMovies.map((currentMovie) =>
                currentMovie.id === movie.id
                    ? { ...currentMovie, watched: !currentMovie.watched }
                    : currentMovie
            )
        );
    };

    const handleAddMovie = (event) => {
        event.preventDefault();
        const title = newMovieTitle.trim();
        if (!title) {
            setError('Please enter a movie title');
            return;
        }

        setMovies((currentMovies) => [
            ...currentMovies,
            { id: Date.now(), title, rating: 0, watched: false },
        ]);
        setNewMovieTitle('');
        setError('');
    };

    return (
        <div>
            <h1>Movie Ratings</h1>
            <input
                id="movie-title"
                placeholder="Enter movie title"
                value={newMovieTitle}
                onChange={(event) => setNewMovieTitle(event.target.value)}
            />
            <button type="button" onClick={handleAddMovie}>
                Add Movie
            </button>

            {error && <p role="alert">{error}</p>}

            <MovieList
                movies={movies}
                onIncreaseRating={handleIncreaseRating}
                onDecreaseRating={handleDecreaseRating}
                onResetRating={handleResetRating}
                onToggleWatched={handleToggleWatched}
            />
        </div>
    );
}

export default App;