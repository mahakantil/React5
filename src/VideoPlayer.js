import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import VideoSource from './final video.mp4'; // <-- FIX: Use the new file name
import './VideoPlayer.css'; 

const VIDEO_DURATION_MS = 3500; // Still set to 3.5 seconds

function VideoPlayer() {
  const navigate = useNavigate();
  const videoRef = useRef(null);

  useEffect(() => {
    // 1. Ensure the video tries to play immediately
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.error("Autoplay failed:", error);
      });
    }

    // 2. Set a timer to navigate after the video finishes
    const timer = setTimeout(() => {
      navigate('/home'); // Redirect to the final destination page
    }, VIDEO_DURATION_MS);

    // Cleanup function
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="videoPlayer">
      <video 
        ref={videoRef}
        src={VideoSource} 
        className="videoPlayer__video"
        type="video/mp4"
        muted 
        autoPlay 
        playsInline 
      />
    </div>
  );
}

export default VideoPlayer;