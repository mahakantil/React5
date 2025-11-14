import React from 'react';
import './App.css'; 
import { Routes, Route } from 'react-router-dom';
import AppContent from './AppContent';
import SignupPage from './SignupPage';
import DetailsPage from './DetailsPage'; // <-- NEW IMPORT
import HomePage from './HomePage';

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<AppContent />} />
        
        {/* Step 1 of Signup */}
        <Route path="/signup" element={<SignupPage />} /> 

        {/* NEW: Step 2 of Signup */}
        <Route path="/signup/details" element={<DetailsPage />} /> 

        <Route path="/" element={<HomePage />} /> 

      </Routes>
    </div>
  );
}

export default App;