// src/HeroSection.js

import React from 'react';
import './HeroSection.css';
import { useNavigate } from 'react-router-dom'; // <-- NEW: Import useNavigate hook

function HeroSection() {
  // Initialize the navigation hook
  const navigate = useNavigate();

  // Function to handle form submission and navigation
  const handleGetStarted = (e) => {
    e.preventDefault(); // Prevents the default form submission/page reload
    
    // You would typically validate the email input here before navigating.
    
    // Navigate to the signup page (as defined in App.js routes)
    navigate('/signup'); 
  };
  
  return (
    <div className="heroSection">
      {/* Optional: Add a dark overlay on top of the background image */}
      <div className="heroSection__gradient"></div> 
      
      <div className="heroSection__content">
        <h1>Unlimited movies, shows, and more</h1>
        <h2>Starts at ₹99.</h2>
        
        <p>Ready to watch? Enter your email to create or restart your membership.</p>
        
        {/* Wrap the input and button in a <form> and use the handler */}
        <form className="heroSection__input" onSubmit={handleGetStarted}>
          <input type="email" placeholder="Email address" required />
          <button type="submit" className="heroSection__getStartedBtn"> {/* Use type="submit" */}
            Get Started &gt; 
          </button>
        </form>
      </div>
    </div>
  );
}

export default HeroSection;