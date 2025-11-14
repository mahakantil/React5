// src/HomePage.js

import React from 'react';
// You would add styling and movie rows here later

function HomePage() {
  return (
    <div style={{ padding: '50px', color: 'white', minHeight: '100vh', backgroundColor: '#141414' }}>
      <h1>Welcome Home!</h1>
      <h2>You are now logged in.</h2>
      <p>This is where the movie rows and personalized content would go.</p>
    </div>
  );
}

export default HomePage;