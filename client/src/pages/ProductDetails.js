import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { wishlistAPI } from '../services/api';
import { useToast } from '../hooks/useToast';
import Reviews from '../components/Reviews';
import ProductRecommendations from '../components/ProductRecommendations';
import { FaSpinner, FaArrowLeft, FaDollarSign, FaTag, FaShoppingCart, FaCheck, FaStar, FaHeart } from 'react-icons/fa';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();
  const { isAuthenticated } = useAuth();
  const { success, error: showError } = useToast();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [inWishlist, setInWishlist] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  useEffect(() => {
    checkWishlist();
  }, [product, isAuthenticated]);

  const checkWishlist = async () => {
    if (!isAuthenticated || !product) return;
    try {
      const response = await wishlistAPI.get();
      if (response.data.success) {
        const wishlistProducts = response.data.data.products || [];
        setInWishlist(wishlistProducts.some(p => p._id === product._id));
      }
    } catch (error) {
      // Silent fail
    }
  };

  useEffect(() => {
    if (product) {
      const inCart = cartItems.find(item => item._id === product._id);
      setAddedToCart(!!inCart);
    }
  }, [product, cartItems]);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    addToCart(product, quantity);
    setAddedToCart(true);
    success('Product added to cart!');
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      if (inWishlist) {
        await wishlistAPI.remove(product._id);
        setInWishlist(false);
        success('Product removed from wishlist');
      } else {
        await wishlistAPI.add(product._id);
        setInWishlist(true);
        success('Product added to wishlist');
      }
    } catch (error) {
      showError('Failed to update wishlist');
    }
  };

  const fetchProduct = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await productAPI.getById(id);
      if (response.data.success) {
        setProduct(response.data.data);
      }
    } catch (error) {
      setError('Product not found');
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="container">
          <div className="loading-container">
            <FaSpinner className="spinner" />
            <p>Loading product...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-details-page">
        <div className="container">
          <div className="error-container">
            <p>{error || 'Product not found'}</p>
            <button onClick={() => navigate('/products')} className="btn btn-primary">
              <FaArrowLeft /> Back to Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-button">
          <FaArrowLeft /> Back
        </button>

        <div className="product-details">
          <div className="product-image-container">
            <img
              src={product.image && product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image || '/uploads/default-product.png'}`}
              alt={product.title}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/600x600?text=No+Image';
              }}
            />
          </div>

          <div className="product-details-info">
            <div className="product-meta">
              <span className="product-category">
                <FaTag /> {product.category}
              </span>
            </div>
            <h1 className="product-title">{product.title}</h1>
            <div className="product-price-section">
              <span className="product-price">
                <FaDollarSign /> {product.price.toFixed(2)}
              </span>
            </div>
            <div className="product-description-section">
              <h2>Description</h2>
              <p className="product-description">{product.description}</p>
            </div>
            
            <div className="product-actions">
              <div className="quantity-selector">
                <label htmlFor="quantity">Quantity:</label>
                <div className="quantity-controls">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="quantity-btn"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    id="quantity"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="quantity-input"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
              </div>
              
              <div className="action-buttons">
                <button
                  onClick={handleAddToCart}
                  className={`btn btn-primary btn-add-to-cart ${addedToCart ? 'added' : ''}`}
                  disabled={addedToCart || (product.stock !== undefined && product.stock === 0)}
                >
                  {addedToCart ? (
                    <>
                      <FaCheck /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <FaShoppingCart /> Add to Cart
                    </>
                  )}
                </button>
                {isAuthenticated && (
                  <button
                    onClick={handleWishlist}
                    className={`btn btn-wishlist ${inWishlist ? 'active' : ''}`}
                    title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <FaHeart />
                  </button>
                )}
              </div>
            </div>
            <div className="product-meta-info">
              <div className="meta-item">
                <strong>Category:</strong> {product.category}
              </div>
              {product.averageRating > 0 && (
                <div className="meta-item">
                  <strong>Rating:</strong> 
                  <span className="rating-display">
                    <FaStar className="star-icon" />
                    {product.averageRating.toFixed(1)} ({product.numReviews} reviews)
                  </span>
                </div>
              )}
              {product.stock !== undefined && (
                <div className="meta-item">
                  <strong>Stock:</strong> 
                  <span className={product.stock > 0 ? 'stock-available' : 'stock-out'}>
                    {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                  </span>
                </div>
              )}
              {product.createdBy && (
                <div className="meta-item">
                  <strong>Added by:</strong> {product.createdBy.firstname} {product.createdBy.lastname}
                </div>
              )}
              <div className="meta-item">
                <strong>Created:</strong> {new Date(product.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>
        </div>

        <Reviews productId={product._id} />
        <ProductRecommendations productId={product._id} />
      </div>
    </div>
  );
};

export default ProductDetails;

