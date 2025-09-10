import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter, FaArrowUp } from 'react-icons/fa';

interface FooterProps {
  onPageChange?: (page: string) => void;
  currentPage?: string;
}

const Footer: React.FC<FooterProps> = ({ onPageChange, currentPage }) => {
  const scrollToTop = () => {
    // Custom smooth scroll with easing function for natural movement
    const startPosition = window.scrollY;
    const duration = 1500; // 1.5 seconds for very smooth scroll
    const startTime = performance.now();
    
    const easeInOutCubic = (t: number) => {
      return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    };
    
    const animateScroll = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeInOutCubic(progress);
      
      window.scrollTo(0, startPosition * (1 - easedProgress));
      
      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };
    
    requestAnimationFrame(animateScroll);
  };

  return (
    <footer className="theme-accent-bg">
      <Container>
        {/* Top Section */}
        <Row className="py-4 align-items-center">
              {/* Logo */}
              <Col lg={4} className="mb-3 mb-lg-0">
                <div className="d-flex align-items-center">
                  <img
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/header-logo.svg"
                    alt="Urban Jungle Co. Logo"
                    style={{
                      height: '40px',
                      width: 'auto',
                      filter: 'brightness(0)' // Makes the logo black
                    }}
                    loading="lazy"
                  />
                </div>
              </Col>

          {/* Navigation Links */}
          <Col lg={4} className="mb-3 mb-lg-0">
            <div className="d-flex justify-content-center gap-4">
              <button 
                onClick={() => onPageChange?.('home')} 
                className={`text-decoration-none fw-medium nav-link-footer border-0 bg-transparent ${currentPage === 'home' ? 'text-success' : 'text-dark'}`}
                style={{ 
                  color: currentPage === 'home' ? 'var(--primary-green)' : '#222222',
                  fontSize: '1rem',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(136, 173, 53, 0.1)';
                  e.currentTarget.style.color = 'var(--primary-green)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(136, 173, 53, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = currentPage === 'home' ? 'var(--primary-green)' : '#222222';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Home
              </button>
              <button 
                onClick={() => onPageChange?.('shop')} 
                className={`text-decoration-none fw-medium nav-link-footer border-0 bg-transparent ${currentPage === 'shop' ? 'text-success' : 'text-dark'}`}
                style={{ 
                  color: currentPage === 'shop' ? 'var(--primary-green)' : '#222222',
                  fontSize: '1rem',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(136, 173, 53, 0.1)';
                  e.currentTarget.style.color = 'var(--primary-green)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(136, 173, 53, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = currentPage === 'shop' ? 'var(--primary-green)' : '#222222';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Shop
              </button>
              <button 
                onClick={() => onPageChange?.('about')} 
                className={`text-decoration-none fw-medium nav-link-footer border-0 bg-transparent ${currentPage === 'about' ? 'text-success' : 'text-dark'}`}
                style={{ 
                  color: currentPage === 'about' ? 'var(--primary-green)' : '#222222',
                  fontSize: '1rem',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(136, 173, 53, 0.1)';
                  e.currentTarget.style.color = 'var(--primary-green)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(136, 173, 53, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = currentPage === 'about' ? 'var(--primary-green)' : '#222222';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                About
              </button>
              <button 
                onClick={() => onPageChange?.('contact')} 
                className={`text-decoration-none fw-medium nav-link-footer border-0 bg-transparent ${currentPage === 'contact' ? 'text-success' : 'text-dark'}`}
                style={{ 
                  color: currentPage === 'contact' ? 'var(--primary-green)' : '#222222',
                  fontSize: '1rem',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(136, 173, 53, 0.1)';
                  e.currentTarget.style.color = 'var(--primary-green)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(136, 173, 53, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = currentPage === 'contact' ? 'var(--primary-green)' : '#222222';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Contact
              </button>
            </div>
          </Col>

          {/* Social Media Icons */}
          <Col lg={4} className="text-lg-end">
            <div className="d-flex justify-content-lg-end justify-content-center gap-3">
              <a 
                href="#" 
                className="text-decoration-none"
                style={{ color: '#222222' }}
                aria-label="Facebook"
              >
                <FaFacebook size={20} />
              </a>
              <a 
                href="#" 
                className="text-decoration-none"
                style={{ color: '#222222' }}
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>
              <a 
                href="#" 
                className="text-decoration-none"
                style={{ color: '#222222' }}
                aria-label="YouTube"
              >
                <FaYoutube size={20} />
              </a>
              <a 
                href="#" 
                className="text-decoration-none"
                style={{ color: '#222222' }}
                aria-label="Twitter"
              >
                <FaTwitter size={20} />
              </a>
        </div>
          </Col>
        </Row>

        {/* Separator Line */}
        <hr 
          className="my-0" 
          style={{ 
            borderColor: '#d1d1d1',
            borderWidth: '1px',
            opacity: 0.6
          }} 
        />

        {/* Bottom Section */}
        <Row className="py-3 align-items-center">
          <Col md={12} className="text-center">
            <p 
              className="mb-0"
              style={{ 
                color: '#454545',
                fontSize: '0.9rem'
              }}
            >
              Copyright © 2025 Generic eCommerce
            </p>
          </Col>
        </Row>
      </Container>

      {/* Scroll to Top Button - Fixed Position */}
      <Button
        className="position-fixed bottom-0 end-0 m-3 scroll-to-top-btn"
        style={{ 
          backgroundColor: 'var(--primary-green)',
          borderColor: 'var(--primary-green)',
          width: '50px',
          height: '50px',
          padding: '0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '12px',
          zIndex: 1000,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '0 4px 12px rgba(136, 173, 53, 0.3)'
        }}
        onClick={(e) => {
          // Add click animation feedback
          e.currentTarget.style.transform = 'translateY(-2px) scale(0.95)';
          setTimeout(() => {
            e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
          }, 100);
          
          // Execute smooth scroll
          scrollToTop();
        }}
        aria-label="Scroll to top"
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(136, 173, 53, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(136, 173, 53, 0.3)';
        }}
      >
        <FaArrowUp size={18} style={{ color: 'white' }} />
      </Button>
    </footer>
  );
};

export default Footer;