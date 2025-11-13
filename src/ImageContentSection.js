import React from 'react';

// --- Internal Media Components (for demonstration) ---

// Component 1: TV Media (Video overlay on a frame)
const TVMedia = () => (
    <div className="media-column tv-media-container">
        <img 
            src="https://placehold.co/600x450/000000/ffffff?text=TV+Frame"
            alt="TV on a stand"
            className="tv-frame-img"
        />
        <video 
            src="https://www.w3schools.com/tags/mov_bbb.mp4" 
            autoPlay 
            loop 
            muted 
            className="tv-video-clip"
            poster="https://placehold.co/400x250/141414/ffffff?text=Video+Loading"
        />
    </div>
);

// Component 2: Mobile Media (Image of show being downloaded)
const MobileMedia = () => (
    <div className="media-column mobile-media-container">
        <img 
            src="C:\Users\mycom\react5\reactapp\src\Netflix Web Design - Shashank Tyagi.jpg"
            alt="Mobile phone"
            className="mobile-frame-img"
        />
        <div className="download-box">
            <img 
                src="https://placehold.co/70x100/A00000/ffffff?text=Show"
                alt="Stranger Things Poster"
                className="download-poster"
            />
            <div className="download-text">
                <p className="download-title">Stranger Things</p>
                <p className="download-status">Downloading...</p>
            </div>
            {/* Using inline SVG for the download icon/animation placeholder */}
            <svg xmlns="http://www.w3.org/2000/svg" className="download-icon" viewBox="0 0 24 24" fill="none" stroke="#0071EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
        </div>
    </div>
);

// Component 3: Desktop/Tablet Media (Multiple devices)
const DesktopMedia = () => (
    <div className="media-column desktop-media-container">
        <img 
            src="https://placehold.co/600x450/000000/ffffff?text=Desktop+%26+Tablet"
            alt="Desktop and Tablet showing Netflix"
            className="desktop-frame-img"
        />
    </div>
);


// --- Main Reusable Component ---

function ImageContentSection({ title, subtitle, mediaComponent, reverse = false }) {
    
  // Determine the order of the columns based on the 'reverse' prop
  const contentOrderClass = reverse ? 'section-content-reverse' : 'section-content';

  return (
    <div className="content-section-container">
      <div className={`${contentOrderClass} section-padding`}>

        {/* Text Column */}
        <div className="text-column">
          <h1 className="title">{title}</h1>
          <h2 className="subtitle">{subtitle}</h2>
        </div>

        {/* Media Column */}
        {mediaComponent}
        
      </div>
      {/* Separator line at the bottom */}
      <div className="section-separator"></div> 
    </div>
  );
}

// Export the main component and the media options
export default { ImageContentSection, TVMedia, MobileMedia, DesktopMedia };