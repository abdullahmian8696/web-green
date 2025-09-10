import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Categories: React.FC = () => {
  return (
    <section className="categories">
      <Container>
        <Row>
          {[1, 2, 3].map((cat) => (
            <Col md={4} key={cat} className="category-card">
              <img
                src={`/category${cat}.jpg`}
                alt={`Category ${cat}`}
                className="img-fluid"
              />
              <h4>Category {cat}</h4>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Categories;
