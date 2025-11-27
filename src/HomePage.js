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

// --- New Footer Component ---
const Footer = () => (
    <footer style={{ 
        backgroundColor: '#000', // Solid black background
        color: '#808080', // Grey text color
        padding: '30px 5%', 
        marginTop: '50px',
        fontSize: '13px',
        borderTop: '5px solid #141414' // Separator line above the footer
    }}>
        {/* Phone Number */}
        <p style={{ marginBottom: '20px', 
            marginLeft:'300px',
            marginRight:'300px',
            fontSize: '15px' }}>
            Questions? Call <span style={{ textDecoration: 'none', color: '#808080' }}>987654321</span>
        </p>

        {/* Footer Links Grid */}
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '15px 10px',
            maxWidth: '900px',
            marginLeft: '300px',
            marginRight: '300px',
            marginBottom: '20px'

        }}>
            {/* Column 1 */}
            <a href="/faq" style={{ color: '#808080', textDecoration: 'none' }}>FAQ</a>
            <a href="/help" style={{ color: '#808080', textDecoration: 'none' }}>Help Centre</a>
            <a href="/account" style={{ color: '#808080', textDecoration: 'none' }}>Account</a>
            <a href="/media" style={{ color: '#808080', textDecoration: 'none' }}>Media Centre</a>
            
            {/* Column 2 */}
            <a href="/investor" style={{ color: '#808080', textDecoration: 'none' }}>Investor Relations</a>
            <a href="/jobs" style={{ color: '#808080', textDecoration: 'none' }}>Jobs</a>
            <a href="/watch" style={{ color: '#808080', textDecoration: 'none' }}>Ways to Watch</a>
            <a href="/terms" style={{ color: '#808080', textDecoration: 'none' }}>Terms of Use</a>

            {/* Column 3 */}
            <a href="/privacy" style={{ color: '#808080', textDecoration: 'none' }}>Privacy</a>
            <a href="/cookies" style={{ color: '#808080', textDecoration: 'none' }}>Cookie Preferences</a>
            <a href="/corporate" style={{ color: '#808080', textDecoration: 'none' }}>Corporate Information</a>
            <a href="/contact" style={{ color: '#808080', textDecoration: 'none' }}>Contact Us</a>

            {/* Column 4 */}
            <a href="/speed" style={{ color: '#808080', textDecoration: 'none' }}>Speed Test</a>
            <a href="/legal" style={{ color: '#808080', textDecoration: 'none' }}>Legal Notices</a>
            <a href="/only-on-netflix" style={{ color: '#808080', textDecoration: 'none' }}>Only on Netflix</a>
            {/* Placeholder to maintain grid structure */}
            <div style={{ height: '0' }}></div>
        </div>

        {/* Language Selector */}
        <div style={{ marginBottom: '20px' }}>
            <select style={{ 
                backgroundColor: 'transparent',
                color: '#808080',
                padding: '8px 12px',
                border: '1px solid #808080',
                borderRadius: '2px',
                fontSize: '14px',
                minWidth: '100px',
                marginLeft:'300px',
                marginRight:'300px',
                            }}>
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                {/* Add more language options as needed */}
            </select>
        </div>

        {/* Location/Brand Text */}
        <p style={{ fontSize: '12px',
        marginLeft:'300px',
        marginRight:'300px', 

        }}>
            Netflix India
        </p>
    </footer>
);
// -----------------------------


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
        
        {/* --- Include the Footer Component Here --- */}
        <Footer /> 

    </div>
  );
}

export default HomePage;