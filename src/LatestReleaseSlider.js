import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import { Navigation, Autoplay } from 'swiper/modules';
import './LatestReleaseSlider.css';

// 1. IMPORT YOUR NEW IMAGE HERE
import deewaneImg from './Saiyaraa.jpg';
import pushpaImg from './Bhedia.jpg'; 
import SquidIMg from './Squid Game.jpg';
const LatestReleaseSlider = () => {
  
  const releases = [
    { 
      id: 1, 
      // 2. Set the Title and Image
      title: "Ek Deewane Ki Deewaniyat", 
      image: deewaneImg,
      desc: "Ranked #1 in Movies Today | 175M+ Views"
    },
 { 
      id: 2, 
      title: "Pushpa 2: The Rule", 
      image: pushpaImg,
      desc: "Icon Staar Allu Arjun | Trending Now"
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
        autoplay={{ delay: 5000 }} // Slides change every 5 seconds
        loop={true}
        className="hero-swiper"
      >
        {releases.map((movie) => (
          <SwiperSlide key={movie.id}>
            <div 
              className="slide-item" 
              style={{ backgroundImage: url(${movie.image}) }}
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