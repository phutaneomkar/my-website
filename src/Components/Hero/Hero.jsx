import React from 'react';
import './Hero.css';
import profile_img from '../../assets/banner.png';

const stats = [
  { value: '4+', label: 'Years of Experience' },
  { value: '10+', label: 'Projects Completed' },
  { value: '100%', label: 'Responsive & Modern UI' },
];

export const Hero = () => {
  return (
    <section className="hero-section" id="banner">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6">
            <div className="hero-badge">
              <span className="status-dot"></span>
              Available for Freelance &amp; Full-Time Roles
            </div>

            <h1 className="hero-title">
              I am Omkar <br />
              <span className="hero-sub">Web Developer.</span>
            </h1>

            <p className="hero-description">
              I design, build, and maintain fast, accessible websites using modern
              frameworks and CMS platforms to craft functional, user-friendly
              digital experiences.
            </p>

            <div className="button-box d-flex flex-wrap align-items-center gap-3">
              <a href="#mywork" className="btn primary-hero-btn">
                View My Work <i className="fa-solid fa-arrow-right ms-2"></i>
              </a>
              <a href="#contact" className="btn download-btn">
                Let&apos;s Talk <i className="fa-regular fa-paper-plane ms-2"></i>
              </a>
              <ul className="ul-reset social-icons">
                <li>
                  <a
                    href="https://www.linkedin.com/in/omkarphutane/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/phutaneomkar"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <i className="fab fa-github"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-6 text-center">
            <div className="hero-image-wrapper">
              <div className="hero-glow"></div>
              <div className="hero-image-frame">
                <img src={profile_img} alt="Omkar Phutane" className="banner" />
              </div>
            </div>
          </div>
        </div>

        {/* Key Stats Bar */}
        <div className="hero-stats-bar row g-3 mt-5">
          {stats.map((stat, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="stat-card">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
