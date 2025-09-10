import React from 'react';
import { Container } from 'react-bootstrap';
import Hero from './Hero';
import Features from './Features';
import Products from './Products';
import FlashSale from './FlashSale';
import Categories from './Categories';
import AboutStats from './AboutStats';
import PopularProducts from './PopularProducts';
import Testimonials from './Testimonials';
import CtaBand from './CtaBand';

const Home: React.FC = () => {
  return (
    <div className="home-page">
      <Container fluid className="px-0">
        <Hero />
      </Container>
      
      <Container className="my-5 py-3">
        <Features />
      </Container>
      
      <Container className="my-5 py-3">
        <Products />
      </Container>
      
      <Container fluid className="px-0">
        <FlashSale />
      </Container>
      
      <Container fluid className="px-0">
        <Categories />
      </Container>
      
      <Container className="my-5 py-3">
        <AboutStats />
      </Container>
      
      <Container className="my-5 py-3">
        <PopularProducts />
      </Container>
      
      <Container className="my-5 py-3">
        <Testimonials />
      </Container>
      
      <Container fluid className="px-0">
        <CtaBand />
      </Container>
    </div>
  );
};

export default Home;
