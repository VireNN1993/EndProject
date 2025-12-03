import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { wishlistAPI } from '../services/api';
import { useToast } from '../hooks/useToast';
import { FaHeart, FaSpinner, FaTrash, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../hooks/useCart';
import './Wishlist.css';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { success, error } = useToast();

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const response = await wishlistAPI.get();
      if (response.data.success) {
        setWishlist(response.data.data);
      }
    } catch (err) {
      error('Failed to load wishlist');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (productId) => {
    try {
      const response = await wishlistAPI.remove(productId);
      if (response.data.success) {
        setWishlist(response.data.data);
        success('Product removed from wishlist');
      }
    } catch (err) {
      error('Failed to remove product');
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    success('Product added to cart');
  };

  if (loading) {
    return (
      <div className="wishlist-page">
        <div className="container">
          <div className="loading-container">
            <FaSpinner className="spinner" />
            <p>Loading wishlist...</p>
          </div>
        </div>
      </div>
    );
  }

  const products = wishlist?.products || [];

  return (
    <div className="wishlist-page">
      <div className="container">
        <h1 className="page-title">
          <FaHeart className="title-icon" /> My Wishlist
        </h1>

        {products.length === 0 ? (
          <div className="wishlist-empty">
            <FaHeart className="empty-icon" />
            <h2>Your wishlist is empty</h2>
            <p>Start adding products to your wishlist!</p>
            <Link to="/products" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {products.map(product => (
              <div key={product._id} className="wishlist-item">
                <Link to={`/products/${product._id}`} className="wishlist-item-link">
                  <div className="wishlist-item-image">
                    <img
                      src={product.image && product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image || '/uploads/default-product.png'}`}
                      alt={product.title}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                      }}
                    />
                  </div>
                  <div className="wishlist-item-info">
                    <h3>{product.title}</h3>
                    <p className="wishlist-item-price">${product.price.toFixed(2)}</p>
                    {product.averageRating > 0 && (
                      <div className="wishlist-item-rating">
                        <span>⭐ {product.averageRating.toFixed(1)}</span>
                        <span>({product.numReviews} reviews)</span>
                      </div>
                    )}
                  </div>
                </Link>
                <div className="wishlist-item-actions">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="btn btn-primary btn-sm"
                  >
                    <FaShoppingCart /> Add to Cart
                  </button>
                  <button
                    onClick={() => handleRemove(product._id)}
                    className="btn btn-danger btn-sm"
                  >
                    <FaTrash /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;

