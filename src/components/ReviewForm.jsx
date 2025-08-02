import React, { useState } from 'react';
import { addReview } from '../services/api';

function ReviewForm({ employees, templates }) {
  const [review, setReview] = useState({
    employeeId: '',
    templateId: '',
    score: '',
    feedback: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!review.employeeId || !review.templateId || !review.score) {
      setError('All fields are required');
      return;
    }
    
    try {
      const reviewData = {
        employee: { id: review.employeeId },
        reviewTemplate: { id: review.templateId },
        score: parseInt(review.score),
        feedback: review.feedback
      };
      
      await addReview(reviewData);
      setReview({
        employeeId: '',
        templateId: '',
        score: '',
        feedback: ''
      });
      setError('');
      setSuccess('Review submitted successfully!');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error submitting review:', error);
      setError('Failed to submit review');
    }
  };

  return (
    <div className="review-form">
      <h3>Assign Review</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Employee:</label>
          <select
            value={review.employeeId}
            onChange={(e) => setReview({...review, employeeId: e.target.value})}
          >
            <option value="">Select Employee</option>
            {employees.map(employee => (
              <option key={employee.id} value={employee.id}>
                {employee.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label>Template:</label>
          <select
            value={review.templateId}
            onChange={(e) => setReview({...review, templateId: e.target.value})}
          >
            <option value="">Select Template</option>
            {templates.map(template => (
              <option key={template.id} value={template.id}>
                {template.title}
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label>Score:</label>
          <input
            type="number"
            min="0"
            value={review.score}
            onChange={(e) => setReview({...review, score: e.target.value})}
            placeholder="Enter score"
          />
        </div>
        
        <div className="form-group">
          <label>Feedback:</label>
          <textarea
            value={review.feedback}
            onChange={(e) => setReview({...review, feedback: e.target.value})}
            placeholder="Enter feedback"
          />
        </div>
        
        <button type="submit">Submit Review</button>
      </form>
      
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    </div>
  );
}

export default ReviewForm;