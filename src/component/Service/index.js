import { Link } from "react-router-dom";
import servicesData from "../../data/servicesData";
import "./index.css";

import React from "react";

export const Service = () => {
  return (
    <main className="premium-services">
      <section className="services-hero">
        <div className="container">
          <span className="hero-eyebrow">CARE • LEARNING • GROWTH</span>

          <h1>
            Empowering Every Child,
            <br />
            <span>One Step at a Time.</span>
          </h1>

          <p>
            Every child has a unique journey. We provide supportive education,
            therapies and meaningful opportunities to help every child grow.
          </p>

          <Link to="/contact" className="premium-btn">
            Get in Touch <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="services-intro container">
        <div>
          <span className="section-label">WHAT WE DO</span>
          <h2>
            Services Designed Around
            <br />
            <span>Every Child's Potential.</span>
          </h2>
        </div>

        <p>
          Discover our range of educational, therapeutic and developmental
          programs created to support children's individual needs.
        </p>
      </section>

      <section className="container services-grid-section">
        <div className="row g-4">
          {servicesData.map((service, index) => (
            <div className="col-lg-4 col-md-6" key={service.slug}>
              <Link
                to={`/services/${service.slug}`}
                className="premium-service-link"
              >
                <article className="premium-service-card">
                  <div className="service-image-wrapper">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />

                    <span className="service-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="service-card-content">
                    <h3>{service.title}</h3>

                    <p>{service.desc}</p>

                    <div className="service-card-footer">
                      <span>Explore Service</span>
                      <span className="service-arrow">↗</span>
                    </div>
                  </div>
                </article>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="services-bottom">
        <div className="container text-center">
          <span className="section-label">LET'S BEGIN TOGETHER</span>

          <h2>
            Every Child Deserves
            <br />a Chance to Shine.
          </h2>

          <p>
            <p>
              Connect with Navnidhi Special School to discover how our programs
              can support your child.
            </p>
          </p>

          <Link to="/contact" className="premium-btn">
            Contact Our Team <span>↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
};
