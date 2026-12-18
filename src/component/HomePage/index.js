
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  MdSchool,
  MdWork,
  MdEmojiPeople,
  MdRecordVoiceOver,
  MdPanTool,
  MdPsychology,
  MdAccessibilityNew,
  MdChildCare,
  MdHotel,
  MdLocalHospital,
  MdArrowForward,
  MdFavorite,
  MdVerified,
  MdGroups,
  MdMenuBook,
} from "react-icons/md";

import AboutPreview from "../AboutPreview";
import FAQ from "../Facilitiessection";
import Gallery from "../Gallery";
import WhatsappButton from "../WhatsappButton";
import ChatBot from "../Chatbot";
import DaycareCard from "../DaycareCard";
import Whychooseus from "../Whychooseus";
import AdmissionPopup from "../AdmissionPopup";

import "./index.css";

/* ================= FACILITIES DATA ================= */

const TABS = [
  { key: "all", label: "All Facilities" },
  { key: "learning", label: "Education" },
  { key: "therapy", label: "Therapies" },
  { key: "care", label: "Care & Support" },
];

const FACILITIES = [
  {
    cat: "learning",
    icon: MdSchool,
    title: "Special Education",
    text: "Individualized learning plans designed around each child's abilities, learning pace and educational needs.",
  },
  {
    cat: "learning",
    icon: MdWork,
    title: "Vocational Training",
    text: "Practical skill development to encourage independence, confidence and future opportunities.",
  },
  {
    cat: "learning",
    icon: MdEmojiPeople,
    title: "Life Skills Development",
    text: "Building everyday abilities, personal hygiene, communication and independent living skills.",
  },
  {
    cat: "therapy",
    icon: MdRecordVoiceOver,
    title: "Speech Therapy",
    text: "Supporting communication, language development, articulation and everyday interactions.",
  },
  {
    cat: "therapy",
    icon: MdPanTool,
    title: "Occupational Therapy",
    text: "Activities supporting sensory processing, motor coordination and daily living abilities.",
  },
  {
    cat: "therapy",
    icon: MdPsychology,
    title: "Behaviour Modification",
    text: "Individualized support for positive behaviour, emotional regulation and social development.",
  },
  {
    cat: "therapy",
    icon: MdAccessibilityNew,
    title: "Physiotherapy",
    text: "Supporting physical development, posture, mobility, coordination and strength.",
  },
  {
    cat: "care",
    icon: MdChildCare,
    title: "Day Care Centre",
    text: "A supportive environment with structured activities, supervision and individual attention.",
  },
  {
    cat: "care",
    icon: MdHotel,
    title: "Hostel Facility",
    text: "Residential care with structured routines and support for everyday activities.",
  },
  {
    cat: "care",
    icon: MdLocalHospital,
    title: "Integrated Therapy Centre",
    text: "Access to different developmental support services under one coordinated environment.",
  },
];

const STATS = [
  { end: 150, label: "Students Supported", icon: MdGroups },
  { end: 20, label: "Dedicated Teachers", icon: MdSchool },
  { end: 4, label: "Years of Experience", icon: MdVerified },
  {
  end: 43,
  label: "Children Mainstreamed into Regular Schools",
  icon: MdSchool,
},
{
  end: 17,
  label: "Students Placed in Employment",
  icon: MdWork,
},
];

const HERO_POINTS = [
  "NIOS OBE Study Centre",
  "Education & Therapy Support",
  "Day Care & Hostel",
];

/* ================= INTERSECTION HOOK ================= */

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, seen];
};

/* ================= COUNTER ================= */

const CountUp = ({ end, suffix = "+" }) => {
  const [ref, seen] = useInView(0.4);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!seen) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setValue(end);
      return;
    }

    let animationFrame;
    const start = performance.now();
    const duration = 1400;

    const animate = (now) => {
      const progress = Math.min(
        (now - start) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setValue(Math.round(end * eased));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [seen, end]);

  return (
    <span ref={ref}>
      {value}{suffix}
    </span>
  );
};

/* ================= HOMEPAGE ================= */

const HomePage = () => {
  const [tab, setTab] = useState("all");
  const [gridRef, gridSeen] = useInView(0.1);

  const visible =
    tab === "all"
      ? FACILITIES
      : FACILITIES.filter((item) => item.cat === tab);

  return (
    <main className="home-page-container">

      <AdmissionPopup />

      {/* ============== HERO ============== */}

      <section className="hp-hero">

        <div className="hp-hero-background" />

        <div className="hp-wrap hp-hero-layout">

          <div className="hp-hero-copy">

            <div className="hp-hero-badge">
              <MdFavorite />
              <span>Every Child Deserves a Brighter Future</span>
            </div>
            <div>
            

            <h1>
              A Place Where
              <span> Every Child </span>
              Can Grow & Shine.
            </h1>
            
            </div>

            <p className="hp-hero-lead">
              Empowering children with special needs through
              personalized education, professional support,
              care and opportunities to grow independently.
            </p>

            <div className="hp-hero-actions">

              <Link
                to="/admission"
                className="hp-btn hp-btn-primary"
              >
                Explore Admissions
                <MdArrowForward />
              </Link>

              <Link
                to="/contact"
                className="hp-btn hp-btn-outline"
              >
                Contact Our Team
              </Link>

            </div>

            <div className="hp-hero-points">
              {HERO_POINTS.map((point) => (
                <span key={point}>
                  <MdVerified />
                  {point}
                </span>
              ))}
            </div>

          </div>

          <div className="hp-hero-visual">

            <div className="hp-hero-image">
              <img
                src="/image/navnidhi4.png"
                alt="Learning environment at Navnidhi Special School"
                fetchPriority="high"
              />
            </div>

            <div className="hp-hero-floating-card">
              <span className="hp-floating-icon">
                <MdFavorite />
              </span>
              <div>
                <strong>Learn with Love</strong>
                <p>Grow with Confidence</p>
              </div>
            </div>

            <div className="hp-hero-decoration" />

          </div>

        </div>

        <div className="hp-hero-bottom">
          <div className="hp-wrap hp-hero-bottom-inner">
            <span>Education</span>
            <span>Therapy</span>
            <span>Development</span>
            <span>Independence</span>
          </div>
        </div>

      </section>

      {/* ============== ABOUT ============== */}

      <AboutPreview />

      {/* ============== FACILITIES ============== */}

      <section
        className="hp-facilities"
        aria-labelledby="hp-fac-title"
      >

        <div className="hp-wrap">

          <div className="hp-section-heading">

            <span className="hp-section-tag">
              WHAT WE OFFER
            </span>

            <h2 id="hp-fac-title">
              Complete Support for
              <span> Every Unique Journey</span>
            </h2>

            <p>
              Every child has different abilities and needs.
              Our programs focus on helping each child learn,
              develop and become more independent.
            </p>

          </div>

          <div
            className="hp-tabs"
            role="group"
            aria-label="Filter facilities"
          >
            {TABS.map((item) => (
              <button
                key={item.key}
                type="button"
                className={`hp-tab ${
                  tab === item.key ? "active" : ""
                }`}
                aria-pressed={tab === item.key}
                onClick={() => setTab(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            ref={gridRef}
            className={`hp-grid ${gridSeen ? "in" : ""}`}
          >

            {visible.map(({ cat, icon: Icon, title, text }, i) => (

              <article
                key={title}
                className={`hp-card hp-${cat}`}
                style={{ "--i": i }}
              >

                <div className="hp-card-top">
                  <span className="hp-card-icon">
                    <Icon aria-hidden="true" />
                  </span>

                  <span className="hp-card-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{title}</h3>

                <p>{text}</p>

                <div className="hp-card-bottom">
                  <span>Learn More</span>
                  <MdArrowForward />
                </div>

              </article>

            ))}

          </div>

          <div className="hp-facilities-footer">
            <Link to="/contact" className="hp-text-link">
              Discuss Your Child's Needs
              <MdArrowForward />
            </Link>
          </div>

        </div>

      </section>

      {/* ============== IMPACT STATS ============== */}

      <section className="hp-stats">
        <div className="hp-wrap">

          <div className="hp-stats-heading">
            <span>OUR JOURNEY</span>
            <h2>Growing Together, Making a Difference</h2>
          </div>

          <div className="hp-stats-row">

            {STATS.map((item) => {
              const Icon = item.icon;

              return (
                <div className="hp-stat" key={item.label}>

                  <span className="hp-stat-icon">
                    <Icon />
                  </span>

                  <strong>
                    <CountUp end={item.end} />
                  </strong>

                  <span className="hp-stat-label">
                    {item.label}
                  </span>

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* ============== WHY CHOOSE US ============== */}

      <Whychooseus />

      {/* ============== GALLERY ============== */}

      <Gallery />

      {/* ============== DAYCARE ============== */}

      <DaycareCard />

      {/* ============== FAQ ============== */}

      <FAQ />

      {/* ============== ADMISSION CTA ============== */}

      <section className="hp-cta">

        <div className="hp-wrap">

          <div className="hp-cta-inner">

            <div className="hp-cta-content">

              <span className="hp-section-tag">
                WE ARE HERE TO HELP
              </span>

              <h2>
                Let's Build a Brighter
                <span> Future Together.</span>
              </h2>

              <p>
                Have questions about admissions, education or
                available facilities? Our team is here to help
                you understand the next steps.
              </p>

              <div className="hp-cta-actions">

                <Link
                  to="/admission"
                  className="hp-btn hp-btn-primary"
                >
                  Apply for Admission
                  <MdArrowForward />
                </Link>

                <Link
                  to="/contact"
                  className="hp-cta-contact"
                >
                  Talk to Our Team
                </Link>

              </div>

            </div>

            <div className="hp-cta-icon">
              <MdMenuBook />
            </div>

          </div>

        </div>

      </section>

      <WhatsappButton />
      <ChatBot />

    </main>
  );
};

export default HomePage;
