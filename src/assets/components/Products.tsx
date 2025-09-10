import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const Products: React.FC = () => {
  return (
    <section className="products-section">
      <Container>
        <h2>Featured Products</h2>
        <Row>
          {[1, 2, 3, 4].map((item) => (
            <Col md={3} key={item}>
              <Card className="mb-4">
                <Card.Img variant="top" src={`/product${item}.jpg`} />
                <Card.Body>
                  <Card.Title>Product {item}</Card.Title>
                  <Card.Text>$29.99</Card.Text>
                  <Button className="btn-add">Add to Cart</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Products;
