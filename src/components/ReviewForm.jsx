import { useState } from "react";

function ReviewForm({ onAdd }) {
    const [name, setName] = useState("");
    const [reviewText, setReviewText] = useState("");
    const [rating, setRating] = useState("");

    const handleSubmit = () => {
        if (!name || !reviewText) return;

        onAdd({ name, reviewText, rating });

        setName("");
        setReviewText("");
        setRating("");
    };

    return (
        <div className="review-form">
            <div className="form-group">
                <label>Name:</label>
                <input
                    type="text"
                    className="input-field"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                />
            </div>

            <div className="form-group">
                <label>Review:</label>
                <textarea
                    className="input-field"
                    rows="4"
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Write your review here..."
                />
            </div>

            <div className="form-group">
                <label>Rating:</label>
                <select
                    className="input-field"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                >
                    <option value="">Select rating</option>
                    <option value="⭐">⭐</option>
                    <option value="⭐⭐">⭐⭐</option>
                    <option value="⭐⭐⭐">⭐⭐⭐</option>
                    <option value="⭐⭐⭐⭐">⭐⭐⭐⭐</option>
                    <option value="⭐⭐⭐⭐⭐">⭐⭐⭐⭐⭐</option>
                </select>
            </div>

            <button className="btn-submit" onClick={handleSubmit}>
                Submit Review
            </button>
        </div>
    );
}

export default ReviewForm;