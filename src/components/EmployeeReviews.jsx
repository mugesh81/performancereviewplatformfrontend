import React, { useState, useEffect } from 'react';
import { getEmployeeReviews } from '../services/api';

function EmployeeReviews({ employeeId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await getEmployeeReviews(employeeId);
        setReviews(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching employee reviews:', error);
        setLoading(false);
      }
    };

    fetchReviews();
  }, [employeeId]);

  if (loading) return <p>Loading reviews...</p>;

  return (
    <div className="employee-reviews">
      <h3>Your Performance Reviews</h3>
      
      {reviews.length === 0 ? (
        <p>No reviews found for this employee</p>
      ) : (
        <ul className="list">
          {reviews.map(review => (
            <li key={review.id}>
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

export default EmployeeReviews;