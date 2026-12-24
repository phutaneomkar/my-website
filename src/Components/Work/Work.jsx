import React, { useState } from "react";
import "./work.css";
import grx10Img from "../../assets/grx10.png";
import iitbImg from "../../assets/iitb.png";
import portfolioImg from "../../assets/portfolio.png";
import amivyaImg from "../../assets/amivya.jpg";
import intentfarmImg from "../../assets/intentfarm.jpg";
import kalakaaarImg from "../../assets/kalakaaar.jpg";
import endurenergyImg from "../../assets/endurenergy.jpg";
import stamosImg from "../../assets/stamos.jpg";
import indiaglassImg from "../../assets/indiaglass.jpg";
import confluencrImg from "../../assets/confluencr.jpg";
import atriaImg from "../../assets/atria.jpg";
import jaipuriarImg from "../../assets/jaipuriar.jpg";

const projects = [
  {
    image: amivyaImg,
    title: "Amivya Health",
    category: "React",
    tags: ["ReactJS", "Healthcare AI", "Responsive UI"],
    description:
      "Unified AI operating system streamlining modern clinical and healthcare workflows.",
    link: "https://www.amivyahealth.com/",
  },
  {
    image: grx10Img,
    title: "GRX10",
    category: "React",
    tags: ["ReactJS", "AI CRM", "Web App"],
    description:
      "AI-native CRM and conversational AI agents built for modern revenue operations.",
    link: "https://grx10.com/",
  },
  {
    image: atriaImg,
    title: "Atria Renewable",
    category: "React",
    tags: ["ReactJS", "Clean Energy", "Solar Tech"],
    description:
      "Premium rooftop solar experience engineered for residential and commercial performance.",
    link: "https://www.atriarenewable.com/",
  },
  {
    image: jaipuriarImg,
    title: "Jaipuriar School",
    category: "Wordpress",
    tags: ["WordPress", "Education", "CBSE Portal"],
    description:
      "Senior secondary CBSE school website with admissions, academics, and parent portals.",
    link: "https://jaipuriarschool.org/",
  },
  {
    image: confluencrImg,
    title: "Confluencr",
    category: "Wordpress",
    tags: ["WordPress", "Influencer Marketing", "Brand Campaigns"],
    description:
      "Influencer marketing agency platform connecting brands with creators across India.",
    link: "https://confluencr.com/",
  },
  {
    image: endurenergyImg,
    title: "Endur Energy",
    category: "Wordpress",
    tags: ["WordPress", "Custom Theme", "Clean Energy"],
    description:
      "Commercial and residential battery storage solutions platform with lead capture.",
    link: "https://endurenergy.com/",
  },
  {
    image: stamosImg,
    title: "Stamos & Stamos Firm",
    category: "Wordpress",
    tags: ["WordPress", "CPA Firm", "Lead Gen"],
    description:
      "Financial management and CPA advisory website built for client consultations.",
    link: "https://stamosandstamosfirm.com/",
  },
  {
    image: indiaglassImg,
    title: "India Glass & Crockery",
    category: "Wordpress",
    tags: ["WordPress", "Hospitality", "Catalog"],
    description:
      "Hospitality glassware, crockery, and tableware brand showcase website.",
    link: "https://indiaglassandcrockery.com/",
  },
  {
    image: intentfarmImg,
    title: "Intent Farm",
    category: "Wordpress",
    tags: ["WordPress", "Agency", "Performance"],
    description:
      "Performance-driven digital advertising agency website with conversion-focused UX.",
    link: "https://intentfarm.com/",
  },
  {
    image: kalakaaarImg,
    title: "Kalakaaar",
    category: "Wordpress",
    tags: ["WordPress", "Creator Economy", "UI/UX"],
    description:
      "Creator representation and business management platform for digital talent.",
    link: "https://kalakaaar.com/",
  },
  {
    image: iitbImg,
    title: "IITB Research Park",
    category: "Wordpress",
    tags: ["WordPress", "Enterprise", "SEO"],
    description:
      "Institutional web platform showcasing research programs, labs, and startups.",
    link: "https://iitbresearchpark.com/",
  },
  {
    image: portfolioImg,
    title: "Personal Portfolio",
    category: "React",
    tags: ["ReactJS", "Vite", "Bootstrap"],
    description:
      "Interactive React & Vite developer portfolio with modern dark-mode aesthetics.",
    link: "#banner",
  },
];

export const Work = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const filters = ["All", "Wordpress", "React"];

  const getCount = (filter) =>
    filter === "All"
      ? projects.length
      : projects.filter((p) => p.category === filter).length;

  const filteredData =
    selectedFilter === "All"
      ? projects
      : projects.filter((item) => item.category === selectedFilter);

  const showFeatured = selectedFilter === "All" && filteredData.length > 0;
  const featuredProject = showFeatured ? filteredData[0] : null;
  const gridProjects = showFeatured ? filteredData.slice(1) : filteredData;

  return (
    <section className="section-spacing" id="mywork">
      <div className="container">
        <div className="row justify-content-center mb-4">
          <div className="col-lg-7 text-center">
            <span className="work-eyebrow">Portfolio Showcase</span>
            <h2 className="section-title">My Recent Works</h2>
            <p className="section-subtitle">
              Showcasing responsive, modern web solutions crafted with clean code,
              intuitive UX, and reliable performance.
            </p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="d-flex justify-content-center mb-5">
          <div className="filter-pill-group" role="tablist" aria-label="Project categories">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={selectedFilter === filter}
                onClick={() => setSelectedFilter(filter)}
                className={`filter-btn ${
                  selectedFilter === filter ? "active-filter" : ""
                }`}
              >
                <span>{filter}</span>
                <span className="filter-count">{getCount(filter)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Featured Project Spotlight (when viewing All) */}
        {featuredProject && (
          <div className="mb-4">
            <a
              href={featuredProject.link}
              target={featuredProject.link.startsWith("http") ? "_blank" : undefined}
              rel={
                featuredProject.link.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="work-card work-card-featured"
            >
              <div className="row g-0 align-items-center">
                <div className="col-lg-7">
                  <div className="work-img-box work-img-featured">
                    <img
                      src={featuredProject.image}
                      alt={featuredProject.title}
                      className="work-img"
                    />
                    <span className="work-featured-badge">
                      <i className="fa-solid fa-star me-1"></i> Featured
                    </span>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="work-card-body work-featured-body">
                    <span className="work-category-badge">
                      {featuredProject.category}
                    </span>
                    <h3 className="work-card-title work-featured-title">
                      {featuredProject.title}
                    </h3>
                    <p className="work-card-desc mb-3">
                      {featuredProject.description}
                    </p>
                    <div className="work-tags mb-4">
                      {featuredProject.tags.map((tag, i) => (
                        <span className="work-tag" key={i}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="work-cta-link">
                      Visit Live Site{" "}
                      <i className="fa-solid fa-arrow-up-right-from-square ms-2"></i>
                    </span>
                  </div>
                </div>
              </div>
            </a>
          </div>
        )}

        {/* Project Grid */}
        <div className="row g-4">
          {gridProjects.length > 0 ? (
            gridProjects.map((item, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-4">
                <a
                  href={item.link}
                  target={item.link.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.link.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="work-card"
                >
                  <div className="work-img-box">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="work-img"
                    />
                    <div className="work-img-overlay">
                      <span className="work-overlay-pill">
                        Live Preview{" "}
                        <i className="fa-solid fa-arrow-up-right-from-square ms-2"></i>
                      </span>
                    </div>
                  </div>
                  <div className="work-card-body d-flex flex-column flex-grow-1">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="work-category-badge mb-0">
                        {item.category}
                      </span>
                      <span className="work-arrow" aria-hidden="true">
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                      </span>
                    </div>
                    <h3 className="work-card-title">{item.title}</h3>
                    <p className="work-card-desc mb-3">{item.description}</p>
                    <div className="work-tags mt-auto">
                      {item.tags.map((tag, i) => (
                        <span className="work-tag" key={i}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </div>
            ))
          ) : (
            <p className="text-center col-12">
              No work available for this category.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
