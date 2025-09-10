import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaQuoteLeft } from 'react-icons/fa';
import type { Testimonial } from '../types';

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Your Client',
      text: 'I am absolutely thrilled with the service I received from their company! They were attentive, responsive, and genuinely cared about meeting my needs. I highly recommend them.',
      avatar: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/team-02.jpg',
      rating: 5
    },
    {
      id: '2',
      name: 'Your Client',
      text: 'I am absolutely thrilled with the service I received from their company! They were attentive, responsive, and genuinely cared about meeting my needs. I highly recommend them.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      rating: 5
    },
    {
      id: '3',
      name: 'Your Client',
      text: 'I am absolutely thrilled with the service I received from their company! They were attentive, responsive, and genuinely cared about meeting my needs. I highly recommend them.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      rating: 5
    }
  ];

  return (
    <div className="theme-accent-bg" style={{ width: '100vw', marginLeft: 'calc(-50vw + 50%)', marginRight: 'calc(-50vw + 50%)' }}>
      <Container>
        <Row className="py-5">
          {/* Left Section - Title and Subtitle */}
          <Col lg={4} className="mb-4 mb-lg-0">
            <div className="h-100 d-flex flex-column justify-content-center">
              <h2 
                className="fw-bold mb-3"
                style={{ 
                  fontSize: '2.5rem',
                  lineHeight: '1.2',
                  color: '#222222'
                }}
              >
                What Our Customers Say
              </h2>
              <p 
                style={{ 
                  fontSize: '1.1rem',
                  lineHeight: '1.6',
                  color: '#454545'
                }}
              >
                Discover the reasons why people loves us and become your go-to partner.
              </p>
            </div>
          </Col>
          
          {/* Right Section - Testimonial Cards */}
          <Col lg={8}>
            <Row className="g-4">
              {/* Top Row - Two Cards Side by Side */}
              <Col lg={6}>
                <Card 
                  className="h-100 border-0 shadow-sm"
                  style={{ 
                    backgroundColor: 'white',
                    borderRadius: '12px'
                  }}
                >
                  <Card.Body className="p-4 d-flex flex-column">
                    <div className="mb-3">
                      <FaQuoteLeft 
                        size={32}
                        style={{ color: 'var(--primary-green)' }} 
                      />
                    </div>
                    <blockquote className="blockquote mb-4 flex-grow-1">
                      <p 
                        className="text-dark"
                        style={{ 
                          fontSize: '1rem',
                          lineHeight: '1.6',
                          color: '#454545'
                        }}
                      >
                        "{testimonials[0].text}"
                      </p>
                    </blockquote>
                    <div className="d-flex align-items-center">
                      <img
                        src={testimonials[0].avatar}
                        alt={testimonials[0].name}
                        className="rounded-circle me-3"
                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                        loading="lazy"
                      />
                      <div>
                        <h6 
                          className="fw-bold mb-0"
                          style={{ color: '#222222' }}
                        >
                          {testimonials[0].name}
                        </h6>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
              
              <Col lg={6}>
                <Card 
                  className="h-100 border-0 shadow-sm"
                  style={{ 
                    backgroundColor: 'white',
                    borderRadius: '12px'
                  }}
                >
                  <Card.Body className="p-4 d-flex flex-column">
                    <div className="mb-3">
                      <FaQuoteLeft 
                        size={32}
                        style={{ color: 'var(--primary-green)' }} 
                      />
                    </div>
                    <blockquote className="blockquote mb-4 flex-grow-1">
                      <p 
                        className="text-dark"
                        style={{ 
                          fontSize: '1rem',
                          lineHeight: '1.6',
                          color: '#454545'
                        }}
                      >
                        "{testimonials[1].text}"
                      </p>
                    </blockquote>
                    <div className="d-flex align-items-center">
                      <img
                        src={testimonials[1].avatar}
                        alt={testimonials[1].name}
                        className="rounded-circle me-3"
                        style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                        loading="lazy"
                      />
                      <div>
                        <h6 
                          className="fw-bold mb-0"
                          style={{ color: '#222222' }}
                        >
                          {testimonials[1].name}
                        </h6>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
              
              {/* Bottom Row - Single Card Centered */}
              <Col lg={12} className="mt-4">
                <Row className="justify-content-center">
                  <Col lg={6}>
                    <Card 
                      className="border-0 shadow-sm"
                      style={{ 
                        backgroundColor: 'white',
                        borderRadius: '12px'
                      }}
                    >
                      <Card.Body className="p-4 d-flex flex-column">
                        <div className="mb-3">
                          <FaQuoteLeft 
                            size={32}
                            style={{ color: 'var(--primary-green)' }} 
                          />
                        </div>
                        <blockquote className="blockquote mb-4 flex-grow-1">
                          <p 
                            className="text-dark"
                            style={{ 
                              fontSize: '1rem',
                              lineHeight: '1.6',
                              color: '#454545'
                            }}
                          >
                            "Their team exceeded our expectations. Their creative approach and attention to detail brought our vision to life. Highly recommended!"
                          </p>
                        </blockquote>
                        <div className="d-flex align-items-center">
                          <img
                            src={testimonials[2].avatar}
                            alt={testimonials[2].name}
                            className="rounded-circle me-3"
                            style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                            loading="lazy"
                          />
                          <div>
                            <h6 
                              className="fw-bold mb-0"
                              style={{ color: '#222222' }}
                            >
                              {testimonials[2].name}
                            </h6>
                          </div>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </Col>
            </Row>
            </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Testimonials;