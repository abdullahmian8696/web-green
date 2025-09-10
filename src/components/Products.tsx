import React, { useState } from 'react';
import { Row, Col, Modal, Button } from 'react-bootstrap';
import { FaTimes, FaMinus, FaPlus } from 'react-icons/fa';
import ProductCard from './ProductCard';
import type { Product } from '../types';
import { useCart } from '../contexts/CartContext';

const Products: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const products: Product[] = [
    {
      id: '1',
      title: 'Starlight Succulent',
      category: 'Indoor Plants',
      price: 95.00,
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-01-400x434.jpg',
      rating: 5,
      description: 'A beautiful succulent with star-like patterns on its leaves, perfect for brightening up any indoor space.'
    },
    {
      id: '2',
      title: 'Silver Mist',
      category: 'Indoor Plants',
      price: 92.00,
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-02-400x432.jpg',
      rating: 4,
      description: 'Elegant silver-tinted foliage that brings a touch of sophistication to your home or office.'
    },
    {
      id: '3',
      title: 'Golden Glow',
      category: 'Indoor Plants',
      price: 85.00,
      image: 'https://websitedemos.net/generic-ecommerce-02/wp-content/uploads/sites/1526/2025/03/product-03-400x434.jpg',
      rating: 5,
      description: 'Radiant golden leaves that create a warm, inviting atmosphere in any room.'
    }
  ];

  const handleAddToCart = (product: Product) => {
    console.log('Added to cart:', product);
    addToCart(product, quantity);
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setQuantity(1);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
    setQuantity(1);
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCartFromModal = () => {
    if (selectedProduct) {
      addToCart(selectedProduct, quantity);
      console.log('Added to cart:', selectedProduct, 'Quantity:', quantity);
      handleCloseModal();
    }
  };

  return (
    <div className="bg-transparent">
      <Row className="mb-5">
        <Col className="text-center">
          <h2 className="fw-bold text-dark mb-3">Trending Products</h2>
          <p className="text-muted">Discover our most popular plant selections</p>
        </Col>
      </Row>

      <Row className="g-4">
        {products.map((product) => (
          <Col key={product.id} xs={12} md={6} lg={4}>
            <ProductCard
              product={product}
              onAddToCart={handleAddToCart}
              onViewDetails={handleViewDetails}
            />
          </Col>
        ))}
      </Row>

        {/* Product Detail Modal */}
        <Modal show={!!selectedProduct} onHide={handleCloseModal} size="lg" centered>
          <Modal.Header className="border-0">
            <Modal.Title className="fw-bold">Product Details</Modal.Title>
            <Button
              variant="outline-secondary"
              className="btn-sm rounded-circle"
              onClick={handleCloseModal}
              aria-label="Close modal"
            >
              <FaTimes size={16} />
            </Button>
          </Modal.Header>
          
          <Modal.Body>
            {selectedProduct && (
              <Row>
                <Col md={6}>
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    className="img-fluid rounded"
                    style={{ maxHeight: '400px', objectFit: 'cover' }}
                  />
                </Col>
                <Col md={6}>
                  <h4 className="fw-bold text-dark mb-3">{selectedProduct.title}</h4>
                  <p className="text-muted mb-3">{selectedProduct.category}</p>
                  <p className="text-dark mb-4">{selectedProduct.description}</p>
                  
                  <div className="d-flex align-items-center mb-4">
                    <span className="fw-bold text-success fs-4 me-3">
                      ${selectedProduct.price.toFixed(2)}
                    </span>
                    <div className="d-flex align-items-center">
                      <span className="me-2">Quantity:</span>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        className="rounded-circle"
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                      >
                        <FaMinus size={12} />
                      </Button>
                      <span className="mx-3 fw-bold">{quantity}</span>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        className="rounded-circle"
                        onClick={() => handleQuantityChange(1)}
                      >
                        <FaPlus size={12} />
                      </Button>
                    </div>
                  </div>
                  
                  <Button
                    className="btn-primary-custom w-100"
                    onClick={handleAddToCartFromModal}
                  >
                    Add to Cart - ${(selectedProduct.price * quantity).toFixed(2)}
                  </Button>
                </Col>
              </Row>
            )}
          </Modal.Body>
        </Modal>
    </div>
  );
};

export default Products;