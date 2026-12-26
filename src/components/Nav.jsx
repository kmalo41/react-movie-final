import React, { useCallback, useEffect, useState } from "react";
import logo from "../assets/fes-logo.png";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom"

const API_KEY = "fb6785dd"
// import.meta.env.VITE_OMDB_API_KEY;

const Nav = ({ setSearchData, setLoading }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  console.log(searchTerm)

  const fetchMovies = useCallback(
    async (query) => {
      setLoading(true);

      try {
        const { data } = await axios.get(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
        );

        setSearchData({
          results: data.Search || [],
          query: query,
        });
      } catch (error) {
        console.error("Error fetching movies:", error);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 300);
      }
    },
    [setLoading, setSearchData]
  );

  async function handleSubmit(formData) {
    const query = formData.get("searchInput");
    setSearchTerm(query);
    fetchMovies(query);
    if (location.pathname !== "/") {
      navigate("/");
    }
  }

  useEffect(() => {
    fetchMovies("Godzilla");
  }, [fetchMovies]);
  
  return (
    <nav className="nav">
      <div className="logo">
        <img src={logo} alt="" className="logo__img" />
        <div className="logo__title">
          <span>Simplified</span> Flix
        </div>
      </div>

      <form 
        action={handleSubmit}
        className="search-form" 
        id="searchForm"
        name="searchForm"
        >
        <div className="search-form__group">
          <label for="searchInput"></label>
          <input
            className="search-form__input"
            type="text"
            id="searchInput"
            placeholder="Search movies..."
            required
            name="searchInput"
            // value
            />
          {/* <!-- no need for button with an onClick because it's part of a form with a type="submit" below  --> */}
          <button
            className="search-form__button"
            type="submit"
            aria-label="Search"
            >
            <svg
              className="search-form__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              >
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </form>
    </nav>
  );
}

export default Nav;
