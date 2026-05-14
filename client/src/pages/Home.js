import React from 'react';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import '../styles/home.css';

const Home = () => {
  return (
    <div className="home">
      <Hero />
      <Projects />
      <Skills />
    </div>
  );
};

export default Home;
