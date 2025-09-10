import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaStar, FaShoppingCart } from 'react-icons/fa';

const Shop: React.FC = () => {
  return (
    <div className="shop-page">
      {/* Hero Section */}
      <section 
        className="shop-hero position-relative d-flex align-items-center justify-content-center"
        style={{
          minHeight: '80vh',
          backgroundImage: 'linear-gradient(to right, rgba(0, 18, 25, 0.6), rgba(0, 18, 25, 0.6)), url(https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/shop-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <Container className="text-center">
          <h1 className="display-2 fw-bold text-white mb-4" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)' }}>
            Shop
          </h1>
          <p className="lead text-white-50" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)' }}>
            Discover our premium collection of plants and gardening essentials
          </p>
        </Container>
      </section>

      {/* Shop Content */}
      <section className="py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold text-dark mb-3">Our Plant Collection</h2>
            <p className="text-muted">Explore our carefully curated selection of indoor and outdoor plants</p>
          </div>
          
          {/* Product Cards */}
          <Row className="g-4">
            <Col xs={12} sm={6} lg={4}>
              <Card className="shop-product-card h-100 border-0">
                <div className="position-relative overflow-hidden">
                  <Card.Img
                    variant="top"
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-05-400x434.jpg"
                    alt="Desert Bloom"
                    className="shop-product-image"
                    loading="lazy"
                  />
                  <div className="shop-product-overlay">
                    <button className="shop-cart-btn">
                      <FaShoppingCart size={16} />
                    </button>
                  </div>
                </div>
                <Card.Body className="text-center">
                  <Card.Title className="fw-bold text-dark mb-2">Desert Bloom</Card.Title>
                  <p className="text-muted small mb-2">Indoor Plants</p>
                  <div className="d-flex justify-content-center align-items-center mb-3">
                    <div className="d-flex text-warning me-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} size={14} />
                      ))}
                    </div>
                    <span className="text-muted small">(0)</span>
                  </div>
                  <h5 className="text-success fw-bold mb-0">$70.00</h5>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} lg={4}>
              <Card className="shop-product-card h-100 border-0">
                <div className="position-relative overflow-hidden">
                  <Card.Img
                    variant="top"
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-04.jpg"
                    alt="Golden Glow"
                    className="shop-product-image"
                    loading="lazy"
                  />
                  <div className="shop-product-overlay">
                    <button className="shop-cart-btn">
                      <FaShoppingCart size={16} />
                    </button>
                  </div>
                </div>
                <Card.Body className="text-center">
                  <Card.Title className="fw-bold text-dark mb-2">Golden Glow</Card.Title>
                  <p className="text-muted small mb-2">Indoor Plants</p>
                  <div className="d-flex justify-content-center align-items-center mb-3">
                    <div className="d-flex text-warning me-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} size={14} />
                      ))}
                    </div>
                    <span className="text-muted small">(0)</span>
                  </div>
                  <h5 className="text-success fw-bold mb-0">$85.00</h5>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} lg={4}>
              <Card className="shop-product-card h-100 border-0">
                <div className="position-relative overflow-hidden">
                  <Card.Img
                    variant="top"
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-03-400x434.jpg"
                    alt="Silver Mist"
                    className="shop-product-image"
                    loading="lazy"
                  />
                  <div className="shop-product-overlay">
                    <button className="shop-cart-btn">
                      <FaShoppingCart size={16} />
                    </button>
                  </div>
                </div>
                <Card.Body className="text-center">
                  <Card.Title className="fw-bold text-dark mb-2">Silver Mist</Card.Title>
                  <p className="text-muted small mb-2">Indoor Plants</p>
                  <div className="d-flex justify-content-center align-items-center mb-3">
                    <div className="d-flex text-warning me-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} size={14} />
                      ))}
                    </div>
                    <span className="text-muted small">(0)</span>
                  </div>
                  <h5 className="text-success fw-bold mb-0">$92.00</h5>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} lg={4}>
              <Card className="shop-product-card h-100 border-0">
                <div className="position-relative overflow-hidden">
                  <Card.Img
                    variant="top"
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-02-400x432.jpg"
                    alt="Starlight Succulent"
                    className="shop-product-image"
                    loading="lazy"
                  />
                  <div className="shop-product-overlay">
                    <button className="shop-cart-btn">
                      <FaShoppingCart size={16} />
                    </button>
                  </div>
                </div>
                <Card.Body className="text-center">
                  <Card.Title className="fw-bold text-dark mb-2">Starlight Succulent</Card.Title>
                  <p className="text-muted small mb-2">Indoor Plants</p>
                  <div className="d-flex justify-content-center align-items-center mb-3">
                    <div className="d-flex text-warning me-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} size={14} />
                      ))}
                    </div>
                    <span className="text-muted small">(0)</span>
                  </div>
                  <h5 className="text-success fw-bold mb-0">$95.00</h5>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} lg={4}>
              <Card className="shop-product-card h-100 border-0">
                <div className="position-relative overflow-hidden">
                  <Card.Img
                    variant="top"
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-06-400x434.jpg"
                    alt="Tropical Breeze"
                    className="shop-product-image"
                    loading="lazy"
                  />
                  <div className="shop-product-overlay">
                    <button className="shop-cart-btn">
                      <FaShoppingCart size={16} />
                    </button>
                  </div>
                </div>
                <Card.Body className="text-center">
                  <Card.Title className="fw-bold text-dark mb-2">Tropical Breeze</Card.Title>
                  <p className="text-muted small mb-2">Indoor Plants</p>
                  <div className="d-flex justify-content-center align-items-center mb-3">
                    <div className="d-flex text-warning me-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} size={14} />
                      ))}
                    </div>
                    <span className="text-muted small">(0)</span>
                  </div>
                  <h5 className="text-success fw-bold mb-0">$80.00</h5>
                </Card.Body>
              </Card>
            </Col>

            <Col xs={12} sm={6} lg={4}>
              <Card className="shop-product-card h-100 border-0">
                <div className="position-relative overflow-hidden">
                  <Card.Img
                    variant="top"
                    src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-01-400x434.jpg"
                    alt="Zen Bamboo Grove"
                    className="shop-product-image"
                    loading="lazy"
                  />
                  <div className="shop-product-overlay">
                    <button className="shop-cart-btn">
                      <FaShoppingCart size={16} />
                    </button>
                  </div>
                </div>
                <Card.Body className="text-center">
                  <Card.Title className="fw-bold text-dark mb-2">Zen Bamboo Grove</Card.Title>
                  <p className="text-muted small mb-2">Indoor Plants</p>
                  <div className="d-flex justify-content-center align-items-center mb-3">
                    <div className="d-flex text-warning me-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} size={14} />
                      ))}
                    </div>
                    <span className="text-muted small">(0)</span>
                  </div>
                  <h5 className="text-success fw-bold mb-0">$90.00</h5>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Call to Action Section */}
      <section 
        className="shop-cta position-relative d-flex align-items-center justify-content-center py-5"
        style={{
          minHeight: '60vh',
          paddingBottom: '80px',
          backgroundImage: 'linear-gradient(to right, rgba(0, 18, 25, 0.6), rgba(0, 18, 25, 0.6)), url(https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/shop-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <Container className="text-center">
          <h2 className="display-4 fw-bold text-white mb-4" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)' }}>
            Ready to Find your Perfect Plant?
          </h2>
          <p className="lead text-white-50 mb-5" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)' }}>
            Browse our online store or visit us in person to experience the beauty of nature.
          </p>
          <button 
            className="btn btn-lg px-5 py-3 fw-bold shop-cta-btn"
            style={{
              backgroundColor: '#c8e67c',
              border: 'none',
              borderRadius: '50px',
              color: 'white',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: '0 6px 20px rgba(200, 230, 124, 0.3)',
              position: 'relative',
              overflow: 'hidden',
              transform: 'translateY(0)',
              fontSize: '1.1rem',
              letterSpacing: '0.5px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#b8d66c';
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(200, 230, 124, 0.5)';
              e.currentTarget.style.letterSpacing = '1px';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#c8e67c';
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(200, 230, 124, 0.3)';
              e.currentTarget.style.letterSpacing = '0.5px';
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
            }}
          >
            <span style={{ position: 'relative', zIndex: 2 }}>Shop Now</span>
          </button>
        </Container>
      </section>
    </div>
  );
};

export default Shop;
