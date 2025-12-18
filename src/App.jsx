import React from 'react';
import './App.css';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import About from './components/About/About';
import WhyChoose from './components/WhyChoose/WhyChoose';
import Stats from './components/Stats/Stats';
import Testimonials from './components/Testimonials/Testimonials';
import Teachers from './components/Teachers/Teachers';
import Blog from './components/Blog/Blog';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Features />
      <About />
      <WhyChoose />
      <Stats />
      <Testimonials />
      <Teachers />
      <Blog />
      <Footer />
    </div>
  );
}

export default App;