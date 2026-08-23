import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiHeart,
  FiUser,
  FiX,
  FiMenu
} from "react-icons/fi";

import "../Styling/Navbar.css";

function Navabr() {

  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="Logo">
        MERIDIAN
      </div>


      {/* Desktop Navigation */}
      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/Men">
          Men's Collection
        </Link>

        <Link to="/Women">
          Women's Collection
        </Link>

        <Link to="/About">
          About
        </Link>

        <Link to="/contact">
          Contact
        </Link>

      </div>


      {/* Right Section */}
      <div className="nav-right">

        {/* Search */}
        <div className={`search-box ${searchOpen ? "active" : ""}`}>

          <input
            type="text"
            placeholder="Search..."
          />

        </div>


        {/* Search Button */}
        <button
          className="icon-btn search-btn"
          onClick={() => setSearchOpen(!searchOpen)}
        >
          {searchOpen ? <FiX /> : <FiSearch />}
        </button>


        {/* Wishlist */}
        <button className="icon-btn">
          <FiHeart />
        </button>


        {/* Profile */}
        <button className="icon-btn">
          <FiUser />
        </button>


        {/* Hamburger */}
        <button
          className="icon-btn menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>


      {/* Mobile Search */}
      <div className={`mobile-search ${searchOpen ? "active" : ""}`}>

        <FiSearch />

        <input
          type="text"
          placeholder="Search products..."
        />

      </div>


      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>

        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>

        <Link to="/Men" onClick={() => setMenuOpen(false)}>
          Men's Collection
        </Link>

        <Link to="/Women" onClick={() => setMenuOpen(false)}>
          Women's Collection
        </Link>

        <Link to="/About" onClick={() => setMenuOpen(false)}>
          About
        </Link>

        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>

      </div>

    </nav>
  );
}

export default Navabr;