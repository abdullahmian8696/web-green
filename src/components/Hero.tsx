import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaShieldAlt, FaTruck, FaHeart, FaStar } from 'react-icons/fa';

const Hero: React.FC = () => {
  return (
    <div 
      className="hero-section position-relative d-flex align-items-center justify-content-center"
      style={{
        minHeight: '100vh',
        backgroundImage: 'url("https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&h=1080&fit=crop&crop=center")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        paddingTop: '120px' // Add space for the overlaid header
      }}
    >
      {/* Dark Overlay */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}
      />
      
      {/* Content */}
      <div className="position-relative text-center text-white" style={{ zIndex: 2 }}>
        <Container>
          <Row className="justify-content-center">
            <Col lg={8} md={10}>
              {/* Welcome Text */}
              <h6 className="text-uppercase text-white-50 mb-2">Welcome to</h6>
              <h1 className="display-4 fw-bold text-white mb-3">URBAN JUNGLE CO.</h1>
              <p className="lead text-white mb-4">
                Discover the Beauty of Nature at Your Fingertips
              </p>
              <Button 
                className="btn-primary-custom px-5 py-2"
                size="lg"
              >
                Shop Now
              </Button>
              
              {/* Trust Icons */}
              <div className="trust-icons-container mt-5">
                <div className="trust-icon-item text-white-50 small">
                  <FaShieldAlt style={{ color: 'var(--primary-green)' }} />
                  <span>Secure Payment</span>
                </div>
                <div className="trust-icon-item text-white-50 small">
                  <FaTruck style={{ color: 'var(--primary-green)' }} />
                  <span>Free Shipping</span>
                </div>
                <div className="trust-icon-item text-white-50 small">
                  <FaHeart style={{ color: 'var(--primary-green)' }} />
                  <span>Delivered with Care</span>
                </div>
                <div className="trust-icon-item text-white-50 small">
                  <FaStar style={{ color: 'var(--primary-green)' }} />
                  <span>Excellent Service</span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Hero;