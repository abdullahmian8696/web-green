import React from "react";
import { Container } from "react-bootstrap";

const AboutStats: React.FC = () => {
  return (
    <section className="about-stats">
      <Container>
        <p>
          We’ve been delivering quality products to thousands of happy
          customers. Here’s what we’ve achieved so far:
        </p>
        <div className="stats">
          <div>
            <div className="stat">10k+</div>
            <div className="label">Customers</div>
          </div>
          <div>
            <div className="stat">500+</div>
            <div className="label">Products</div>
          </div>
          <div>
            <div className="stat">99%</div>
            <div className="label">Satisfaction</div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutStats;
