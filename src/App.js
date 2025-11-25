// src/App.js

import React from 'react';
import './App.css'; 

// CRITICAL FIX: Import Routes and Route from react-router-dom
import { Routes, Route } from 'react-router-dom'; 

// FIX: Import ALL custom components used in the Routes
import AppContent from './AppContent'; 
import SignupPage from './SignupPage'; 
import DetailsPage from './DetailsPage'; 
import VideoPlayer from './VideoPlayer'; 
import HomePage from './HomePage';
function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<AppContent />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/signup/details" element={<DetailsPage />} /> 

        {/* Route for playing the video */}
        <Route path="/loading" element={<VideoPlayer />} /> 
        
        {/* Final destination after video */}
        <Route path="/home" element={<HomePage />} /> 

      </Routes>
      
    </div>
  );
}

export default App;