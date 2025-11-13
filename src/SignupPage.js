// src/SignupPage.js

import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import './SignupPage.css'; 

function SignupPage() {
  const navigate = useNavigate();

  const handleGoToFinalPage = () => {
navigate('/signup/details')
  };

  return (
    <div className="signupPage"
    >
      <div className="signupPage__gradient"></div> {/* Dark overlay */}
      
      <div className="signupPage__content">
        <h1>Step 1 of 2: Finish setting up your account</h1>
        <p>We're excited to have you join us! Now let's set your password and billing details.</p>
        
        
        <button 
          className="signupPage__nextButton"
          onClick={handleGoToFinalPage}
        >
          Continue to Final Step
        </button>
      </div>
    </div>
  );
}

export default SignupPage;