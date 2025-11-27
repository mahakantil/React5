// src/LatestReleaseSlider.js

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import { Navigation, Autoplay } from 'swiper/modules';
import './LatestReleaseSlider.css';

// 1. IMPORT YOUR NEW IMAGE HERE
import deewaneImg from './metro.avif';
import pushpaImg from './Humane (2024) Movie Poster HD.jpg'; 
import SquidIMg from './Squid Game.jpg';

const LatestReleaseSlider = () => {
  
  const releases = [
    { 
      id: 1, 
      // 2. Set the Title and Image
      title: "Metro In Dino", 
      image: deewaneImg,
      desc: "Ranked #1 in Movies Today | 175M+ Views"
    },
 { 
      id: 2, 
      title: "Humane: The Horror", 
      image: pushpaImg,
      desc: "New Episode | Trending Now"
    },
    { 
      id: 3, 
      title: "Squid Game S2", 
      image: SquidIMg,
      desc: "New Season Coming Soon"
    },
  ];

  return (
    <div className="slider-container">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 1500 }} // Slides change every 5 seconds
        loop={true}
        className="hero-swiper"
      >
        {releases.map((movie) => (
          <SwiperSlide key={movie.id}>
            <div 
              className="slide-item" 
              // 🌟 FIX APPLIED HERE: Using template literal backticks ( ` )
              style={{ backgroundImage: `url('${movie.image}')` }}
            >
              <div className="slide-overlay">
                <h1 className="slide-title">{movie.title}</h1>
                <p className="slide-desc">{movie.desc}</p>
                <div className="slide-btns">
                  <button className="btn-play">▶ Play</button>
                  <button className="btn-info">ⓘ More Info</button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default LatestReleaseSlider;