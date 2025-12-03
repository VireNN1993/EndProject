import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { orderAPI } from '../services/api';
import { FaSpinner, FaShoppingBag, FaCheckCircle, FaTruck, FaTimes, FaArrowLeft } from 'react-icons/fa';
import './Orders.css';

const Orders = () => {
  const { id } = useParams();
  const [orders, setOrders] = useState([]);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchOrder(id);
    } else {
      fetchOrders();
    }
  }, [id]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await orderAPI.getMyOrders();
      if (response.data.success) {
        setOrders(response.data.data);
      }
    } catch (error) {
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrder = async (orderId) => {
    setLoading(true);
    try {
      const response = await orderAPI.getById(orderId);
      if (response.data.success) {
        setOrder(response.data.data);
      }
    } catch (error) {
      setError('Order not found');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <FaCheckCircle className="status-icon delivered" />;
      case 'shipped':
        return <FaTruck className="status-icon shipped" />;
      case 'processing':
        return <FaSpinner className="status-icon processing" />;
      case 'cancelled':
        return <FaTimes className="status-icon cancelled" />;
      default:
        return <FaShoppingBag className="status-icon pending" />;
    }
  };

  const getStatusText = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  if (loading) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="loading-container">
            <FaSpinner className="spinner" />
            <p>Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page">
        <div className="container">
          <div className="error-container">
            <p>{error}</p>
            <Link to="/orders" className="btn btn-primary">
              <FaArrowLeft /> Back to Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (id && order) {
    return (
      <div className="orders-page">
        <div className="container">
          <Link to="/orders" className="back-button">
            <FaArrowLeft /> Back to Orders
          </Link>

          <div className="order-details">
            <div className="order-header">
              <h1 className="page-title">Order #{order._id.slice(-8)}</h1>
              <div className="order-status-badge">
                {getStatusIcon(order.status)}
                <span>{getStatusText(order.status)}</span>
              </div>
            </div>

            <div className="order-info-grid">
              <div className="order-section">
                <h2>Order Items</h2>
                <div className="order-items-list">
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item-detail">
                      <img
                        src={item.image && item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image || '/uploads/default-product.png'}`}
                        alt={item.title}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/80x80?text=No+Image';
                        }}
                      />
                      <div className="order-item-detail-info">
                        <h3>{item.title}</h3>
                        <p>Quantity: {item.quantity}</p>
                        <p>Price: ${item.price.toFixed(2)}</p>
                      </div>
                      <div className="order-item-detail-total">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-section">
                <h2>Shipping Address</h2>
                <div className="shipping-address">
                  <p><strong>{order.shippingAddress.fullName}</strong></p>
                  <p>{order.shippingAddress.address}</p>
                  <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                  <p>{order.shippingAddress.country}</p>
                  <p>Phone: {order.shippingAddress.phone}</p>
                </div>
              </div>

              <div className="order-section">
                <h2>Payment Information</h2>
                <div className="payment-info">
                  <p><strong>Payment Method:</strong> {order.paymentMethod.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
                  <p><strong>Payment Status:</strong> {order.isPaid ? 'Paid' : 'Not Paid'}</p>
                  {order.paidAt && <p><strong>Paid At:</strong> {new Date(order.paidAt).toLocaleString()}</p>}
                </div>
              </div>

              <div className="order-section">
                <h2>Order Summary</h2>
                <div className="order-summary">
                  <div className="summary-row">
                    <span>Items</span>
                    <span>${order.itemsPrice.toFixed(2)}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping</span>
                    <span>{order.shippingPrice === 0 ? 'Free' : `$${order.shippingPrice.toFixed(2)}`}</span>
                  </div>
                  <div className="summary-divider"></div>
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>${order.totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="order-date">
                    <p><strong>Order Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="page-title">My Orders</h1>

        {orders.length === 0 ? (
          <div className="no-orders">
            <FaShoppingBag className="empty-icon" />
            <h2>No orders yet</h2>
            <p>Start shopping to see your orders here</p>
            <Link to="/products" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <Link key={order._id} to={`/orders/${order._id}`} className="order-card">
                <div className="order-card-header">
                  <div>
                    <h3>Order #{order._id.slice(-8)}</h3>
                    <p className="order-date">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="order-status">
                    {getStatusIcon(order.status)}
                    <span>{getStatusText(order.status)}</span>
                  </div>
                </div>
                <div className="order-card-items">
                  {order.items.slice(0, 3).map((item, index) => (
                    <div key={index} className="order-card-item">
                      <img
                        src={item.image && item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image || '/uploads/default-product.png'}`}
                        alt={item.title}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/50x50?text=No+Image';
                        }}
                      />
                      <span>{item.title} × {item.quantity}</span>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <p className="more-items">+{order.items.length - 3} more items</p>
                  )}
                </div>
                <div className="order-card-footer">
                  <span className="order-total">Total: ${order.totalPrice.toFixed(2)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;

