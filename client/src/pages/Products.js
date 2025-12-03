import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import Pagination from '../components/Pagination';
import { FaSearch, FaTh, FaList, FaSpinner, FaFilter, FaTimes, FaStar } from 'react-icons/fa';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState('');

  useEffect(() => {
    setPage(1);
  }, [search, category, sort, minPrice, maxPrice, minRating]);

  useEffect(() => {
    fetchProducts();
  }, [search, category, sort, page, minPrice, maxPrice, minRating]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = { page, limit: 12 };
      if (search) params.search = search;
      if (category !== 'all') params.category = category;
      if (sort) params.sort = sort;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;
      if (minRating) params.minRating = minRating;

      const response = await productAPI.getAll(params);
      if (response.data.success) {
        setProducts(response.data.data);
        setTotalPages(response.data.pages || 1);
        setTotal(response.data.total || 0);
        const uniqueCategories = [...new Set(response.data.data.map(p => p.category))];
        setCategories(prev => {
          const combined = [...new Set([...prev, ...uniqueCategories])];
          return combined;
        });
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('all');
    setSort('');
    setMinPrice('');
    setMaxPrice('');
    setMinRating('');
    setPage(1);
  };

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-header">
          <h1 className="page-title">Our Products</h1>
          <p className="page-subtitle">Discover our amazing collection of quality products</p>
        </div>

        <div className="products-controls">
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filters">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="filter-select"
            >
              <option value="">Sort by</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
              <option value="rating-desc">Rating: High to Low</option>
              <option value="rating-asc">Rating: Low to High</option>
            </select>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`btn-filter ${showFilters ? 'active' : ''}`}
            >
              <FaFilter /> Filters
            </button>

            <div className="view-toggle">
              <button
                onClick={() => setViewMode('grid')}
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                aria-label="Grid view"
              >
                <FaTh />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                aria-label="List view"
              >
                <FaList />
              </button>
            </div>
          </div>
        </div>

        {showFilters && (
          <div className="advanced-filters">
            <div className="filters-header">
              <h3>Advanced Filters</h3>
              <button onClick={clearFilters} className="btn-clear-filters">
                <FaTimes /> Clear All
              </button>
            </div>
            <div className="filters-grid">
              <div className="filter-group">
                <label>Min Price</label>
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="0"
                  min="0"
                />
              </div>
              <div className="filter-group">
                <label>Max Price</label>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="1000"
                  min="0"
                />
              </div>
              <div className="filter-group">
                <label>Min Rating</label>
                <select
                  value={minRating}
                  onChange={(e) => setMinRating(e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="4">4+ Stars</option>
                  <option value="3">3+ Stars</option>
                  <option value="2">2+ Stars</option>
                  <option value="1">1+ Star</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {total > 0 && (
          <div className="products-count">
            Showing {products.length} of {total} products
          </div>
        )}

        {loading ? (
          <div className="loading-container">
            <FaSpinner className="spinner" />
            <p>Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="no-products">
            <p>No products found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div className={`products-grid ${viewMode}`}>
            {products.map(product => (
              <Link key={product._id} to={`/products/${product._id}`} className="product-card">
                <div className="product-image">
                  <img
                    src={product.image && product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image || '/uploads/default-product.png'}`}
                    alt={product.title}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                    }}
                  />
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-description">{product.description.substring(0, 100)}...</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <span className="product-category">{product.category}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}
      </div>
    </div>
  );
};

export default Products;

