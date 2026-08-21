import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiHeart, FiUser, FiX } from "react-icons/fi";
import "../Styling/Navbar.css";

function Navabr() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="Logo">
        MERIDIAN
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/Men">Men's Collection</Link>
        <Link to="/Women">Women's Collection</Link>
        <Link to="/About">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Right Section */ }
      <div className="nav-right">
        <div className={ `search-box ${searchOpen ? "active" : ""}` }>
          <input
            type="text"
            placeholder="Search..."
          />
        </div>

        <button
          className="icon-btn"
          onClick={ () => setSearchOpen(!searchOpen) }
        >
          { searchOpen ? <FiX /> : <FiSearch /> }
        </button>

        <button className="icon-btn">
          <FiHeart />
        </button>

        <button className="icon-btn">
          <FiUser />
        </button>
      </div>
    </nav>
  );
}

export default Navabr;