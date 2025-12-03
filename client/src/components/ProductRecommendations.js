import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import { FaSpinner, FaStar } from 'react-icons/fa';
import './ProductRecommendations.css';

const ProductRecommendations = ({ productId }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, [productId]);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const response = await productAPI.getRecommended(productId);
      if (response.data.success) {
        setProducts(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || products.length === 0) {
    return null;
  }

  return (
    <div className="product-recommendations">
      <h2 className="recommendations-title">You May Also Like</h2>
      <div className="recommendations-grid">
        {products.map(product => (
          <Link key={product._id} to={`/products/${product._id}`} className="recommendation-card">
            <div className="recommendation-image">
              <img
                src={product.image && product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image || '/uploads/default-product.png'}`}
                alt={product.title}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/200x200?text=No+Image';
                }}
              />
            </div>
            <div className="recommendation-info">
              <h3>{product.title}</h3>
              <div className="recommendation-rating">
                {product.averageRating > 0 && (
                  <>
                    <FaStar className="star" />
                    <span>{product.averageRating.toFixed(1)}</span>
                  </>
                )}
              </div>
              <p className="recommendation-price">${product.price.toFixed(2)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProductRecommendations;

