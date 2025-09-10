import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import type { Category } from '../types';

const Categories: React.FC = () => {
  const categories: Category[] = [
    {
      id: '1',
      name: 'Houseplants',
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/house-plant.jpg',
      description: 'Perfect for indoor spaces'
    },
    {
      id: '2',
      name: 'Outdoor Plants',
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/outdoor-plant.jpg',
      description: 'Thrive in garden settings'
    },
    {
      id: '3',
      name: 'Succulents',
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/succulents.jpg',
      description: 'Low maintenance beauties'
    },
    {
      id: '4',
      name: 'Desert Bloom',
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/dessert-bloom.jpg',
      description: 'Unique desert varieties'
    }
  ];

  const handleCategoryClick = (category: Category) => {
    console.log('Navigate to category:', category.name);
    // Navigation logic here
  };

  return (
    <div className="bg-transparent py-5">
      <Row className="mb-5">
        <Col className="text-center">
          <h2 className="fw-bold text-dark mb-3">Our Categories</h2>
          <p className="text-muted">Explore our diverse plant collections</p>
        </Col>
      </Row>

      <Row className="g-4">
        {categories.map((category) => (
          <Col key={category.id} xs={12} sm={6} lg={3}>
            <Card 
              className="card-custom h-100 border-0 text-center cursor-pointer"
              onClick={() => handleCategoryClick(category)}
              style={{ 
                cursor: 'pointer',
                backgroundColor: 'transparent',
                boxShadow: 'none'
              }}
            >
              <div className="position-relative overflow-hidden">
                <Card.Img
                  variant="top"
                  src={category.image}
                  alt={category.name}
                  className="card-img-top"
                  style={{ height: '200px', objectFit: 'cover' }}
                  loading="lazy"
                />
                <div 
                  className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                  style={{ 
                    background: 'rgba(0, 0, 0, 0.1)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
                >
                  <div className="bg-white rounded-circle p-3 shadow">
                    <i className="fas fa-arrow-right" style={{ color: 'var(--primary-green)' }}></i>
                  </div>
                </div>
              </div>
              
              <Card.Body 
                className="d-flex flex-column justify-content-center"
                style={{ backgroundColor: 'transparent' }}
              >
                <Card.Title className="fw-bold text-dark mb-0">
                  {category.name}
                </Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Categories;