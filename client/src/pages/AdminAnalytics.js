import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../services/api';
import { useToast } from '../hooks/useToast';
import { FaSpinner, FaDollarSign, FaShoppingBag, FaBox, FaUsers, FaStar, FaChartLine } from 'react-icons/fa';
import './AdminAnalytics.css';

const AdminAnalytics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { error } = useToast();

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const response = await analyticsAPI.getDashboard();
      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (err) {
      error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-analytics">
        <div className="container">
          <div className="loading-container">
            <FaSpinner className="spinner" />
            <p>Loading analytics...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="admin-analytics">
      <div className="container">
        <h1 className="page-title">Analytics Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon revenue">
              <FaDollarSign />
            </div>
            <div className="stat-info">
              <h3>Total Revenue</h3>
              <p className="stat-value">${stats.stats.totalRevenue.toFixed(2)}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orders">
              <FaShoppingBag />
            </div>
            <div className="stat-info">
              <h3>Total Orders</h3>
              <p className="stat-value">{stats.stats.totalOrders}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon products">
              <FaBox />
            </div>
            <div className="stat-info">
              <h3>Total Products</h3>
              <p className="stat-value">{stats.stats.totalProducts}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon users">
              <FaUsers />
            </div>
            <div className="stat-info">
              <h3>Total Users</h3>
              <p className="stat-value">{stats.stats.totalUsers}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon reviews">
              <FaStar />
            </div>
            <div className="stat-info">
              <h3>Total Reviews</h3>
              <p className="stat-value">{stats.stats.totalReviews}</p>
            </div>
          </div>
        </div>

        <div className="dashboard-sections">
          <div className="dashboard-section">
            <h2>Recent Orders</h2>
            <div className="recent-orders">
              {stats.recentOrders.length === 0 ? (
                <p className="no-data">No recent orders</p>
              ) : (
                <table className="analytics-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentOrders.map(order => (
                      <tr key={order._id}>
                        <td>#{order._id.slice(-8)}</td>
                        <td>{order.user?.firstname} {order.user?.lastname}</td>
                        <td>${order.totalPrice.toFixed(2)}</td>
                        <td>
                          <span className={`status-badge ${order.status}`}>
                            {order.status}
                          </span>
                        </td>
                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          <div className="dashboard-section">
            <h2>Top Products</h2>
            <div className="top-products">
              {stats.topProducts.length === 0 ? (
                <p className="no-data">No products yet</p>
              ) : (
                <div className="products-list">
                  {stats.topProducts.map(product => (
                    <div key={product._id} className="product-item">
                      <img
                        src={product.image && product.image.startsWith('http') ? product.image : `http://localhost:5000${product.image || '/uploads/default-product.png'}`}
                        alt={product.title}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/60x60?text=No+Image';
                        }}
                      />
                      <div className="product-info">
                        <h4>{product.title}</h4>
                        <p>${product.price.toFixed(2)}</p>
                      </div>
                      <div className="product-rating">
                        <FaStar className="star" />
                        <span>{product.averageRating.toFixed(1)}</span>
                        <span className="reviews-count">({product.numReviews})</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="dashboard-section">
            <h2>Orders by Status</h2>
            <div className="orders-by-status">
              {stats.ordersByStatus.map(item => (
                <div key={item._id} className="status-item">
                  <span className="status-label">{item._id}</span>
                  <div className="status-bar">
                    <div
                      className="status-fill"
                      style={{ width: `${(item.count / stats.stats.totalOrders) * 100}%` }}
                    />
                  </div>
                  <span className="status-count">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-section">
            <h2>Revenue by Month</h2>
            <div className="revenue-chart">
              {stats.revenueByMonth.length === 0 ? (
                <p className="no-data">No revenue data yet</p>
              ) : (
                <div className="revenue-list">
                  {stats.revenueByMonth.map(item => (
                    <div key={item._id} className="revenue-item">
                      <div className="revenue-month">{item._id}</div>
                      <div className="revenue-bar-container">
                        <div
                          className="revenue-bar"
                          style={{
                            width: `${(item.revenue / Math.max(...stats.revenueByMonth.map(r => r.revenue))) * 100}%`
                          }}
                        />
                      </div>
                      <div className="revenue-info">
                        <span className="revenue-amount">${item.revenue.toFixed(2)}</span>
                        <span className="revenue-orders">{item.orders} orders</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;

