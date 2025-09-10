import React from "react";
import { Button, Container } from "react-bootstrap";

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <Container>
        <h1>Discover the Best Products Online</h1>
        <p>High quality, affordable prices, and fast delivery.</p>
        <Button className="btn">Shop Now</Button>

        <div className="feature-strip">
          <div className="feature">Free Shipping</div>
          <div className="feature">24/7 Support</div>
          <div className="feature">Easy Returns</div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
