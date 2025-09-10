import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Testimonials: React.FC = () => {
  return (
    <section className="testimonials">
      <Container>
        <h2>What Our Customers Say</h2>
        <Row>
          {[1, 2, 3].map((t) => (
            <Col md={4} key={t} className="testimonial">
              <p>"This store is amazing. I love the products!"</p>
              <strong>- Customer {t}</strong>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Testimonials;
