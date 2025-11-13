import React from 'react';
import './HeroSection.css'; // We'll create this file next

function HeroSection() {
  return (
    <div className="heroSection">
      {/* Optional: Add a dark overlay on top of the background image */}
      <div className="heroSection__gradient"></div> 
      
      <div className="heroSection__content">
        <h1>Unlimited movies, shows, and more</h1>
        <h2>Starts at ₹99.</h2>
        
        <p>Ready to watch? Enter your email to create or restart your membership.</p>
        
        <div className="heroSection__input">
          <input type="email" placeholder="Email address" />
          <button className="heroSection__getStartedBtn">
            Get Started &gt; 
          </button>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;