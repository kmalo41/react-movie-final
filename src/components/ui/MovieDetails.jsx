import React, { useCallback, useEffect, useState} from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const API_KEY = "fb6785dd"
// import.meta.env.VITE_OMDB_API_KEY

const MovieDetails = () => {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const getMovieDetails = useCallback(async () => {
    try {
      setLoading(true);
      const movieData = await axios.get(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`,
      );
      setMovie(movieData.data);
    } catch (error) {
      console.error("Error fetching movie details:", error);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 300);
    }
  }, [imdbID]);

  useEffect(() => {
    getMovieDetails();
  }, [getMovieDetails]);

  if (loading) {
    return (
      <div className="main">
        <div className="movie-details__container">
          <div className="movie-details__back">
            <Link to="/" className="movie-details__back-link">
            ← Back
            </Link>
          </div>

          <div className="movie-details__content">
            <div className="movie-details__poster--wrapper">
              <div className="movie-details__poster--skeleton"></div>

              <div className="movie-details__info--skeleton">
                <div className="movie-details__title--skeleton"></div>
                <div className="movie-details__info-line--skeleton"></div>
                <div className="movie-details__info-line--skeleton"></div>
                <div className="movie-details__info-line--skeleton"></div>
              </div>
            </div>

            <div className="movie-details__text--wrapper">
              <div className="movie-details__detail--skeleton">
                <div className="movie-details__detail-title--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
              </div> 

              <div className="movie-details__detail--skeleton">
                <div className="movie-details__detail-title--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
              </div> 

              <div className="movie-details__detail--skeleton">
                <div className="movie-details__detail-title--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
              </div> 

              <div className="movie-details__detail--skeleton">
                <div className="movie-details__detail-title--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
              </div>

              <div className="movie-details__detail--skeleton">
                <div className="movie-details__detail-title--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
              </div>

              <div className="movie-details__detail--skeleton">
                <div className="movie-details__detail-title--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
                <div className="movie-details__detail-text--skeleton"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!movie || movie.Response === "false") {
    return (
      <div className="main">
        <div className="movie-details__container">
          <p>Movie not found.</p>
          <Link to="/" className="movie-details__back-link">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  const poster = movie.poster !== "N/A" ? movie.Poster : "";
  const showPlaceholder = !poster || imageError;

  return (
    <div className="main">
      <div className="movie-details__container">
        <div className="movie-details__back">
          <Link to="/" className="movie-details__back-link">
          ← Back
          </Link>
        </div>

        <div className="movie-details__content">
          <div className="movie-details__poster--wrapper">
            {!showPlaceholder ? (
              <img
                src={poster}
                alt={movie.Title}
                className="movie-card__img"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="movie-card__poster-placeholder">
                Movie Poster
                <br />
                Not Available
              </div>
            )}

            <div className="movie-details__info">
              <h1 className="movie-details__title">{movie.Title}</h1>
              <p className="movie-details__year">
                <strong>Year: </strong>
                {movie.Year}
              </p>
              <p className="movie-details__rating">
                <strong>Rating: </strong>
                {movie.Rated}
              </p>
              <p className="movie-details__released">
                <strong>Released: </strong>
                {movie.Released}
              </p>
            </div>
          </div>

          <div className="movie-details__text--wrapper">
            <div className="movie-details__detail">
              <h3>Genre</h3>
              <p>{movie.Genre}</p>
            </div> 
            <div className="movie-details__detail">
              <h3>Director</h3>
              <p>{movie.Director}</p>
            </div> 
            <div className="movie-details__detail">
              <h3>Actors</h3>
              <p>{movie.Actors}</p>
            </div> 
            <div className="movie-details__detail">
              <h3>Plot</h3>
              <p>{movie.Plot}</p>
            </div> 
            <div className="movie-details__detail">
              <h3>Language</h3>
              <p>{movie.Language}</p>
            </div> 
            <div className="movie-details__detail">
              <h3>Awards</h3>
              <p>{movie.Awards}</p>
            </div> 
        
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetails;