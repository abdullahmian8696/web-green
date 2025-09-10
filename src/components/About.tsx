import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const About: React.FC = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section 
        className="about-hero position-relative d-flex align-items-center justify-content-center"
        style={{
          minHeight: '80vh',
          backgroundImage: 'linear-gradient(to right, rgba(0, 18, 25, 0.7), rgba(0, 18, 25, 0.5)), url(https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/about-bg.jpg)',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed'
        }}
      >
        <Container className="text-center">
          <h1 className="display-1 fw-light text-white mb-4" style={{ 
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)',
            letterSpacing: '0.02em',
            lineHeight: '1.2',
            fontWeight: '300'
          }}>
            About Us
          </h1>
          <p className="lead text-white-50 mb-0" style={{ 
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)',
            fontSize: '1.3rem',
            fontWeight: '200',
            maxWidth: '600px',
            margin: '0 auto',
            opacity: '0.9'
          }}>
            We are Passionate About Our Work
          </p>
        </Container>
      </section>

      {/* About Content Section */}
      <section className="py-5">
        <Container>
          <Row className="align-items-center">
            {/* Left Side - Image */}
            <Col lg={6} className="mb-4 mb-lg-0">
              <div className="about-image-container">
                <img
                  src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/about-us.jpg"
                  alt="Urban Jungle Co. Plants"
                  className="img-fluid rounded-3 shadow-lg"
                  style={{
                    width: '100%',
                    height: '500px',
                    objectFit: 'cover'
                  }}
                />
              </div>
            </Col>

            {/* Right Side - Content */}
            <Col lg={6}>
              <div className="about-content ps-lg-4">
                <h2 className="display-5 fw-bold text-dark mb-4" style={{ lineHeight: '1.2' }}>
                  We strive to provide our<br />
                  customers with the<br />
                  highest quality
                </h2>
                
                <p className="text-muted mb-4" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                  Urban Jungle Co. was founded in 1960 by a group of plant enthusiasts who
                  recognized the positive impact that plants can have on our lives. Whether
                  it's purifying the air, reducing stress, or simply adding a touch of beauty to
                  your environment, plants are more than just decoration—they're a lifestyle.
                </p>

                {/* Separator Line */}
                <hr className="my-4" style={{ borderColor: '#e9ecef', borderWidth: '1px' }} />

                {/* Quote Section */}
                <blockquote className="blockquote mb-4">
                  <p className="mb-3" style={{ 
                    fontSize: '1rem', 
                    fontStyle: 'italic', 
                    color: '#6c757d',
                    lineHeight: '1.6'
                  }}>
                    "We love what we do & create partnerships with our clients to ensure their
                    digital transformation is positioned for long-term success."
                  </p>
                  
                  {/* Profile Section */}
                  <div className="d-flex align-items-center">
                    <img
                      src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/testimonial.png"
                      alt="Karen Lynn"
                      className="rounded-circle me-3"
                      style={{
                        width: '50px',
                        height: '50px',
                        objectFit: 'cover'
                      }}
                    />
                    <div>
                      <h6 className="mb-0 fw-bold text-dark">Karen Lynn</h6>
                      <small className="text-muted">CEO & Co-founder @ Company</small>
                    </div>
                  </div>
                </blockquote>
          </div>
        </Col>
      </Row>
    </Container>
  </section>

  {/* Core Values Section */}
  <section className="py-5 theme-accent-bg" style={{ 
    minHeight: '80vh',
    paddingTop: '100px',
    paddingBottom: '100px'
  }}>
    <Container>
      <div className="text-center mb-5">
        <h2 className="fw-bold text-dark mb-4" style={{ 
          fontSize: '3rem',
          lineHeight: '1.1',
          fontWeight: '700',
          color: '#1a1a1a'
        }}>
          Our Core Values that Drive<br />Everything We Do
        </h2>
      </div>
      
      <Row className="g-5">
        {/* Value 1: Passionate About Work */}
        <Col xs={12} md={6} lg={4}>
          <div className="d-flex align-items-start" style={{ gap: '20px' }}>
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ 
                width: '60px', 
                height: '60px', 
                backgroundColor: '#000000',
                color: 'white',
                boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)'
              }}
            >
              <svg width="22" height="22" viewBox="0 0 512 512" fill="currentColor">
                <path d="M239.1 6.3l-208 78c-18.7 7-31.1 25-31.1 45v225.1c0 18.2 10.3 34.8 26.5 42.9l208 104c13.5 6.8 29.4 6.8 42.9 0l208-104c16.3-8.1 26.5-24.8 26.5-42.9V129.3c0-20-12.4-37.9-31.1-44.9l-208-78C262 2.2 250 2.2 239.1 6.3zM256 68.4l192 72v1.1l-192 78-192-78v-1.1l192-72zm32 356V275.5l160-65v133.9l-160 80z" 
                      style={{ 
                        filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.4))',
                        transform: 'perspective(100px) rotateX(15deg) rotateY(15deg)'
                      }}/>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.2rem', fontWeight: '700', color: '#1a1a1a' }}>Passionate About Work</h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5', color: '#2d3748' }}>
                Passion for work is a enthusiasm and excitement for what you do.
              </p>
            </div>
          </div>
        </Col>

        {/* Value 2: Creative team members */}
        <Col xs={12} md={6} lg={4}>
          <div className="d-flex align-items-start" style={{ gap: '20px' }}>
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ 
                width: '60px', 
                height: '60px', 
                backgroundColor: '#000000',
                color: 'white',
                boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)'
              }}
            >
              <svg width="22" height="22" viewBox="0 0 512 512" fill="currentColor">
                <path d="M239.1 6.3l-208 78c-18.7 7-31.1 25-31.1 45v225.1c0 18.2 10.3 34.8 26.5 42.9l208 104c13.5 6.8 29.4 6.8 42.9 0l208-104c16.3-8.1 26.5-24.8 26.5-42.9V129.3c0-20-12.4-37.9-31.1-44.9l-208-78C262 2.2 250 2.2 239.1 6.3zM256 68.4l192 72v1.1l-192 78-192-78v-1.1l192-72zm32 356V275.5l160-65v133.9l-160 80z" 
                      style={{ 
                        filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.4))',
                        transform: 'perspective(100px) rotateX(15deg) rotateY(15deg)'
                      }}/>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.2rem', fontWeight: '700', color: '#1a1a1a' }}>Creative team members</h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5', color: '#2d3748' }}>
                A creative team is to design and execute campaigns & encourage
              </p>
            </div>
          </div>
        </Col>

        {/* Value 3: Innovation solutions */}
        <Col xs={12} md={6} lg={4}>
          <div className="d-flex align-items-start" style={{ gap: '20px' }}>
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ 
                width: '60px', 
                height: '60px', 
                backgroundColor: '#000000',
                color: 'white',
                boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)'
              }}
            >
              <svg width="22" height="22" viewBox="0 0 512 512" fill="currentColor">
                <path d="M239.1 6.3l-208 78c-18.7 7-31.1 25-31.1 45v225.1c0 18.2 10.3 34.8 26.5 42.9l208 104c13.5 6.8 29.4 6.8 42.9 0l208-104c16.3-8.1 26.5-24.8 26.5-42.9V129.3c0-20-12.4-37.9-31.1-44.9l-208-78C262 2.2 250 2.2 239.1 6.3zM256 68.4l192 72v1.1l-192 78-192-78v-1.1l192-72zm32 356V275.5l160-65v133.9l-160 80z" 
                      style={{ 
                        filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.4))',
                        transform: 'perspective(100px) rotateX(15deg) rotateY(15deg)'
                      }}/>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.2rem', fontWeight: '700', color: '#1a1a1a' }}>Innovation solutions</h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5', color: '#2d3748' }}>
                Using either completely concepts finding new ways of using existing
              </p>
            </div>
          </div>
        </Col>

        {/* Value 4: Quality products */}
        <Col xs={12} md={6} lg={4}>
          <div className="d-flex align-items-start" style={{ gap: '20px' }}>
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ 
                width: '60px', 
                height: '60px', 
                backgroundColor: '#000000',
                color: 'white',
                boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)'
              }}
            >
              <svg width="22" height="22" viewBox="0 0 512 512" fill="currentColor">
                <path d="M239.1 6.3l-208 78c-18.7 7-31.1 25-31.1 45v225.1c0 18.2 10.3 34.8 26.5 42.9l208 104c13.5 6.8 29.4 6.8 42.9 0l208-104c16.3-8.1 26.5-24.8 26.5-42.9V129.3c0-20-12.4-37.9-31.1-44.9l-208-78C262 2.2 250 2.2 239.1 6.3zM256 68.4l192 72v1.1l-192 78-192-78v-1.1l192-72zm32 356V275.5l160-65v133.9l-160 80z" 
                      style={{ 
                        filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.4))',
                        transform: 'perspective(100px) rotateX(15deg) rotateY(15deg)'
                      }}/>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.2rem', fontWeight: '700', color: '#1a1a1a' }}>Quality products</h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5', color: '#2d3748' }}>
                Product quality refers to how well a product satisfies our customer
              </p>
            </div>
          </div>
        </Col>

        {/* Value 5: Customer satisfaction */}
        <Col xs={12} md={6} lg={4}>
          <div className="d-flex align-items-start" style={{ gap: '20px' }}>
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ 
                width: '60px', 
                height: '60px', 
                backgroundColor: '#000000',
                color: 'white',
                boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)'
              }}
            >
              <svg width="22" height="22" viewBox="0 0 512 512" fill="currentColor">
                <path d="M239.1 6.3l-208 78c-18.7 7-31.1 25-31.1 45v225.1c0 18.2 10.3 34.8 26.5 42.9l208 104c13.5 6.8 29.4 6.8 42.9 0l208-104c16.3-8.1 26.5-24.8 26.5-42.9V129.3c0-20-12.4-37.9-31.1-44.9l-208-78C262 2.2 250 2.2 239.1 6.3zM256 68.4l192 72v1.1l-192 78-192-78v-1.1l192-72zm32 356V275.5l160-65v133.9l-160 80z" 
                      style={{ 
                        filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.4))',
                        transform: 'perspective(100px) rotateX(15deg) rotateY(15deg)'
                      }}/>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.2rem', fontWeight: '700', color: '#1a1a1a' }}>Customer satisfaction</h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5', color: '#2d3748' }}>
                Happy customers are delighted because of the customer service
              </p>
            </div>
          </div>
        </Col>

        {/* Value 6: Simplicity interface */}
        <Col xs={12} md={6} lg={4}>
          <div className="d-flex align-items-start" style={{ gap: '20px' }}>
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ 
                width: '60px', 
                height: '60px', 
                backgroundColor: '#000000',
                color: 'white',
                boxShadow: '0 3px 10px rgba(0, 0, 0, 0.2)'
              }}
            >
              <svg width="22" height="22" viewBox="0 0 512 512" fill="currentColor">
                <path d="M239.1 6.3l-208 78c-18.7 7-31.1 25-31.1 45v225.1c0 18.2 10.3 34.8 26.5 42.9l208 104c13.5 6.8 29.4 6.8 42.9 0l208-104c16.3-8.1 26.5-24.8 26.5-42.9V129.3c0-20-12.4-37.9-31.1-44.9l-208-78C262 2.2 250 2.2 239.1 6.3zM256 68.4l192 72v1.1l-192 78-192-78v-1.1l192-72zm32 356V275.5l160-65v133.9l-160 80z" 
                      style={{ 
                        filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.4))',
                        transform: 'perspective(100px) rotateX(15deg) rotateY(15deg)'
                      }}/>
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.2rem', fontWeight: '700', color: '#1a1a1a' }}>Simplicity interface</h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.5', color: '#2d3748' }}>
                Simplicity is used loosely to refer to the need to minimize a process
              </p>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  </section>

  {/* Our Mission Section */}
  <section className="py-5" style={{ backgroundColor: 'white' }}>
    <Container>
      <Row className="align-items-center">
        {/* Left Column - Text Content */}
        <Col lg={6} className="mb-5 mb-lg-0">
          <div className="pe-lg-4">
            <h2 className="fw-bold text-dark mb-4" style={{ 
              fontSize: '2.5rem', 
              lineHeight: '1.2',
              color: '#1a1a1a'
            }}>
              Our Mission
            </h2>
            
            <p className="text-muted mb-4" style={{ 
              fontSize: '1.1rem', 
              lineHeight: '1.6',
              color: '#6b7280'
            }}>
              Our mission is to make the world a greener place, one plant at a time. We strive to provide our customers with the highest quality plants and plant care products, along with the knowledge and support to help them thrive.
            </p>

            {/* Checklist Items */}
            <Row className="g-3">
              <Col xs={6}>
                <div className="d-flex align-items-center">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                    style={{ 
                      width: '24px', 
                      height: '24px', 
                      backgroundColor: 'var(--primary-green)',
                      color: 'white'
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </div>
                  <span className="text-dark fw-medium" style={{ fontSize: '0.95rem' }}>
                    Quality and Variety
                  </span>
                </div>
              </Col>
              
              <Col xs={6}>
                <div className="d-flex align-items-center">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                    style={{ 
                      width: '24px', 
                      height: '24px', 
                      backgroundColor: 'var(--primary-green)',
                      color: 'white'
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </div>
                  <span className="text-dark fw-medium" style={{ fontSize: '0.95rem' }}>
                    Expert Guidance
                  </span>
                </div>
              </Col>
              
              <Col xs={6}>
                <div className="d-flex align-items-center">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                    style={{ 
                      width: '24px', 
                      height: '24px', 
                      backgroundColor: 'var(--primary-green)',
                      color: 'white'
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </div>
                  <span className="text-dark fw-medium" style={{ fontSize: '0.95rem' }}>
                    Sustainable Practices
                  </span>
                </div>
              </Col>
              
              <Col xs={6}>
                <div className="d-flex align-items-center">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                    style={{ 
                      width: '24px', 
                      height: '24px', 
                      backgroundColor: 'var(--primary-green)',
                      color: 'white'
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </div>
                  <span className="text-dark fw-medium" style={{ fontSize: '0.95rem' }}>
                    Experienced Team
                  </span>
                </div>
              </Col>
            </Row>
          </div>
        </Col>

        {/* Right Column - Image */}
        <Col lg={6}>
          <div className="position-relative">
            <img
              src="https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/our-mission.jpg"
              alt="Our Mission - Plants and Interior"
              className="img-fluid rounded-3"
              style={{ 
                width: '100%',
                height: '400px',
                objectFit: 'cover',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
              }}
              loading="lazy"
            />
          </div>
        </Col>
      </Row>
    </Container>
  </section>

  {/* Footer Background Section */}
  <section 
    className="py-5 d-flex align-items-center justify-content-center"
    style={{
      backgroundImage: 'url(https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/footer-bg.jpg)',
      backgroundPosition: 'center center',
      backgroundRepeat: 'no-repeat',
      backgroundSize: 'cover',
      minHeight: '60vh'
    }}
  >
    <Container>
      <Row className="text-center">
        <Col>
          <h2 className="text-white fw-bold mb-4" style={{ 
            fontSize: '3rem', 
            lineHeight: '1.2',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)'
          }}>
            Ready to Find your Perfect Plant?
          </h2>
          
          <p className="text-white mb-4 lead" style={{ 
            fontSize: '1.25rem',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Browse our online store or visit us in person to experience the beauty of nature.
          </p>

          <button 
            className="btn btn-lg fw-bold text-white border-0"
            style={{
              backgroundColor: 'var(--primary-green)',
              padding: '12px 30px',
              borderRadius: '50px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--primary-green-dark)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--primary-green)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
            }}
          >
            Shop Now
          </button>
        </Col>
      </Row>
    </Container>
  </section>
</div>
  );
};

export default About;
