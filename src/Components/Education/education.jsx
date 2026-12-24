import React from "react";
import "./Education.css";
import certificateIcon from "../../assets/certificate.svg";
import educationIcon from "../../assets/education.svg";
import htmlIcon from "../../assets/html.svg";
import cssIcon from "../../assets/css.svg";
import jsIcon from "../../assets/javascript.svg";
import wpIcon from "../../assets/wordPress.svg";
import reactIcon from "../../assets/react.svg";
import phpIcon from "../../assets/php.svg";

const PostgresIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="44"
    height="44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <ellipse cx="12" cy="6" rx="7" ry="3" stroke="#60a5fa" strokeWidth="1.8" />
    <path
      d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6"
      stroke="#60a5fa"
      strokeWidth="1.8"
    />
    <path
      d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6"
      stroke="#60a5fa"
      strokeWidth="1.8"
    />
  </svg>
);

const data = {
  experience: [
    {
      time: "May 2024 - April 2026",
      title: "Senior Web Developer",
      institute: "GRX10 Pvt Ltd, Bengaluru",
    },
    {
      time: "Oct 2023 - Apr 2024",
      title: "Associate Developer",
      institute: "Walnut Folks Pvt Ltd, Bengaluru",
    },
    {
      time: "Jul 2021 - Sep 2023",
      title: "Web Developer",
      institute: "Walstar Technology Pvt Ltd, Kolhapur",
    },
  ],
  education: [
    {
      time: "2017 - 2020",
      title: "MCA",
      institute: "Shivaji University, Kolhapur",
    },
    {
      time: "2014 - 2017",
      title: "BCA",
      institute: "Shivaji University, Kolhapur",
    },
    {
      time: "2013 - 2014",
      title: "12th",
      institute: "S.M. Lohiya College, Kolhapur",
    },
  ],
  skills: [
    { icon: htmlIcon, name: "HTML5" },
    { icon: cssIcon, name: "CSS3" },
    { icon: jsIcon, name: "JavaScript" },
    { icon: wpIcon, name: "WordPress" },
    { icon: reactIcon, name: "ReactJS" },
    { icon: phpIcon, name: "PHP" },
    { customIcon: <PostgresIcon />, name: "PostgreSQL" },
    { faClass: "fa-solid fa-database", color: "#38bdf8", name: "SQL" },
    { faClass: "fa-brands fa-bootstrap", color: "#8b5cf6", name: "Bootstrap" },
    { faClass: "fa-brands fa-github", color: "#ffffff", name: "GitHub" },
    { faClass: "fa-brands fa-jira", color: "#2684ff", name: "Jira" },
  ],
};

const ResumeItem = ({ time, title, institute }) => (
  <div className="resume-item">
    <div className="time">{time}</div>
    <h3 className="resume-title">{title}</h3>
    <div className="institute">{institute}</div>
  </div>
);

const Section = ({ headerIcon, title, items }) => (
  <div className="col-md-6">
    <div className="section-header mb-4">
      <h2 className="section-title d-flex align-items-center gap-3">
        <img src={headerIcon} alt="" className="section-header-icon" />
        <span>{title}</span>
      </h2>
    </div>
    <div className="resume-widget">
      {items.map((item, index) => (
        <ResumeItem
          key={index}
          time={item.time}
          title={item.title}
          institute={item.institute}
        />
      ))}
    </div>
  </div>
);

const Skills = () => (
  <div className="skills-section pt-5 mt-5" id="skills">
    <div className="row justify-content-center mb-5">
      <div className="col-lg-7 text-center">
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">
          Crafting interactive designs, coding ideas, solving problems, and
          building seamless web experiences.
        </p>
      </div>
    </div>

    <div className="row g-3 g-md-4 justify-content-center">
      {data.skills.map((skill, index) => (
        <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={index}>
          <div className="skill-item text-center">
            <div className="skill-inner">
              <div className="icon-box">
                {skill.icon ? (
                  <img src={skill.icon} alt={skill.name} />
                ) : skill.customIcon ? (
                  skill.customIcon
                ) : (
                  <i
                    className={`${skill.faClass} skill-fa-icon`}
                    style={{ color: skill.color }}
                    aria-hidden="true"
                  ></i>
                )}
              </div>
            </div>
            <p className="skill-name">{skill.name}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Experience = () => {
  return (
    <section className="section-spacing" id="about">
      <div className="container">
        <div className="row g-4 g-md-5">
          <Section
            headerIcon={certificateIcon}
            title="My Experience"
            items={data.experience}
          />
          <Section
            headerIcon={educationIcon}
            title="My Education"
            items={data.education}
          />
        </div>
        <Skills />
      </div>
    </section>
  );
};

export default Experience;
