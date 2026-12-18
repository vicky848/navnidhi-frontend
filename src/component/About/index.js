
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  MdSchool,
  MdFavorite,
  MdVerifiedUser,
  MdCheckCircle,
  MdAccessibilityNew,
  MdTrendingUp,
  MdVolunteerActivism,
  MdArrowOutward,
  MdHandshake,
  MdLightbulb,
} from "react-icons/md";
import "./index.css";

const PUBLIC = process.env.PUBLIC_URL || "";
const HERO_IMG = `${PUBLIC}/image/navnidhi4.png`;
const SCHOOL_IMG = `${PUBLIC}/image/school.jpg`;

const MISSION = [
  "Provide quality special education and therapy services",
  "Support holistic development of every child",
  "Encourage parental involvement and guidance",
  "Create awareness and acceptance in society",
];

const SERVICES = [
  "Special Education and Individualised Education Plans (IEPs)",
  "Occupational Therapy and Physiotherapy",
  "Speech and Language Therapy",
  "ABA Therapy and Behaviour Modification",
  "Early Intervention and Remedial Education",
  "Sensory Integration and Life Skills Training",
  "Communication and Social Skills Development",
  "Computer Education, Music, Dance, Art & Craft",
  "Sports, Yoga and Recreational Activities",
  "Parent Training and Guidance for Home-Based Education",
  "Parent Counselling and Family Support",
];

const VOCATIONAL = [
  "Candle and Diya Making",
  "Masala (Spices) Packaging",
  "Dry Fruit Sorting and Packaging",
  "Chocolate Making and Packaging",
  "Basic Cooking Skills",
  "Paper Bag and Envelope Making",
  "Computer Education and Digital Skills",
  "Art, Craft and Product Packaging",
];

const ACHIEVEMENTS = [
  {
    number: "10",
    suffix: "",
    title: "Students Mainstreamed",
    description:
      "Students successfully transitioned from Navnidhi Special School to mainstream schools under the CWSN category after receiving education, therapy and training.",
    icon: MdSchool,
  },
  {
    number: "06",
    suffix: "",
    title: "Family Business Participation",
    description:
      "Students received practical training to participate in family businesses and everyday work activities.",
    icon: MdTrendingUp,
  },
];

const WHY = [
  {
    icon: MdSchool,
    number: "01",
    title: "Dedicated Educators",
    description:
      "Educational support focused on each child's individual learning needs and abilities.",
  },
  {
    icon: MdFavorite,
    number: "02",
    title: "Individual Attention",
    description:
      "We respect every child's unique abilities, learning pace and potential.",
  },
  {
    icon: MdVerifiedUser,
    number: "03",
    title: "Supportive Environment",
    description:
      "A caring environment where children are encouraged to learn, participate and grow.",
  },
];

const Reveal = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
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
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`about-reveal ${visible ? "ab-visible" : ""} ${className}`}
      style={{ "--ab-delay": `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const About = () => {
  return (
    <main className="about-page">
      {/* HERO */}
      <section
        className="about-hero"
        style={{ "--hero-image": `url("${HERO_IMG}")` }}
      >
        <div className="about-hero-overlay" />

        <div className="about-container about-hero-container">
          <div className="about-hero-content">
          

            <h1>
              Every Child Has
              <span> A World of Possibilities.</span>
            </h1>

            <p>
              Empowering children with special needs through education,
              therapy, care and opportunities to grow with confidence.
            </p>

            <div className="about-hero-actions">
              <Link to="/admission" className="about-btn about-btn-gold">
                Explore Admissions
                <MdArrowOutward />
              </Link>

              <Link to="/contact" className="about-text-link">
                Talk to Our Team <MdArrowOutward />
              </Link>
            </div>
          </div>

          <div className="about-hero-bottom">
            <span>EDUCATION</span>
            <span>CARE</span>
            <span>INDEPENDENCE</span>
          </div>
        </div>

        <div className="about-hero-side-text">
          NAVNIDHI SPECIAL SCHOOL
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-intro about-section">
        <div className="about-container about-intro-grid">
          <Reveal className="about-intro-visual">
            <div className="about-image-frame">
              <img
                src={SCHOOL_IMG}
                alt="Navnidhi Special School"
                loading="lazy"
                width="700"
                height="550"
              />
            </div>

            <div className="about-image-caption">
              <span className="about-caption-icon">
                <MdFavorite />
              </span>
              <div>
                <strong>Every Child Matters</strong>
                <span>Every Ability Deserves Opportunity</span>
              </div>
            </div>

            <div className="about-image-decoration" />
          </Reveal>

          <Reveal className="about-intro-content" delay={120}>
            <span className="about-overline">
              <span /> OUR STORY
            </span>

            <h2>
              A Place Where
              <em> Every Ability</em>
              <br />
              Is Celebrated.
            </h2>

            <p className="about-lead">
              Navnidhi Special School is dedicated to the education,
              therapy and overall development of children with special
              needs.
            </p>

            <p>
              We believe every child has unique abilities. Our aim is to
              recognise those abilities and provide the right support,
              skills and opportunities to help children become confident,
              independent and self-reliant.
            </p>

            <p>
             <p>
  Navnidhi Special School was established in 2022 with a
  commitment to creating meaningful learning opportunities
  for children with special needs. We focus on education,
  therapy, life skills and the overall development of every child.
</p>
            </p>

            <div className="about-intro-footer">
              <div className="about-year">
                <strong>2022</strong>
                <span>Year of Establishment</span>
              </div>

              <Link to="/contact" className="about-underlined-link">
                Get to Know Us <MdArrowOutward />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="about-purpose about-section">
        <div className="about-container">
          <Reveal className="about-section-heading">
            <span className="about-overline">
              <span /> OUR PURPOSE
            </span>
            <h2>
              Guided by Purpose.
              <em> Driven by Possibility.</em>
            </h2>
            <p>
              Our vision and mission shape the way we support,
              educate and encourage every child.
            </p>
          </Reveal>

          <div className="about-purpose-grid">
            <Reveal className="about-purpose-card about-vision-card">
              <div className="about-purpose-top">
                <span className="about-purpose-icon">
                  <MdLightbulb />
                </span>
                <span className="about-card-index">01 / VISION</span>
              </div>

              <h3>Our Vision</h3>

              <p>
                To create an inclusive society where children with
                special needs are empowered with education, life
                skills and confidence to live with dignity and
                independence.
              </p>

              <div className="about-purpose-decoration">01</div>
            </Reveal>

            <Reveal
              className="about-purpose-card about-mission-card"
              delay={140}
            >
              <div className="about-purpose-top">
                <span className="about-purpose-icon">
                  <MdVolunteerActivism />
                </span>
                <span className="about-card-index">02 / MISSION</span>
              </div>

              <h3>Our Mission</h3>

              <ul>
                {MISSION.map((item) => (
                  <li key={item}>
                    <MdCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="about-purpose-decoration">02</div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="about-services about-section">
        <div className="about-container">
          <Reveal className="about-section-heading">
            <span className="about-overline">
              <span /> WHAT WE DO
            </span>
            <h2>
              Support That Helps
              <em> Children Flourish.</em>
            </h2>
            <p>
              Educational, therapeutic and developmental services
              focused on helping every child progress.
            </p>
          </Reveal>

          <div className="about-services-grid">
            {SERVICES.map((service, index) => (
              <Reveal
                key={service}
                className="about-service-reveal"
                delay={(index % 3) * 80}
              >
                <article className="about-service-card">
                  <div className="about-service-card-top">
                    <span className="about-service-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <MdCheckCircle className="about-service-check" />
                  </div>

                  <h3>{service}</h3>
                  <span className="about-service-bottom-line" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VOCATIONAL TRAINING */}
      <section className="about-vocational about-section">
        <div className="about-container about-vocational-grid">
          <Reveal className="about-vocational-content">
            <span className="about-overline">
              <span /> SKILLS FOR TOMORROW
            </span>

            <h2>
              Learning Skills.
              <em> Building Independence.</em>
            </h2>

            <p>
              Vocational training helps students explore practical
              activities, develop useful skills and build confidence
              through hands-on learning.
            </p>

            <div className="about-vocational-note">
              <MdAccessibilityNew />
              <span>
                Encouraging abilities, confidence and participation
                through practical skill development.
              </span>
            </div>

            <Link to="/contact" className="about-underlined-link">
              Learn More <MdArrowOutward />
            </Link>
          </Reveal>

          <Reveal className="about-vocational-list" delay={130}>
            <div className="about-vocational-list-heading">
              <span>OUR TRAINING ACTIVITIES</span>
              <span>08 AREAS</span>
            </div>

            {VOCATIONAL.map((item, index) => (
              <div className="about-vocational-item" key={item}>
                <span className="about-vocational-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="about-vocational-name">{item}</span>
                <MdArrowOutward />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="about-impact about-section">
        <div className="about-container">
          <Reveal className="about-section-heading">
            <span className="about-overline">
              <span /> OUR IMPACT
            </span>
            <h2>
              Progress Worth
              <em> Celebrating.</em>
            </h2>
            <p>
              Every milestone reflects the efforts of students,
              teachers, therapists, staff members and parents.
            </p>
          </Reveal>

          <div className="about-impact-grid">
            {ACHIEVEMENTS.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  className="about-impact-reveal"
                  delay={index * 120}
                >
                  <article className="about-impact-card">
                    <div className="about-impact-card-top">
                      <span className="about-impact-icon">
                        <Icon />
                      </span>
                      <span className="about-impact-label">
                        ACHIEVEMENT / 0{index + 1}
                      </span>
                    </div>

                    <strong className="about-impact-number">
                      {item.number}
                    </strong>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="about-impact-footnote">
            <MdHandshake />
            <p>
              These achievements are made possible through the
              continuous dedication of our school community and families.
            </p>
          </div>
        </div>
      </section>

      {/* WHY NAVNIDHI */}
      <section className="about-why about-section">
        <div className="about-container">
          <Reveal className="about-section-heading">
            <span className="about-overline">
              <span /> THE NAVNIDHI APPROACH
            </span>
            <h2>
              Care That Makes
              <em> A Difference.</em>
            </h2>
            <p>
              We believe that the right encouragement and support
              can open new possibilities for every child.
            </p>
          </Reveal>

          <div className="about-why-grid">
            {WHY.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  className="about-why-reveal"
                  delay={index * 100}
                >
                  <article className="about-why-card">
                    <span className="about-why-index">
                      {item.number}
                    </span>

                    <div className="about-why-icon">
                      <Icon />
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="about-final-cta">
        <div className="about-cta-decoration about-cta-decoration-one" />
        <div className="about-cta-decoration about-cta-decoration-two" />

        <div className="about-container about-final-cta-inner">
          <Reveal className="about-final-cta-content">
            <span className="about-overline">
              <span /> TAKE THE NEXT STEP
            </span>

            <h2>
              Every Child Deserves
              <em> A Chance to Shine.</em>
            </h2>

            <p>
              Connect with Navnidhi Special School to learn more
              about our educational and developmental support.
              We would be happy to guide you.
            </p>
          </Reveal>

          <Reveal className="about-final-cta-actions" delay={120}>
            <Link to="/admission" className="about-btn about-btn-gold">
              Apply for Admission <MdArrowOutward />
            </Link>

            <Link to="/contact" className="about-btn about-btn-outline">
              Contact Our Team
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default About;
