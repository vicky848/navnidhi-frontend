
import React from "react";
import { Link } from "react-router-dom";
import {
  MdLocationOn,
  MdPhone,
  MdEmail,
  MdAccessTime,
  MdArrowForward,
  MdSchool,
  MdKeyboardArrowUp,
  MdOpenInNew,
} from "react-icons/md";

import {
  FaWhatsapp,
} from "react-icons/fa";

import SocialMediaLink from "../SocialMediaLink";
import "./index.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/service" },
    { name: "Admissions", path: "/admission" },
    { name: "Gallery", path: "/gallery" },
    { name: "Career", path: "/career" },
    { name: "Contact Us", path: "/contact" },
  ];

  const usefulLinks = [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Refund Policy", path: "/refund-policy" },
    { name: "Sitemap", path: "/sitemap" },
  ];

  const phoneNumber = "918294647101";

  const whatsappMessage = encodeURIComponent(
    "Hello Navnidhi Special School, I would like to know more about admissions."
  );

  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=M-471+Guru+Harkishan+Nagar+Paschim+Vihar+New+Delhi+110087";

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="np-footer">

      {/* TOP CTA */}
      <div className="np-footer-cta">
        <div className="np-footer-cta-content">
          <div>
            <span className="np-footer-cta-label">
              BEGIN YOUR JOURNEY WITH US
            </span>

            <h2>
              Every Child Deserves a
              <span> Brighter Future.</span>
            </h2>

            <p>
              Connect with Navnidhi Special School to learn more about
              our educational approach and admission process.
            </p>
          </div>

          <Link to="/admission" className="np-footer-cta-button">
            Explore Admissions
            <MdArrowForward />
          </Link>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="np-footer-main">
        <div className="np-footer-container">

          <div className="np-footer-grid">

            {/* BRAND COLUMN */}
            <div className="np-footer-brand">

              <Link to="/" className="np-footer-logo">
                <img
                  src="/image/nav-logo.png"
                  alt="Navnidhi Special School Logo"
                />

                <span>
                  <strong>Navnidhi</strong>
                  <small>Special School</small>
                </span>
              </Link>

              <p className="np-footer-about">
                Dedicated to supporting children's learning,
                development and independence through care,
                guidance and educational opportunities.
              </p>

              <div className="np-footer-social">
                <h4>Connect With Us</h4>
                <SocialMediaLink />
              </div>
            </div>

            {/* NAVIGATION */}
            <div className="np-footer-column">
              <h3>Quick Links</h3>

              <span className="np-footer-heading-line"></span>

              <ul>
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path}>
                      <MdArrowForward />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* USEFUL LINKS */}
            <div className="np-footer-column">
              <h3>Useful Information</h3>

              <span className="np-footer-heading-line"></span>

              <ul>
                {usefulLinks.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path}>
                      <MdArrowForward />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="np-footer-admission-note">
                <MdSchool />
                <div>
                  <strong>Admissions</strong>
                  <p>Enquire about the admission process.</p>
                </div>
              </div>
            </div>

            {/* CONTACT */}
            <div className="np-footer-column np-footer-contact">
              <h3>Get In Touch</h3>

              <span className="np-footer-heading-line"></span>

              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="np-footer-contact-item"
              >
                <span className="np-footer-contact-icon">
                  <MdLocationOn />
                </span>

                <span>
                  <strong>Our Address</strong>
                  M-471, Guru Harkishan Nagar,
                  Paschim Vihar, New Delhi - 110087
                  <small>Get Directions <MdOpenInNew /></small>
                </span>
              </a>

              <a
                href="tel:01146562443"
                className="np-footer-contact-item"
              >
                <span className="np-footer-contact-icon">
                  <MdPhone />
                </span>

                <span>
                  <strong>Landline</strong>
                  011-46562443
                </span>
              </a>

              <a
                href="tel:+918294647101"
                className="np-footer-contact-item"
              >
                <span className="np-footer-contact-icon">
                  <MdPhone />
                </span>

                <span>
                  <strong>Mobile</strong>
                  +91 8294647101
                </span>
              </a>

              <a
                href="mailto:info@navnidhispecialschool.in"
                className="np-footer-contact-item"
              >
                <span className="np-footer-contact-icon">
                  <MdEmail />
                </span>

                <span>
                  <strong>Email Us</strong>
                  info@navnidhispecialschool.in
                </span>
              </a>

              <div className="np-footer-contact-item">
                <span className="np-footer-contact-icon">
                  <MdAccessTime />
                </span>

                <span>
                  <strong>Office Hours</strong>
                  Contact us for current timings.
                </span>
              </div>

            </div>

          </div>

          {/* WHATSAPP STRIP */}
          <div className="np-footer-whatsapp">
            <div>
              <FaWhatsapp />
              <span>
                Have an admission enquiry? We are happy to help.
              </span>
            </div>

            <a
              href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
              <MdArrowForward />
            </a>
          </div>

          {/* BOTTOM */}
          <div className="np-footer-bottom">

            <p>
              © {currentYear} <strong>Navnidhi Special School</strong>.
              All Rights Reserved.
            </p>

            <p className="np-footer-made">
              Education • Care • Development
            </p>

            <button
              type="button"
              className="np-footer-top-button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
            >
              <MdKeyboardArrowUp />
            </button>

          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
