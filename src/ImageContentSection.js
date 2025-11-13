import React from 'react';

// Props to make the component reusable
function ImageContentSection({ title, subtitle, mediaComponent, reverse = false }) {
  // Determine the order of the columns based on the 'reverse' prop
  const contentOrderClass = reverse ? 'section-content-reverse' : 'section-content';

  return (
    // The main container for the section
    <div className="content-section-container">
      <div className={contentOrderClass}>

        {/* Text Column (Left) */}
        <div className="text-column">
          <h1 className="title">{title}</h1>
          <h2 className="subtitle">{subtitle}</h2>
        </div>

        {/* Media Column (Right) */}
        <div className="media-column">
          {mediaComponent}
        </div>
        
      </div>
      {/* Separator line at the bottom */}
      <div className="section-separator"></div> 
    </div>
  );
}

export default ImageContentSection;