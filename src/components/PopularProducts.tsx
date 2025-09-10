import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { FaShoppingCart, FaStar } from 'react-icons/fa';
import type { Product } from '../types';
import { useCart } from '../contexts/CartContext';

const PopularProducts: React.FC = () => {
  const { addToCart } = useCart();

  const popularProducts: Product[] = [
    {
      id: '1',
      title: 'Desert Bloom',
      price: 70.00,
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-05-400x434.jpg',
      category: 'Indoor Plants',
      rating: 0,
      description: 'A stunning desert plant perfect for modern spaces'
    },
    {
      id: '2',
      title: 'Golden Glow',
      price: 85.00,
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-04.jpg',
      category: 'Indoor Plants',
      rating: 0,
      description: 'Beautiful golden foliage that brightens any room'
    },
    {
      id: '3',
      title: 'Silver Mist',
      price: 92.00,
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-03-400x434.jpg',
      category: 'Indoor Plants',
      rating: 0,
      description: 'Elegant silver-variegated leaves with white flowers'
    }
  ];

  const renderStars = (rating: number = 0) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={index < rating ? 'text-warning' : 'text-muted'}
        size={14}
        style={{ color: index < rating ? '#ffc107' : '#d1d1d1' }}
      />
    ));
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
  };

  const handleViewDetails = (product: Product) => {
    console.log('View details for:', product.title);
    // Add modal or navigation logic here
  };

  return (
    <div className="bg-transparent py-5">
      <Container>
        <Row className="mb-5">
          <Col className="text-center">
            <h2 className="fw-bold text-dark mb-3">Popular Products</h2>
            <p className="text-muted">Discover our most loved plant varieties</p>
          </Col>
        </Row>

        <Row className="g-4">
          {popularProducts.map((product) => (
            <Col key={product.id} xs={12} sm={6} lg={4}>
              <Card 
                className="product-card h-100 border-0 shadow-sm"
                style={{ 
                  backgroundColor: 'transparent',
                  boxShadow: 'none'
                }}
              >
                <div className="position-relative overflow-hidden">
                  <Card.Img
                    variant="top"
                    src={product.image}
                    alt={product.title}
                    className="card-img-top"
                    style={{ 
                      height: '300px', 
                      objectFit: 'cover',
                      borderRadius: '12px'
                    }}
                    loading="lazy"
                  />
                  
                  {/* Cart Badge */}
                  <div
                    className="position-absolute top-0 end-0 m-3"
                    style={{
                      width: '40px',
                      height: '40px',
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      border: '1px solid rgba(0, 0, 0, 0.1)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      backdropFilter: 'blur(10px)',
                      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
                    }}
                    onClick={() => handleAddToCart(product)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--primary-green)';
                      e.currentTarget.style.borderColor = 'var(--primary-green)';
                      e.currentTarget.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
                      e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.1)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                    aria-label={`Add ${product.title} to cart`}
                    role="button"
                    tabIndex={0}
                  >
                    <FaShoppingCart size={16} style={{ color: '#666' }} />
                  </div>
                </div>
                
                <Card.Body 
                  className="d-flex flex-column p-4"
                  style={{ backgroundColor: 'transparent' }}
                >
                  {/* Rating */}
                  <div className="d-flex justify-content-center mb-3">
                    {renderStars(product.rating)}
                  </div>
                  
                  {/* Product Title */}
                  <Card.Title 
                    className="text-center fw-bold text-dark mb-2"
                    style={{ fontSize: '1.1rem', lineHeight: '1.3' }}
                  >
                    {product.title}
                  </Card.Title>
                  
                  {/* Category */}
                  <Card.Text className="text-center text-muted small mb-3">
                    {product.category}
                  </Card.Text>
                  
                  {/* Price and View Details */}
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <span className="fw-bold fs-5" style={{ color: 'var(--primary-green)' }}>
                      ${product.price.toFixed(2)}
                    </span>
                    <Button
                      variant="outline-success"
                      size="sm"
                      onClick={() => handleViewDetails(product)}
                      style={{ 
                        borderRadius: '20px',
                        padding: '6px 16px',
                        fontSize: '0.8rem',
                        fontWeight: '500',
                        borderColor: 'var(--primary-green)', 
                        color: 'var(--primary-green)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'var(--primary-green)';
                        e.currentTarget.style.borderColor = 'var(--primary-green)';
                        e.currentTarget.style.color = 'white';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.borderColor = 'var(--primary-green)';
                        e.currentTarget.style.color = 'var(--primary-green)';
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default PopularProducts;
