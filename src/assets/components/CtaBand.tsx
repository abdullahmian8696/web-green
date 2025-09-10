import React from "react";
import { Button, Container } from "react-bootstrap";

const CtaBand: React.FC = () => {
  return (
    <section className="cta-band">
      <Container>
        <h2>Join Thousands of Happy Customers</h2>
        <Button>Shop Now</Button>
      </Container>
    </section>
  );
};

export default CtaBand;
