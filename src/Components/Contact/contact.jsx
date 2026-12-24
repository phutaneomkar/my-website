import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    conName: "",
    conLName: "",
    conEmail: "",
    conPhone: "",
    conMessage: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.conEmail.trim() || !formData.conMessage.trim()) {
      return;
    }
    setSubmitted(true);
    setFormData({
      conName: "",
      conLName: "",
      conEmail: "",
      conPhone: "",
      conMessage: "",
    });
  };

  return (
    <section className="section-spacing" id="contact">
      <div className="container">
        <div className="row align-items-center gy-5">
          {/* Contact Form Section */}
          <div className="col-lg-6 col-md-7 order-2 order-md-1">
            <div className="contact-form-box p-4 p-md-5">
              <div className="section-header mb-4">
                <h2 className="section-title">Let’s work together!</h2>
                <p className="mb-0">
                  I design and code beautifully simple things and I love what I
                  do. Drop a message and I&apos;ll get back to you soon.
                </p>
              </div>

              <form id="contact-form" onSubmit={handleSubmit}>
                <div className="row gx-3 gy-3">
                  <div className="col-sm-6">
                    <div className="form_group">
                      <input
                        type="text"
                        name="conName"
                        id="conName"
                        placeholder="First name"
                        autoComplete="given-name"
                        value={formData.conName}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form_group">
                      <input
                        type="text"
                        name="conLName"
                        id="conLName"
                        placeholder="Last name"
                        autoComplete="family-name"
                        value={formData.conLName}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form_group">
                      <input
                        type="email"
                        name="conEmail"
                        id="conEmail"
                        placeholder="Email address *"
                        autoComplete="email"
                        required
                        value={formData.conEmail}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form_group">
                      <input
                        type="tel"
                        name="conPhone"
                        id="conPhone"
                        placeholder="Phone number"
                        autoComplete="tel"
                        value={formData.conPhone}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form_group">
                      <textarea
                        name="conMessage"
                        id="conMessage"
                        placeholder="Tell me about your project *"
                        required
                        value={formData.conMessage}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                  </div>
                  {submitted && (
                    <div className="col-12">
                      <div className="contact-success-msg">
                        <i className="fa-solid fa-circle-check me-2"></i>
                        Thanks for reaching out! Your message has been received.
                      </div>
                    </div>
                  )}
                  <div className="col-12 pt-1">
                    <button type="submit" className="btn send-msg">
                      Send Message <i className="fa-regular fa-paper-plane ms-2"></i>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Info Section */}
          <div className="col-lg-5 offset-lg-1 col-md-5 order-1 order-md-2">
            <ul className="contact-me list-unstyled d-flex flex-column gap-4 mb-0">
              <li className="contact-info-card">
                <div className="contact-icons">
                  <i className="fa-solid fa-phone-volume"></i>
                </div>
                <div className="text-box">
                  <p>Phone</p>
                  <a href="tel:+919373848156">+91 9373848156</a>
                </div>
              </li>
              <li className="contact-info-card">
                <div className="contact-icons">
                  <i className="fa-regular fa-envelope"></i>
                </div>
                <div className="text-box">
                  <p>Email</p>
                  <a href="mailto:omkar8290@gmail.com">omkar8290@gmail.com</a>
                </div>
              </li>
              <li className="contact-info-card">
                <div className="contact-icons">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div className="text-box">
                  <p>Location</p>
                  <span>Bengaluru, India</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
