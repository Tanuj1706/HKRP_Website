import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.scss';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-wave">
        <div className="wave-bg"></div>
      </div>

      <div className="footer-main">
        <div className="container footer-grid">
          {/* Column 1: Logo & Description */}
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <img src="/assets/images/logo.png" alt="HKRP" />
            </div>
            <p className="footer-desc">
              At HKRP, we empower industries with cutting-edge Smart Energy
              Management solutions. Our mission? To optimize costs & drive
              sustainability. How do we do it? By leveraging Industrial IoT and
              cloud technology.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/>
                </svg>
              </a>
              <a href="#" className="social-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Information */}
          <div className="footer-col">
            <h4>Information</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              {/* <li><a href="#">Terms & Conditions</a></li> */}
              <li><Link to="/contact">Contact Us</Link></li>
              {/* <li><a href="#">My Account</a></li> */}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <div className="contact-info-item">
              <span className="contact-icon">📍</span>
              <p>
                <a 
                  href="https://maps.google.com/maps?vet=10CAAQoqAOahcKEwjA-LTCpKGUAxUAAAAAHQAAAAAQCA..i&rlz=1C1VDKB_enIN1196IN1196&pvq=Cg0vZy8xMWxfMWN6Nm5uIhYKEGhrcnAgaW5ub3ZhdGlvbnMQAhgD&lqi=ChBoa3JwIGlubm92YXRpb25zSJS1_JX8soCACFoaEAAQARgAGAEiEGhrcnAgaW5ub3ZhdGlvbnOSARRpbmZvcm1hdGlvbl9zZXJ2aWNlcw&fvr=1&cs=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x395e85001a88d9dd:0x109d313425995ae2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="address-link"
                >
                  Elite Magnum, 1314, Bhuyangdev Cross Rd,<br/>
                  opposite UTSAV ELEGANCE, Vardhmannagar Society<br/>
                  Ghatlodiya, Parul Nagar Society, Ahmedabad, Gujarat - 380061
                </a>
              </p>
            </div>
            <div className="contact-info-item">
              <span className="contact-icon">📞</span>
              <p>+079 26461620/21</p>
            </div>
            <div className="contact-info-item">
              <span className="contact-icon">✉️</span>
              <div>
                <p><a href="mailto:sales@hkrpinnovations.com">sales@hkrpinnovations.com</a></p>
                <p><a href="mailto:info@hkrpinnovations.com">info@hkrpinnovations.com</a></p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="footer-bottom">
        <p>HKRP Innovating IoT Solutions &copy; 2024. All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
