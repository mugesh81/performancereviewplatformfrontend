import React, { useState, useEffect } from 'react';
import { getReviews } from '../services/api';

function ReviewList() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await getReviews();
        setReviews(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching reviews:', error);
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  if (loading) return <p>Loading reviews...</p>;

  return (
    <div className="review-list">
      <h3>All Reviews</h3>
      
      {reviews.length === 0 ? (
        <p>No reviews found</p>
      ) : (
        <ul className="list">
          {reviews.map(review => (
            <li key={review.id}>
              <p><strong>Employee:</strong> {review.employee.name}</p>
              <p><strong>Template:</strong> {review.reviewTemplate.title}</p>
              <p><strong>Score:</strong> {review.score}</p>
              <p><strong>Feedback:</strong> {review.feedback}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ReviewList;