import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import BentoGallery from '../components/BentoGallery/BentoGallery';
import About from '../components/About/About';
import Footer from '../components/Footer/Footer';

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <BentoGallery />
      <About />
      <Footer />
    </div>
  );
};

export default Home;
