import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { FaCreditCard, FaTruck, FaBox, FaHeart } from 'react-icons/fa';
import type { Feature } from '../types';

const Features: React.FC = () => {
  const features: Feature[] = [
    {
      id: '1',
      title: 'Secure Payment',
      description: 'Elementum feugiat diam',
      icon: 'FaCreditCard'
    },
    {
      id: '2',
      title: 'Free Shipping',
      description: 'For $50 order',
      icon: 'FaTruck'
    },
    {
      id: '3',
      title: 'Delivered with Care',
      description: 'Lacinia pellentesque leo',
      icon: 'FaBox'
    },
    {
      id: '4',
      title: 'Excellent Service',
      description: 'Blandit gravida viverra',
      icon: 'FaHeart'
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FaCreditCard':
        return <FaCreditCard size={24} />;
      case 'FaTruck':
        return <FaTruck size={24} />;
      case 'FaBox':
        return <FaBox size={24} />;
      case 'FaHeart':
        return <FaHeart size={24} />;
      default:
        return <FaHeart size={24} />;
    }
  };

  return (
    <div className="bg-white">
      <Row className="g-4">
        {features.map((feature) => (
          <Col key={feature.id} xs={12} sm={6} lg={3}>
            <div className="text-center h-100">
              <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 shadow-sm" 
                   style={{ 
                     width: '80px', 
                     height: '80px',
                     backgroundColor: 'var(--accent-green)',
                     border: '2px solid rgba(136, 173, 53, 0.1)'
                   }}>
                <div style={{ 
                  color: '#333333',
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
                }}>
                  {getIcon(feature.icon)}
                </div>
              </div>
              <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.1rem' }}>{feature.title}</h5>
              <p className="text-muted small mb-0" style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>{feature.description}</p>
            </div>
          </Col>
        ))}
      </Row>
      
      {/* Bottom Separator Line */}
      <div className="mt-5 pt-4">
        <hr className="my-0" style={{ 
          borderColor: '#dee2e6', 
          borderWidth: '1px',
          opacity: 0.6
        }} />
      </div>
    </div>
  );
};

export default Features;
