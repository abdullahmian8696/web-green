import React, { useState, useEffect } from 'react';
import { Container, Button } from 'react-bootstrap';
import { FaShoppingCart, FaFacebook, FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa';
import { useCart } from '../contexts/CartContext';

interface HeaderProps {
  onPageChange: (page: string) => void;
  currentPage: string;
}

const Header: React.FC<HeaderProps> = ({ onPageChange, currentPage }) => {
  const { getTotalItems } = useCart();
  const cartCount = getTotalItems();
  const [badgePulse, setBadgePulse] = useState(false);

  // Trigger pulse animation when cart count changes
  useEffect(() => {
    if (cartCount > 0) {
      setBadgePulse(true);
      const timer = setTimeout(() => setBadgePulse(false), 600);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  return (
    <header className="position-absolute w-100" style={{ zIndex: 1000 }}>
      {/* Top Bar */}
      <div className="py-2">
        <Container>
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-3">
              <span className="text-sm text-white-50">Welcome to Urban Jungle Co.</span>
            </div>
            <div className="d-flex align-items-center gap-3">
              <div className="d-flex gap-3">
                <a href="#" className="text-white social-icon" aria-label="Facebook">
                  <FaFacebook size={16} />
                </a>
                <a href="#" className="text-white social-icon" aria-label="Instagram">
                  <FaInstagram size={16} />
                </a>
                <a href="#" className="text-white social-icon" aria-label="YouTube">
                  <FaYoutube size={16} />
                </a>
                <a href="#" className="text-white social-icon" aria-label="Twitter">
                  <FaTwitter size={16} />
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Header */}
      <Container className="py-3">
        <div className="d-flex justify-content-between align-items-center">
          {/* Logo */}
          <div className="d-flex align-items-center">
            <img
              src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/header-logo.svg"
              alt="Urban Jungle Co. Logo"
              style={{
                height: '45px',
                width: 'auto'
              }}
              loading="lazy"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="d-none d-lg-flex align-items-center gap-4">
            <button 
              onClick={() => onPageChange('home')} 
              className={`text-decoration-none fw-medium border-0 bg-transparent ${currentPage === 'home' ? 'text-success' : 'text-white'}`}
              style={{ cursor: 'pointer' }}
            >
              Home
            </button>
            <button 
              onClick={() => onPageChange('shop')} 
              className={`text-decoration-none fw-medium border-0 bg-transparent ${currentPage === 'shop' ? 'text-success' : 'text-white'}`}
              style={{ cursor: 'pointer' }}
            >
              Shop
            </button>
            <button 
              onClick={() => onPageChange('about')} 
              className={`text-decoration-none fw-medium border-0 bg-transparent ${currentPage === 'about' ? 'text-success' : 'text-white'}`}
              style={{ cursor: 'pointer' }}
            >
              About
            </button>
            <button 
              onClick={() => onPageChange('contact')} 
              className={`text-decoration-none fw-medium border-0 bg-transparent ${currentPage === 'contact' ? 'text-success' : 'text-white'}`}
              style={{ cursor: 'pointer' }}
            >
              Contact
            </button>
            
                {/* Cart */}
                <div className="d-flex align-items-center gap-2 cart-container" style={{ cursor: 'pointer' }}>
                  <div className="cart-icon-wrapper">
                    <FaShoppingCart size={20} className="text-white cart-icon" />
                  </div>
                  <span className="text-white fw-medium cart-text">Cart</span>
                  {cartCount > 0 && (
                    <span className={`bg-white text-dark rounded-circle d-flex align-items-center justify-content-center fw-bold cart-badge ${badgePulse ? 'pulse' : ''}`} 
                          style={{ width: '20px', height: '20px', fontSize: '12px' }}>
                      {cartCount}
                    </span>
                  )}
                </div>
          </nav>

          {/* Mobile Menu */}
          <div className="d-lg-none d-flex align-items-center gap-3">
            <div className="d-flex align-items-center gap-2 cart-container" style={{ cursor: 'pointer' }}>
              <div className="cart-icon-wrapper">
                <FaShoppingCart size={18} className="text-white cart-icon" />
              </div>
              <span className="text-white fw-medium small cart-text">Cart</span>
              {cartCount > 0 && (
                <span className={`bg-white text-dark rounded-circle d-flex align-items-center justify-content-center fw-bold cart-badge ${badgePulse ? 'pulse' : ''}`} 
                      style={{ width: '18px', height: '18px', fontSize: '10px' }}>
                  {cartCount}
                </span>
              )}
            </div>
            <Button variant="outline-light" className="btn-sm">
              <span className="navbar-toggler-icon"></span>
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
};

export default Header;