// src/App.js (The correct path)

import React from 'react';
import './App.css'; 

// FIX: Change paths to just './Header' and './HeroSection'
import Header from './Header'; 
import HeroSection from './HeroSection'; 
import AccordionItem from './AccordionItem';
import FAQsection from './FAQsection';
function App() {
  return (
    <div className="app">
      <Header />
      <HeroSection />
      <AccordionItem/>
      <FAQsection/>
    </div>
  );
}

export default App;