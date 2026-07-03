// frontend/src/components/Header.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useStateValue } from '../StateProvider'; // Import state provider reference
import './Header.css';

function Header() {
  const [{ basket }] = useStateValue(); // Read the structural live basket state array

  // Calculate dynamic quantity total across item blocks
  const dynamicCount = basket?.reduce((qtyTotal, item) => qtyTotal + (item.quantity || 1), 0) || 0;

  return (
    <div className="header">
      <Link to="/">
        <img
          className="header__logo"
          src="http://pngimg.com/uploads/amazon/amazon_PNG11.png"
          alt="Amazon Logo"
        />
      </Link>

      <div className="header__search">
        <input className="header__searchInput" type="text" />
        <button className="header__searchIconBtn">🔍</button>
      </div>

      <div className="header__nav">
        <Link to="/login" style={{ textDecoration: 'none' }}>
          <div className="header__option">
            <span className="header__optionLineOne">Hello Guest</span>
            <span className="header__optionLineTwo">Sign In</span>
          </div>
        </Link>

        <div className="header__option">
          <span className="header__optionLineOne">Returns</span>
          <span className="header__optionLineTwo">& Orders</span>
        </div>

        <div className="header__option">
          <span className="header__optionLineOne">Your</span>
          <span className="header__optionLineTwo">Prime</span>
        </div>

        {/* Updated path reference to line up with our application routes context map */}
        <Link to="/checkout" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="header__optionBasket">
            <span className="header__basketIcon">🛒</span>
            <span className="header__optionLineTwo header__basketCount">
              {dynamicCount} {/* Now dynamic in real-time */}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Header;