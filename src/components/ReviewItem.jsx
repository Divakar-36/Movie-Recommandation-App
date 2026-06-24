function ReviewItem({ review, timeAgo }) {
    return (
        <div className="review-item">
            <div className="review-top">
                <span className="movie-name">{review.movieTitle}</span>
                <span className="review-time">
                    {timeAgo(review.submitTime)}
                </span>
            </div>
            <p className="review-text">{review.review}</p>
            <p className="review-text">{review.rating}</p>
            <div className="review-user">— {review.userName}</div>
        </div>
    );
}

export default ReviewItem;