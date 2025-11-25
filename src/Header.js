import React from 'react';
import './Header.css'; // We'll create this file next
import Row from './Row'; // This assumes Row.js uses 'export default Row;'
function Header() {
  return (
    <div className="header">
      <div className="header__logo">
        {/* Replace this with an actual Netflix logo image later */}
        NETFLIX
      </div>
      <div className="header__nav">
        <select className="header__language">
          <option>English</option>
          <option>हिन्दी</option>
        </select>
        <button className="header__signInBtn">
          Sign In
        </button>
      </div>
    </div>
  );
}

export default Header;