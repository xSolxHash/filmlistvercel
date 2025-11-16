import React, { useState, useEffect } from 'react';
import { TMDB_API_KEY, TMDB_BASE_URL, TMDB_IMAGE_BASE_URL, genres } from '../config';

const Home = () => {
    const [recommendation, setRecommendation] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [popularMovies, setPopularMovies] = useState([]);
    const [selectedGenre, setSelectedGenre] = useState('');

    // Load popular movies on component mount
    useEffect(() => {
        loadPopularMovies();
    }, []);

    const loadPopularMovies = async () => {
        try {
            const response = await fetch(`${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`);
            const data = await response.json();
            setPopularMovies(data.results.slice(0, 6));
        } catch (error) {
            console.error('Error loading popular movies:', error);
        }
    };

    const getRandomRecommendation = async () => {
        if (!selectedGenre) {
            alert('Please select a genre to get a recommendation!');
            return;
        }

        setIsLoading(true);
        setRecommendation(null);

        try {
            const randomPage = Math.floor(Math.random() * 5) + 1;
            const response = await fetch(
                `${TMDB_BASE_URL}/discover/movie?api_key=${TMDB_API_KEY}&language=en-US&sort_by=popularity.desc&include_adult=false&include_video=false&page=${randomPage}&with_genres=${selectedGenre}`
            );
            
            const data = await response.json();
            
            if (!data.results || data.results.length === 0) {
                throw new Error('No movies found for this genre');
            }
            
            const randomIndex = Math.floor(Math.random() * data.results.length);
            const randomMovie = data.results[randomIndex];
            
            // Get additional movie details
            const movieDetails = await getMovieDetails(randomMovie.id);
            setRecommendation(movieDetails);
            
        } catch (error) {
            console.error('Error fetching recommendation:', error);
            alert(`Unable to fetch recommendation: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const getMovieDetails = async (movieId) => {
        const response = await fetch(
            `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&language=en-US&append_to_response=credits`
        );
        return await response.json();
    };

    const createMovieCard = (movie) => {
        const genreNames = movie.genre_ids ? movie.genre_ids.map(id => genres[id]).filter(Boolean).join(', ') : '';
        const imageUrl = movie.poster_path ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750/333/fff?text=No+Image';
        const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'No rating';

        return (
            <article key={movie.id} className="film-card">
                <a href={`https://www.themoviedb.org/movie/${movie.id}`} target="_blank" rel="noopener noreferrer" className="film-link">
                    <div className="film-image">
                        <img src={imageUrl} alt={movie.title} loading="lazy" />
                        <div className="film-rating">⭐ {rating}</div>
                    </div>
                    <h4>{movie.title}</h4>
                    <p className="film-year">{new Date(movie.release_date).getFullYear()}</p>
                    <p className="film-genre">{genreNames}</p>
                    <p className="film-description">
                        {movie.overview ? movie.overview.substring(0, 150) + '...' : 'No description available.'}
                    </p>
                </a>
            </article>
        );
    };

    return (
        <div>
            <section className="hero">
                <h2>Discover and Track Your Favorite Films</h2>
                <p>Get personalized movie recommendations from our extensive database</p>
            </section>

            <section className="recommendation-engine">
                <h3>Find Your Next Favorite Movie</h3>
                <div className="search-container">
                    <select 
                        className="genre-select" 
                        value={selectedGenre} 
                        onChange={(e) => setSelectedGenre(e.target.value)}
                    >
                        <option value="">Select a genre...</option>
                        <option value="28">Action</option>
                        <option value="12">Adventure</option>
                        <option value="16">Animation</option>
                        <option value="35">Comedy</option>
                        <option value="18">Drama</option>
                        <option value="14">Fantasy</option>
                        <option value="27">Horror</option>
                        <option value="878">Science Fiction</option>
                        <option value="53">Thriller</option>
                        <option value="10749">Romance</option>
                    </select>
                    <button className="search-btn" onClick={getRandomRecommendation}>
                        Get Random Recommendation
                    </button>
                </div>
                
                {isLoading && (
                    <div className="loading-spinner">
                        <div className="spinner"></div>
                        <p>Finding your perfect movie...</p>
                    </div>
                )}

                {recommendation && !isLoading && (
                    <div className="recommendation-result">
                        <div className="recommended-movie">
                            <h4>Your {genres[recommendation.genres[0]?.id] || recommendation.genres.map(g => g.name).join(', ')} Recommendation:</h4>
                            <div className="movie-card">
                                <div className="movie-image">
                                    <img src={recommendation.poster_path ? `${TMDB_IMAGE_BASE_URL}${recommendation.poster_path}` : 'https://via.placeholder.com/500x750/333/fff?text=No+Image'} 
                                         alt={recommendation.title} />
                                </div>
                                <div className="movie-info">
                                    <h5>{recommendation.title} ({new Date(recommendation.release_date).getFullYear()})</h5>
                                    <p className="movie-rating">⭐ {recommendation.vote_average ? recommendation.vote_average.toFixed(1) : 'No rating'}/10</p>
                                    <p className="movie-genre">{recommendation.genres.map(genre => genre.name).join(', ')}</p>
                                    <p className="movie-director">
                                        Directed by: {recommendation.credits?.crew?.find(person => person.job === 'Director')?.name || 'Unknown'}
                                    </p>
                                    <p className="movie-description">
                                        {recommendation.overview || 'No description available.'}
                                    </p>
                                    <p className="movie-runtime">
                                        {recommendation.runtime ? `${recommendation.runtime} minutes` : 'Runtime not available'}
                                    </p>
                                    <div className="movie-actions">
                                        <a href={`https://www.themoviedb.org/movie/${recommendation.id}`} target="_blank" rel="noopener noreferrer" className="tmdb-link">
                                            View on TMDb
                                        </a>
                                        <button className="another-recommendation" onClick={getRandomRecommendation}>
                                            Try Another
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {!recommendation && !isLoading && (
                    <div className="recommendation-demo">
                        <p><em>Select a genre and click the button to get a real movie recommendation from TMDb!</em></p>
                    </div>
                )}
            </section>

            <section className="featured-films">
                <h3>Currently Popular Films</h3>
                <div className="film-grid">
                    {popularMovies.length > 0 ? (
                        popularMovies.map(movie => createMovieCard(movie))
                    ) : (
                        <div className="loading-placeholder">
                            <p>Loading popular movies from TMDb...</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home;