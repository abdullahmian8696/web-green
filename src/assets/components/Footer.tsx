import React from "react";
import { Container } from "react-bootstrap";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <Container>
        <p>© 2025 E-Shop. All Rights Reserved.</p>
        <div>
          <a href="/">Privacy Policy</a> | <a href="/">Terms of Service</a>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
