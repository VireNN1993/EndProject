import React, { useState, useEffect } from 'react';
import { reviewAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { FaStar, FaSpinner, FaEdit, FaTrash, FaUser } from 'react-icons/fa';
import './Reviews.css';

const Reviews = ({ productId }) => {
  const { user, isAdmin } = useAuth();
  const { success, error } = useToast();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [formData, setFormData] = useState({ rating: 5, comment: '' });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchReviews();
  }, [productId, page]);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const response = await reviewAPI.getByProduct(productId, { page, limit: 5 });
      if (response.data.success) {
        setReviews(response.data.data);
        setTotalPages(response.data.totalPages);
      }
    } catch (err) {
      error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.comment.length < 10) {
      error('Review must be at least 10 characters');
      return;
    }

    try {
      if (editingReview) {
        const response = await reviewAPI.update(editingReview._id, formData);
        if (response.data.success) {
          success('Review updated successfully');
          setEditingReview(null);
          setShowForm(false);
          setFormData({ rating: 5, comment: '' });
          fetchReviews();
        }
      } else {
        const response = await reviewAPI.create({ productId, ...formData });
        if (response.data.success) {
          success('Review added successfully');
          setShowForm(false);
          setFormData({ rating: 5, comment: '' });
          fetchReviews();
        }
      }
    } catch (err) {
      error(err.response?.data?.message || 'Failed to save review');
    }
  };

  const handleEdit = (review) => {
    setEditingReview(review);
    setFormData({ rating: review.rating, comment: review.comment });
    setShowForm(true);
  };

  const handleDelete = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;

    try {
      const response = await reviewAPI.delete(reviewId);
      if (response.data.success) {
        success('Review deleted successfully');
        fetchReviews();
      }
    } catch (err) {
      error('Failed to delete review');
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar
        key={i}
        className={i < rating ? 'star filled' : 'star'}
      />
    ));
  };

  return (
    <div className="reviews-section">
      <div className="reviews-header">
        <h2>Reviews</h2>
        {user && !showForm && (
          <button onClick={() => setShowForm(true)} className="btn btn-primary">
            Write a Review
          </button>
        )}
      </div>

      {showForm && (
        <div className="review-form-card">
          <h3>{editingReview ? 'Edit Review' : 'Write a Review'}</h3>
          <form onSubmit={handleSubmit} className="review-form">
            <div className="form-group">
              <label className="form-label">Rating</label>
              <div className="rating-input">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating })}
                    className={`star-btn ${formData.rating >= rating ? 'active' : ''}`}
                  >
                    <FaStar />
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="comment" className="form-label">Comment</label>
              <textarea
                id="comment"
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                className="form-input"
                rows="4"
                placeholder="Write your review..."
                required
                minLength={10}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingReview ? 'Update Review' : 'Submit Review'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingReview(null);
                  setFormData({ rating: 5, comment: '' });
                }}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <FaSpinner className="spinner" />
          <p>Loading reviews...</p>
        </div>
      ) : reviews.length === 0 ? (
        <div className="no-reviews">
          <p>No reviews yet. Be the first to review this product!</p>
        </div>
      ) : (
        <>
          <div className="reviews-list">
            {reviews.map(review => (
              <div key={review._id} className="review-item">
                <div className="review-header">
                  <div className="review-user">
                    <FaUser className="user-icon" />
                    <div>
                      <strong>{review.user?.firstname} {review.user?.lastname}</strong>
                      <div className="review-rating">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                  </div>
                  <div className="review-date">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <p className="review-comment">{review.comment}</p>
                {(user && (user.id === review.user?._id || isAdmin())) && (
                  <div className="review-actions">
                    <button
                      onClick={() => handleEdit(review)}
                      className="btn-icon btn-edit"
                    >
                      <FaEdit /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(review._id)}
                      className="btn-icon btn-delete"
                    >
                      <FaTrash /> Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn btn-secondary"
              >
                Previous
              </button>
              <span>Page {page} of {totalPages}</span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="btn btn-secondary"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Reviews;

