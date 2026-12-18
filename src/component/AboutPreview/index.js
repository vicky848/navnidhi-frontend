
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

import {
  MdCheckCircle,
  MdArrowForward,
  MdFavorite,
  MdSchool,
  MdGroups,
  MdAutoAwesome,
} from "react-icons/md";

import "./index.css";

const POINTS = [
  {
    icon: <MdSchool />,
    title: "Trained Special Educators",
  },
  {
    icon: <MdFavorite />,
    title: "Individual Attention",
  },
  {
    icon: <MdGroups />,
    title: "Safe & Friendly Environment",
  },
];

const AboutPreview = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`abp ${visible ? "abp-visible" : ""}`}
      ref={sectionRef}
      aria-labelledby="abp-title"
    >
      <div className="abp-decoration abp-decoration-one"></div>
      <div className="abp-decoration abp-decoration-two"></div>

      <div className="abp-wrap">

        {/* LEFT IMAGE SECTION */}
        <div className="abp-visual">

          <div className="abp-image-frame">
            <img
              src="/image/school.jpg"
              alt="Navnidhi Special School"
              width="640"
              height="480"
              loading="lazy"
            />
          </div>

          <div className="abp-image-shape"></div>

          <div className="abp-image-badge">
            <span className="abp-badge-icon">
              <MdFavorite />
            </span>

            <div>
              <strong>Care & Learning</strong>
              <small>Every child matters</small>
            </div>
          </div>

          <div className="abp-image-caption">
            <MdAutoAwesome />
            <span>Learning. Growing. Shining.</span>
          </div>

        </div>

        {/* RIGHT CONTENT SECTION */}
        <div className="abp-content">

          <div className="abp-eyebrow">
            <span></span>
            WELCOME TO NAVNIDHI
          </div>

          <h2 id="abp-title">
            A Place Where Every Child
            <span> Finds Their Potential.</span>
          </h2>

          <p className="abp-description">
            Navnidhi Special School is committed to supporting children
            with special needs through education, care and guidance.
            We believe every child has unique abilities and deserves
            opportunities to learn, grow and become more independent.
          </p>

          <div className="abp-points">
            {POINTS.map((point, index) => (
              <div
                className="abp-point"
                key={point.title}
                style={{
                  "--abp-delay": `${index * 120}ms`,
                }}
              >
                <span className="abp-point-icon">
                  {point.icon}
                </span>

                <span>{point.title}</span>

                <MdCheckCircle className="abp-point-check" />
              </div>
            ))}
          </div>

          <div className="abp-actions">
            <Link to="/about" className="abp-btn">
              Discover Our School
              <MdArrowForward />
            </Link>

            <span className="abp-trust-text">
              <MdFavorite />
              Every child deserves to shine
            </span>
          </div>

          {/* BOTTOM HIGHLIGHT */}
          <div className="abp-bottom-highlight">
            <div className="abp-highlight-icon">
              <MdSchool />
            </div>

            <div>
              <strong>Learning with Purpose</strong>
              <p>
                Encouraging every child to explore their abilities
                at their own pace.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
