import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const AboutStats: React.FC = () => {
  return (
    <div className="theme-accent-bg" style={{ width: '100vw', marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}>
      <Container>
        <Row className="align-items-center py-5">
        {/* Left Section - Image (45% width) */}
        <Col lg={5} className="mb-4 mb-lg-0">
          <div className="text-center">
            <img
              src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/stats-count.jpg"
              alt="Beautiful plant arrangement with books"
              className="img-fluid"
              loading="lazy"
              style={{ 
                maxHeight: '500px', 
                objectFit: 'cover',
                borderRadius: '12px'
              }}
            />
          </div>
        </Col>
        
        {/* Right Section - Text and Stats (55% width) */}
        <Col lg={7}>
          <div className="ps-lg-4">
            {/* Headline */}
            <h2 
              className="fw-bold mb-4"
              style={{ 
                fontSize: '2.5rem',
                lineHeight: '1.2',
                color: '#222222'
              }}
            >
              Your Premier<br />
              Destination for All<br />
              Green.
            </h2>
            
            {/* Description */}
            <p 
              className="mb-4"
              style={{ 
                fontSize: '1.1rem',
                lineHeight: '1.6',
                color: '#454545'
              }}
            >
              At Urban Jungle Co., we believe in the transformative power of plants. 
              Whether you're a seasoned gardener or just starting your green journey, 
              our curated selection of plants will inspire and enrich your living space.
            </p>
            
            {/* Separator Line */}
            <hr className="my-4" style={{ 
              borderColor: '#d1d1d1',
              borderWidth: '1px',
              opacity: 0.6
            }} />
            
            {/* Stats */}
            <Row className="g-4">
              <Col xs={6}>
                <div>
                  <div 
                    className="fw-bold"
                    style={{ 
                      fontSize: '3.5rem',
                      lineHeight: '1',
                      color: '#222222'
                    }}
                  >
                    98%
                  </div>
                  <div 
                    style={{ 
                      fontSize: '1rem',
                      color: '#454545',
                      marginTop: '8px'
                    }}
                  >
                    Customer Satisfaction
                  </div>
                </div>
              </Col>
              <Col xs={6}>
                <div>
                  <div 
                    className="fw-bold"
                    style={{ 
                      fontSize: '3.5rem',
                      lineHeight: '1',
                      color: '#222222'
                    }}
                  >
                    103K
                  </div>
                  <div 
                    style={{ 
                      fontSize: '1rem',
                      color: '#454545',
                      marginTop: '8px'
                    }}
                  >
                    Plants Sold
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AboutStats;