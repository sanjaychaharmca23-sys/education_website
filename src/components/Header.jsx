import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logo from '../image/lolo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleCourses = () => {
    setIsCoursesOpen(!isCoursesOpen);
  };

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setIsCoursesOpen(false);
  };

  return (
    <header className="main-header">
      {/* Left - Manual Image with EduTech Text */}
      <div className="logo">
        <Link to="/" onClick={closeAllMenus} style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <img 
            src={logo} 
            alt="Logo" 
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              objectFit: 'cover',
              marginRight: '10px',
              marginLeft:'-10px',
              marginTop:'20px'

            }}
          />
          <span style={{
            fontSize: '1.8rem',
            fontWeight: '700',
            color: '#333',
            marginLeft: '8px',
            marginTop:'20px',
          }}>
            EduTech
          </span>
        </Link>
      </div>

      {/* Center - Nav Links (Desktop) */}
      <nav className="nav-links desktop-nav">
        <ul>
          <li><Link to="/vidyapeeth" onClick={closeAllMenus}>Vidyapeeth</Link></li>
          <li><Link to="/upskilling" onClick={closeAllMenus}>Upskilling</Link></li>
          <li><Link to="/books" onClick={closeAllMenus}>Edu Store</Link></li>
          <li><Link to="/real-test" onClick={closeAllMenus}>Real Test</Link></li>
          <li className="dropdown" onMouseEnter={() => setIsCoursesOpen(true)} onMouseLeave={() => setIsCoursesOpen(false)}>
            <span onClick={toggleCourses}>All Courses ▾</span>
            {isCoursesOpen && (
              <div className="dropdown-content">
                <Link to="/courses/jee" onClick={closeAllMenus} className="dropdown-item-hover">IIT JEE</Link>
                <Link to="/courses/neet" onClick={closeAllMenus} className="dropdown-item-hover">NEET</Link>
                <Link to="/courses/gate" onClick={closeAllMenus} className="dropdown-item-hover">GATE</Link>
                <Link to="/courses/upsc" onClick={closeAllMenus} className="dropdown-item-hover">UPSC</Link>
                <Link to="/courses/foundation" onClick={closeAllMenus} className="dropdown-item-hover">Foundation (6-10)</Link>
                <Link to="/courses/cuet" onClick={closeAllMenus} className="dropdown-item-hover">CUET</Link>
              </div>
            )}
          </li>
        </ul>
      </nav>

      {/* Right - Icons */}
      <div className="header-icons">
        <Link to="/cart" className="icon-link" onClick={closeAllMenus}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
        </Link>
        <Link to="/login" className="icon-link" onClick={closeAllMenus}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button className="menu-toggle" onClick={toggleMenu}>
        <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="mobile-nav">
          <div className="mobile-nav-content">
            <ul>
              <li><Link to="/vidyapeeth" onClick={closeAllMenus}>Vidyapeeth</Link></li>
              <li><Link to="/upskilling" onClick={closeAllMenus}>Upskilling</Link></li>
              <li><Link to="/books" onClick={closeAllMenus}>Edu Store</Link></li>
              <li><Link to="/real-test" onClick={closeAllMenus}>Real Test</Link></li>
              <li className="mobile-dropdown" onClick={toggleCourses}>
                <span>All Courses {isCoursesOpen ? '▲' : '▼'}</span>
                {isCoursesOpen && (
                  <div className="mobile-dropdown-content">
                    <Link to="/courses/jee" onClick={closeAllMenus} className="mobile-dropdown-item-hover">IIT JEE</Link>
                    <Link to="/courses/neet" onClick={closeAllMenus} className="mobile-dropdown-item-hover">NEET</Link>
                    <Link to="/courses/gate" onClick={closeAllMenus} className="mobile-dropdown-item-hover">GATE</Link>
                    <Link to="/courses/upsc" onClick={closeAllMenus} className="mobile-dropdown-item-hover">UPSC</Link>
                    <Link to="/courses/foundation" onClick={closeAllMenus} className="mobile-dropdown-item-hover">Foundation (6-10)</Link>
                    <Link to="/courses/cuet" onClick={closeAllMenus} className="mobile-dropdown-item-hover">CUET</Link>
                  </div>
                )}
              </li>
              <li><Link to="/login" onClick={closeAllMenus}>Login/Register</Link></li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;