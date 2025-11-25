// src/HomePage.js

import React from 'react';
import Row from './Row'; 
import Header from './Header'; 
// ... existing imports for Top 10 images ...
import baramulla from './Dil Bechara.jpg';
import Ek_Chatur_Naar from './Hamari Adhuri Kahani new Poster.jpg'; 
import Frankenstein from './Rockstar Movie Poster #3.jpg'; 
import idli_kadai from './saiyaara movie theatre.jpg'; 
import ChakDeIndia from './Search Results  Laila Majnu 2018.jpg'; 


function HomePage() {
  // Data for the Top 10 list
  const top10Data = [
    { id: 401, title: "Dil Bechara", imgUrl: baramulla }, 
    { id: 402, title: "Hamari Adhuri Kahani", imgUrl: Ek_Chatur_Naar },
    { id: 403, title: "Rockstar", imgUrl: Frankenstein },
    { id: 404, title: "Saiyaara", imgUrl: idli_kadai },
    { id: 405, title: "Laila Majnu", imgUrl: ChakDeIndia }, 
  ];

  return (
    <div className="homeScreen" style={{ backgroundColor: '#141414', minHeight: '100vh', paddingTop: '70px' }}>
      
      <Header /> 
      
      {/* 1. Custom Top 10 Section */}
      <div className="homeScreen__topSection">
             
        <Row 
            title="Top 5 Movies in Netflix Today" 
            movies={top10Data} 
            isTop10={true} 
        />
      </div>
      
    </div>
  );
}

export default HomePage;