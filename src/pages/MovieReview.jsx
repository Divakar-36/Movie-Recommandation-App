import { useLocation, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { db } from "../firebase/firebase";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import ReviewForm from "../components/ReviewForm";
import ReviewItem from "../components/ReviewItem";
import "../styles/MovieReview.css";
import MovieCard from "../components/MovieCard";

function MovieReview() {
  const { id } = useParams();
  const location = useLocation();
  const movie = location.state;

  const [showForm, setShowForm] = useState(false);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const q = query(
      collection(db, "ReviewsData"),
      where("movieId", "==", id)
    );

    const snapshot = await getDocs(q);
    const data = snapshot.docs.map(doc => doc.data());
    setReviews(data);
  };

  const handleAddReview = async (formData) => {
    await addDoc(collection(db, "ReviewsData"), {
      movieId: id,
      movieTitle: movie.title,
      userName: formData.name,
      review: formData.reviewText,
      rating: formData.rating,
      submitTime: new Date().toISOString()
    });

    setShowForm(false);
    fetchReviews();
  };

  function isClicked() {
    setShowForm(true);
  }

  const timeAgo = (dateString) => {
    const diff = Math.floor((Date.now() - new Date(dateString)) / 1000);

    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)} mins ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
    return `${Math.floor(diff / 86400)} days ago`;
  };

  if (!movie) return <p className="message">Movie data not found</p>;

  return (
    <>
      <div className="review-container">
        <p className="section-title">Movie Reviews</p>

        <div className="movie-results">
          <MovieCard movie={movie} btnName="Add Review" isClicked={isClicked} />
        </div>
        <p>
          <strong>Overview:</strong>
          <br />
          {movie.overview}
        </p>

        {showForm && <ReviewForm onAdd={handleAddReview} />}
      </div>

      <div className="submitted-container">
        <h2 className="section-title">Recent Reviews</h2>

        {reviews.length === 0 && <p>No reviews yet</p>}

        {reviews.map((r, index) => (
          <ReviewItem
            key={index}
            review={r}
            timeAgo={timeAgo}
          />
        ))}
      </div>
    </>
  );
}

export default MovieReview;