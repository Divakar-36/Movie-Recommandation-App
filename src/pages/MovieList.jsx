import { useEffect, useState, useCallback } from "react";
import "../styles/MovieList.css";
import MovieCard from "../components/MovieCard";

const apiKey = import.meta.env.VITE_TMDB_KEY;

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const isSearching = search.trim().length > 0;

  const fetchMovies = useCallback(async () => {
    if (!apiKey) {
      setMessage("API Key missing");
      return;
    }

    setLoading(true);

    try {
      const url = isSearching
        ? `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${search}&page=${page}`
        : `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_original_language=te&page=${page}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error();

      const data = await res.json();

      if (!data.results || data.results.length === 0) {
        if (page === 1) {
          setMovies([]);
          setMessage("No results found 🎬");
        }
        return;
      }

      setMessage("");
      setMovies(prev =>
        page === 1 ? data.results : [...prev, ...data.results]
      );
    } catch {
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [apiKey, page, isSearching, search]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200 &&
        !loading &&
        !isSearching
      ) {
        setPage(prev => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, isSearching]);

  const handleSearch = e => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <>
      <section className="search-section">
        <h2>Search Movies</h2>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search for a movie..."
            value={search}
            onChange={handleSearch}
          />
        </div>
      </section>

      {message && <p className="message">{message}</p>}

      <section className="movies-container">
        {movies
          .filter(movie => movie.poster_path)
          .map(movie => (
            <MovieCard key={movie.id} movie={movie} btnName="Read Review" />
          ))}
      </section>

      {loading && <p className="message">Loading...</p>}
    </>
  );
}

export default MovieList;