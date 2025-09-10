import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { FaShoppingCart, FaStar } from 'react-icons/fa';
import type { Product } from '../types';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onViewDetails }) => {
  const [imageError, setImageError] = React.useState(false);
  const [imageLoading, setImageLoading] = React.useState(true);
  const { addToCart } = useCart();
  
  // Set initial loading state with a small delay
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setImageLoading(false);
    }, 1000); // 1 second delay

    return () => clearTimeout(timer);
  }, []);
  
  const renderStars = (rating: number = 0) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={index < rating ? 'text-warning' : 'text-muted'}
        size={14}
      />
    ));
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const getFallbackImage = () => {
    // Use a simple placeholder image
    return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmOWZhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlIG5vdCBhdmFpbGFibGU8L3RleHQ+PC9zdmc+';
  };

  return (
    <Card className="product-card h-100 border-0 shadow-sm">
      <div className="position-relative overflow-hidden">
        {/* Loading Placeholder */}
        {imageLoading && (
          <div 
            className="card-img-top product-image d-flex align-items-center justify-content-center"
            style={{ 
              height: '250px', 
              backgroundColor: '#f8f9fa',
              color: '#6c757d'
            }}
          >
            <div className="text-center">
              <div className="spinner-border spinner-border-sm text-success" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          </div>
        )}
        
        <Card.Img
          variant="top"
          src={imageError ? getFallbackImage() : product.image}
          alt={product.title}
          className="card-img-top product-image"
          style={{ 
            height: '250px', 
            objectFit: 'cover',
            display: imageLoading ? 'none' : 'block'
          }}
          onError={handleImageError}
          onLoad={handleImageLoad}
        />
        <div
          className="product-cart-badge"
          onClick={() => {
            addToCart(product);
            onAddToCart(product);
          }}
          aria-label={`Add ${product.title} to cart`}
          role="button"
          tabIndex={0}
        >
          <FaShoppingCart size={16} />
        </div>
        
        {/* Hover Overlay */}
        <div className="product-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
          <Button
            variant="primary"
            size="sm"
            className="view-details-btn"
            onClick={() => onViewDetails(product)}
            style={{ 
              borderRadius: '25px',
              padding: '8px 20px',
              fontSize: '0.875rem',
              fontWeight: '500',
              backgroundColor: 'var(--primary-green)',
              borderColor: 'var(--primary-green)',
              boxShadow: '0 4px 12px rgba(136, 173, 53, 0.3)'
            }}
          >
            Quick View
          </Button>
        </div>
      </div>
      
      <Card.Body className="d-flex flex-column p-4">
        <div className="d-flex justify-content-center mb-3">
          {renderStars(product.rating)}
        </div>
        
        <Card.Title 
          className="text-center fw-bold text-dark mb-2"
          style={{ fontSize: '1.1rem', lineHeight: '1.3' }}
        >
          {product.title}
        </Card.Title>
        
        <Card.Text className="text-center text-muted small mb-3">
          {product.category}
        </Card.Text>
        
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <span className="fw-bold fs-5" style={{ color: 'var(--primary-green)' }}>
            ${product.price.toFixed(2)}
          </span>
          <Button
            variant="outline-success"
            size="sm"
            onClick={() => onViewDetails(product)}
            className="view-details-main-btn"
            style={{ 
              borderRadius: '20px',
              padding: '6px 16px',
              fontSize: '0.8rem',
              fontWeight: '500',
              borderColor: 'var(--primary-green)', 
              color: 'var(--primary-green)',
              transition: 'all 0.3s ease'
            }}
          >
            View Details
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
