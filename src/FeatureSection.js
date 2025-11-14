// src/FeatureSection.js
import React from 'react';
import './FeatureSection.css';

// Placeholder Images (You need to replace these with actual paths)
// For simplicity, let's assume we'll use a placeholder image from the public folder
const TV_IMAGE = 'C:\Users\mycom\react5\reactapp\src\Humane (2024) Movie Poster HD.jpg'; // Example: Add an image named 'tv.png' to your public folder
const DOWNLOAD_IMAGE = 'C:\Users\mycom\react5\reactapp\src\Humane (2024) Movie Poster HD.jpg'; // Example: Add an image named 'mobile.jpg' to your public folder

function FeatureSection({ title, subtitle, imageUrl, isImageLeft }) {
  // If isImageLeft is true, the order is Image -> Text. Otherwise, Text -> Image.
  const contentOrderClass = isImageLeft ? 'row--image-left' : 'row--text-left';

  return (
    <div className="featureSection">
      <div className={`featureSection__row ${contentOrderClass}`}>
        
        {/* Text Column */}
        <div className="featureSection__text">
          <h1>{title}</h1>
          <h2>{subtitle}</h2>
        </div>

        {/* Media (Image/Video) Column */}
        <div className="featureSection__media">
          <img src={imageUrl} alt={title} />
          {/* Note: For the 'Enjoy on your TV' section, Netflix often has a video 
              playing within the TV image, which requires more complex CSS/HTML. 
              We'll use a simple <img> tag for now. */}
        </div>

      </div>
    </div>
  );
}

export default FeatureSection;