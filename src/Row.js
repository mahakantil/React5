// src/Row.js

import React from 'react';
import './Row.css'; 

function Row({ title, movies, isTop10 }) { // <-- Accepts isTop10 prop
  return (
    <div className="row">
      <h2>{title}</h2>
      
      {/* Adds a class for Top 10 specific styling */}
      <div className={`row__posters ${isTop10 ? 'row__posters--top10' : ''}`}>
        
        {movies.map((movie, index) => (
          <div key={movie.id} className="row__posterContainer">
            
            {/* Conditional Rendering for Top 10 Rank */}
            {isTop10 && (
                <div className="row__rankNumber">
                    {index + 1} 
                </div>
            )}

            <img
              className={`row__poster ${isTop10 ? 'row__poster--top10' : ''}`}
              src={movie.imgUrl}
              alt={movie.title}
            />
            {/* Display the title beneath the poster */}
            <div className="row__titleOverlay">{movie.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Row;