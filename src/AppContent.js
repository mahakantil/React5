import React from 'react';
import Header from './Header'; 
import HeroSection from './HeroSection'; 
import FeatureSection from './FeatureSection'; 
import Footer from './Footer'; 

import NetFlixBackground from './10 New Netflix Shows to Start Watching In September.jpg';
import MobileImage from './New German Netflix Movies and Series Coming in 2024 & Beyond.jpg';
import WatchDevicesImage from './Elite (2024) Netflix Poster.jpg';

const TV_IMAGE = NetFlixBackground;
const MOBILE_IMAGE = MobileImage;       
const WATCH_EVERYWHERE_IMAGE = WatchDevicesImage; 
// ----------------------------------------------------


function AppContent() {
  return (
    <>
      <Header />
      <HeroSection />

      {/* Feature Sections */}
      <FeatureSection 
        title="Enjoy on your TV."
        subtitle="Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more."
        imageUrl={TV_IMAGE}
        isImageLeft={false}
      />
      <FeatureSection 
        title="Download your shows to watch offline."
        subtitle="Save your favourites easily and always have something to watch."
        imageUrl={MOBILE_IMAGE}
        isImageLeft={true} 
      />
      <FeatureSection 
        title="Watch everywhere."
        subtitle="Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV."
        imageUrl={WATCH_EVERYWHERE_IMAGE}
        isImageLeft={false} 
      />

      <Footer />
    </>
  );
}

export default AppContent;