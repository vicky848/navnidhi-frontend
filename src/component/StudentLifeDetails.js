
import { Link, useParams } from "react-router-dom";
import {
  MdSportsSoccer,
  MdPalette,
  MdMusicNote,
  MdSchool,
  MdEvent,
  MdArrowForward,
  MdCheckCircle,
} from "react-icons/md";
import "./StudentLifeDetails.css";

const studentLifeData = {
  sports: {
    title: "Sports & Fitness",
    subtitle: "Building confidence, fitness and teamwork through joyful physical activities.",
    icon: MdSportsSoccer,
    intro: "At Navnidhi Special School, sports and fitness activities help students develop physical strength, coordination, confidence and social skills.",
    activities: [
      "Indoor and outdoor games",
      "Yoga and exercise sessions",
      "Physical coordination activities",
      "Group games and teamwork",
      "Fun fitness activities",
    ],
  },

  "art-craft": {
    title: "Art & Craft",
    subtitle: "Encouraging creativity, imagination and self-expression.",
    icon: MdPalette,
    intro: "Art and craft activities give students an opportunity to express themselves, explore colours and develop their creativity.",
    activities: [
      "Drawing and colouring",
      "Paper craft activities",
      "Painting and creative artwork",
      "Handmade projects",
      "Fine motor skill activities",
    ],
  },

  "dance-music": {
    title: "Dance & Music",
    subtitle: "Expressing happiness through rhythm, movement and music.",
    icon: MdMusicNote,
    intro: "Dance and music activities encourage students to participate, express emotions, improve coordination and enjoy learning together.",
    activities: [
      "Dance practice",
      "Music and singing",
      "Rhythm and movement",
      "Cultural performances",
      "Group music activities",
    ],
  },

  "smart-classes": {
    title: "Smart Classes",
    subtitle: "Making learning interactive, engaging and enjoyable.",
    icon: MdSchool,
    intro: "Our interactive learning activities support students through engaging educational experiences and visual learning methods.",
    activities: [
      "Interactive classroom learning",
      "Visual learning activities",
      "Educational games",
      "Digital learning sessions",
      "Individual learning support",
    ],
  },

  events: {
    title: "School Events",
    subtitle: "Celebrating every achievement, festival and special moment.",
    icon: MdEvent,
    intro: "School events create opportunities for students to participate, celebrate, build friendships and showcase their abilities.",
    activities: [
      "Annual celebrations",
      "Festival celebrations",
      "Special day activities",
      "Cultural programmes",
      "Student participation events",
    ],
  },
};

const StudentLifeDetails = () => {
  const { slug } = useParams();
  const page = studentLifeData[slug];

  if (!page) {
    return (
      <div className="sl-not-found">
        <h2>Student Life Page Not Found</h2>
        <Link to="/gallery">Back to Gallery</Link>
      </div>
    );
  }

  const Icon = page.icon;

  return (
    <main className="sl-detail-page">

      {/* HERO */}
      <section className="sl-hero">
        <div className="sl-container">
          <div className="sl-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/gallery">Student Life</Link>
            <span>/</span>
            <span>{page.title}</span>
          </div>

          <div className="sl-hero-content">
            <div className="sl-icon-box">
              <Icon />
            </div>

            <span className="sl-eyebrow">LIFE AT NAVNIDHI</span>
            <h1>{page.title}</h1>
            <p>{page.subtitle}</p>

            <Link to="/gallery" className="sl-back-btn">
              Explore Student Life
              <MdArrowForward />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="sl-intro-section">
        <div className="sl-container sl-intro-grid">
          <div>
            <span className="sl-section-label">OUR STUDENT ACTIVITIES</span>
            <h2>Every Child Deserves a Chance to Shine</h2>
            <p>{page.intro}</p>
          </div>

          <div className="sl-highlight-card">
            <span className="sl-highlight-icon">
              <Icon />
            </span>
            <h3>Learning Beyond Classrooms</h3>
            <p>
              Every activity is an opportunity for students to explore
              their abilities, learn new skills and enjoy meaningful experiences.
            </p>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="sl-activities-section">
        <div className="sl-container">
          <div className="sl-section-heading">
            <span className="sl-section-label">WHAT WE DO</span>
            <h2>Activities & Experiences</h2>
            <p>Explore the different activities that make student life special.</p>
          </div>

          <div className="sl-activities-grid">
            {page.activities.map((activity, index) => (
              <div className="sl-activity-card" key={activity}>
                <span className="sl-activity-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <MdCheckCircle className="sl-check-icon" />
                <h3>{activity}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sl-cta-section">
        <div className="sl-container sl-cta-content">
          <div>
            <span>DISCOVER MORE</span>
            <h2>Every Small Step Is a Big Achievement.</h2>
            <p>Explore more activities and experiences at Navnidhi Special School.</p>
          </div>
          <Link to="/contact" className="sl-contact-btn">
            Contact Us <MdArrowForward />
          </Link>
        </div>
      </section>

    </main>
  );
};

export default StudentLifeDetails;








