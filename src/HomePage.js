// src/HomePage.js

import React from 'react';
import Row from './Row';
import Header from './Header'; 
// ... existing imports for Top 10 images ...
import DilBechara from './DilBechara.jpg';
import Kahani from './Kahani.jpg'; 
import Rockstar from './Rockstar.jpg'; 
import Saiyara from './Saiyara.jpg'; 
import Lailamajnu from './Lailamajnu.jpg'; 
import LatestReleaseSlider from './LatestReleaseSlider';


function HomePage() {
  // Data for the Top 10 list
  const top10Data = [
    { id: 401, title: "Dil Bechara", imgUrl: DilBechara }, 
    { id: 402, title: "Hamari Adhuri Kahani", imgUrl: Kahani },
    { id: 403, title: "Rockstar", imgUrl: Rockstar },
    { id: 404, title: "Saiyaara", imgUrl: Saiyara },
    { id: 405, title: "Laila Majnu", imgUrl: Lailamajnu }, 
  ];

  return (
    <div className="homeScreen" style={{ backgroundColor: '#141414', minHeight: '100vh' }}>
      
      <Header /> 
<LatestReleaseSlider/>
      <div className="homeScreen__topSection" style={{ marginTop: '-50', position: 'relative', zIndex: 5 }}>
             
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