import React from "react";
import { Button, Container } from "react-bootstrap";

const FlashSale: React.FC = () => {
  return (
    <section className="flash-sale">
      <Container>
        <h2>Flash Sale! Limited Time Offer</h2>
        <p>Get amazing discounts on selected products today.</p>
        <Button>Shop Deals</Button>
      </Container>
    </section>
  );
};

export default FlashSale;
