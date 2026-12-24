import React from 'react';
import './Footer.css';
import logo from '../../assets/logo.svg';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-12 text-center">
            <div className="footer-logo-box mb-3">
              <a href="#banner">
                <img className="navlogo" src={logo} alt="Omkar Logo" />
              </a>
            </div>

            <nav className="footer-menu" aria-label="Footer navigation">
              <ul>
                <li>
                  <a href="#banner">Home</a>
                </li>
                <li>
                  <a href="#mywork">My Work</a>
                </li>
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <a href="#skills">Skills</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            </nav>

            <div className="copy-text">
              <p className="mb-0">
                © 2026 Omkar Phutane. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
