import { useNavigate } from "react-router-dom";
import Button from "./Button";

function MovieCard({ movie, btnName, isClicked }) {
  const navigate = useNavigate();
  const readReview = () => navigate(`/review/${movie.id}`, { state: movie });
  const addReview = () => isClicked();
  return (
    <div className="movie-card">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date || "N/A"}</p>

        <Button
          title={btnName}
          event={btnName == "Read Review" ? readReview : addReview}
        />
      </div>
    </div>
  );
}

export default MovieCard;