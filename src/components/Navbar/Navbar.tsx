import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.scss';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
      <div className="container nav-container">
        <div className="logo">
          <NavLink to="/">
            <img src="../assets/images/logo.png" alt="HKRP Logo" />
          </NavLink>
        </div>

        <nav className={isMenuOpen ? 'open' : ''}>
          <NavLink to="/" onClick={closeMenu}>HOME</NavLink>
          <NavLink to="/about" onClick={closeMenu}>ABOUT US</NavLink>
          <NavLink to="/iot-platform" onClick={closeMenu}>IOT PLATFORM</NavLink>
          <NavLink to="/events" onClick={closeMenu}>EVENTS</NavLink>
          <NavLink to="/clients" onClick={closeMenu}>CLIENTS</NavLink>
          <NavLink to="/careers" onClick={closeMenu}>CAREERS</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>CONTACT US</NavLink>
        </nav>

        <div className="nav-right">
          <div className="nav-icons">
            {/* <a href="#" className="nav-icon">🔍</a> */}
            {/* <a href="https://twitter.com" target="_blank" rel="noreferrer" className="nav-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a> */}
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="nav-icon linkedin-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="nav-icon"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5c3.176 0 5.75-2.574 5.75-5.75v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 2h8.5A3.75 3.75 0 0120 7.75v8.5A3.75 3.75 0 0116.25 20h-8.5A3.75 3.75 0 014 16.25v-8.5A3.75 3.75 0 017.75 4zm8.75 1.5a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="menu-toggle" onClick={toggleMenu}>☰</div>
      </div>
    </header>
  );
};

export default Navbar;