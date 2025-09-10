import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

const FlashSale: React.FC = () => {
  return (
    <div 
      className="py-6 text-white position-relative"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&h=600&fit=crop&crop=center")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        minHeight: '400px'
      }}
    >
      {/* Dark Overlay */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
      />
      
      <Container className="position-relative">
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <h2 className="fw-bold mb-3" style={{ fontSize: '2.5rem' }}>
              Flash Sale: Up to 50% Off
            </h2>
            <h3 className="fw-bold mb-4" style={{ fontSize: '2rem' }}>
              On Select Items!
            </h3>
            <p className="lead mb-4">
              Don't miss out on our flash sale event! For a limited time, enjoy up to 50% off on a selection of our best-selling products.
            </p>
            <Button 
              className="btn-primary-custom btn-lg"
              size="lg"
              style={{ 
                borderRadius: '30px',
                padding: '12px 32px',
                fontSize: '1.1rem',
                fontWeight: '600'
              }}
            >
              Shop Now
            </Button>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default FlashSale;