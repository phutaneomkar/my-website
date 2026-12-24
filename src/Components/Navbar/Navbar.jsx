import React from 'react';
import './Navbar.css';
import logo from '../../assets/logo.svg';

export const Navbar = () => {
  const closeOffcanvas = () => {
    const offcanvasEl = document.getElementById('offcanvasNavbar');
    if (offcanvasEl && window.bootstrap?.Offcanvas) {
      const instance = window.bootstrap.Offcanvas.getInstance(offcanvasEl);
      instance?.hide();
    }
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top custom-navbar py-3">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2" href="#banner">
          <img className="navlogo" src={logo} alt="Omkar Logo" />
        </a>

        {/* Bootstrap toggle button for offcanvas menu */}
        <button
          className="navbar-toggler ms-auto border-0 shadow-none"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasNavbar"
          aria-controls="offcanvasNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Offcanvas Sidebar for Mobile */}
        <div
          className="offcanvas offcanvas-end"
          id="offcanvasNavbar"
          tabIndex="-1"
          aria-labelledby="offcanvasNavbarLabel"
        >
          <div className="offcanvas-header m-3">
            <img className="navlogo" src={logo} alt="Omkar Logo" />
            <button
              type="button"
              className="btn-close shadow-none"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>

          <div className="offcanvas-body align-items-center">
            <ul className="navbar-nav ms-auto mb-3 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link" href="#banner" onClick={closeOffcanvas}>Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#mywork" onClick={closeOffcanvas}>My Work</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about" onClick={closeOffcanvas}>About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#skills" onClick={closeOffcanvas}>Skills</a>
              </li>
            </ul>

            <div className="d-flex ms-lg-3">
              <a href="#contact" className="btnc" id="connect-btn" onClick={closeOffcanvas}>
                Hire Me <i className="fa-solid fa-arrow-right ms-2"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
