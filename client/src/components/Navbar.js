import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { useTheme } from '../hooks/useTheme';
import { FaShoppingBag, FaUser, FaSignOutAlt, FaBars, FaTimes, FaShoppingCart, FaMoon, FaSun, FaHeart } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { getCartItemsCount } = useCart();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const cartCount = getCartItemsCount();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
          <FaShoppingBag className="logo-icon" />
          <span>ProductHub</span>
        </Link>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/products" onClick={() => setMobileMenuOpen(false)}>
              Products
            </Link>
          </li>
          <li>
            <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="cart-link">
              <FaShoppingCart /> Cart
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </li>
          {user && (
            <>
              <li>
                <Link to="/wishlist" onClick={() => setMobileMenuOpen(false)} className="wishlist-link">
                  <FaHeart /> Wishlist
                </Link>
              </li>
              <li>
                <Link to="/orders" onClick={() => setMobileMenuOpen(false)}>
                  My Orders
                </Link>
              </li>
            </>
          )}
          <li>
            <button onClick={toggleTheme} className="theme-toggle" title={isDarkMode ? 'Light Mode' : 'Dark Mode'}>
              {isDarkMode ? <FaSun /> : <FaMoon />}
            </button>
          </li>
          {user && isAdmin() && (
            <>
              <li>
                <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
                  Admin Panel
                </Link>
              </li>
              <li>
                <Link to="/admin/orders" onClick={() => setMobileMenuOpen(false)}>
                  Manage Orders
                </Link>
              </li>
              <li>
                <Link to="/admin/analytics" onClick={() => setMobileMenuOpen(false)}>
                  Analytics
                </Link>
              </li>
            </>
          )}
          {user ? (
            <>
              <li>
                <Link to="/profile" onClick={() => setMobileMenuOpen(false)}>
                  <FaUser /> Profile
                </Link>
              </li>
              <li className="user-info">
                <FaUser className="user-icon" />
                <span>{user.firstname} {user.lastname}</span>
                {isAdmin() && <span className="badge-admin">Admin</span>}
              </li>
              <li>
                <button onClick={handleLogout} className="btn-logout">
                  <FaSignOutAlt /> Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="btn-register" onClick={() => setMobileMenuOpen(false)}>
                  Sign Up
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

