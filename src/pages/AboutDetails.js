import { Link, useParams } from "react-router-dom";

import {
  MdSchool,
  MdFlag,
  MdGroups,
  MdHomeWork,
  MdFavorite,
  MdCheckCircle,
  MdArrowOutward,
  MdVolunteerActivism,
  MdLightbulb,
  MdSupportAgent,
} from "react-icons/md";
import "./AboutDetails.css";
// about all details update    
const pages = {
  school: {
    number: "01",
    eyebrow: "GET TO KNOW US",
    title: "About Our School",
    highlight: "Every Ability Matters.",
    intro:
      "Navnidhi Special School is dedicated to the education, therapy and overall development of children with special needs.",
    icon: MdSchool,
    sections: [
      {
        title: "Our Story",
        text:
       "Navnidhi exceptional School was founded in 2022 and is dedicated to providing meaningful learning opportunities for students with exceptional needs. “Our school is about education, treatment, life skills and the total growth of every child.”",
        title: "Our Approach",
        text:
          "We believe every child has unique abilities. Our aim is to recognise those abilities and provide support, skills and opportunities that encourage confidence, independence and self-reliance.",
      },
      {
        title: "Our Focus",
        items: [
          "Special education and individualised education plans.",
          "Therapy and developmental support.",
          "Communication and social skills development.",
          "Life skills and vocational training.",
        ],
      },
    ],
  },

  "mission-vision": {
    number: "02",
    eyebrow: "OUR PURPOSE",
    title: "Mission & Vision",
    highlight: "Guided by Purpose.",
    intro:
      "Our vision and mission shape the way we support, educate and encourage every child.",
    icon: MdFlag,
    sections: [
      {
        title: "Our Vision",
        text:
          "To create an inclusive society where children with special needs are empowered with education, life skills and confidence to live with dignity and independence.",
      },
      {
        title: "Our Mission",
        items: [
          "Provide quality special education and therapy services.",
          "Support holistic development of every child.",
          "Encourage parental involvement and guidance.",
          "Create awareness and acceptance in society.",
        ],
      },
    ],
  },

  team: {
    number: "03",
    eyebrow: "PEOPLE BEHIND OUR WORK",
    title: "Our Team",
    highlight: "Growing Together.",
    intro:
      "The progress of every child is supported by the dedication of educators, therapists, staff members and families.",
    icon: MdGroups,
    sections: [
      {
        title: "Working Together for Every Child",
        text:
          "At Navnidhi Special School, our approach focuses on each child's individual learning needs, abilities and development.",
      },
      {
        title: "Meet Our Team",
        text:
          "Individual team member names, photographs and professional profiles have not yet been provided. These can be added here once you share the school's verified team details.",
      },
    ],
  },



  facilities: {
    number: "04",
    eyebrow: "OUR SCHOOL ENVIRONMENT",
    title: "Our Facilities",
    highlight: "A Place to Learn and Grow.",
    intro:
      "We aim to provide educational, therapeutic and developmental support in a caring and encouraging environment.",
    icon: MdHomeWork,
    sections: [
      {
        title: "Learning and Development",
        items: [
          "Special education and remedial learning support.",
          "Occupational therapy and physiotherapy.",
          "Speech and language therapy.",
          "Sensory integration and life skills training.",
          "Computer education, music, dance, art and craft.",
          "Sports, yoga and recreational activities.",
        ],
      },
      {
        title: "Explore Our School Facilities",
        text:
          "Room details, facility photographs and equipment information have not yet been provided. We can add the actual facilities here after you share the details or photos.",
      },
    ],
  },

  "parent-support": {
    number: "05",
    eyebrow: "FAMILY PARTNERSHIP",
    title: "Parent Support",
    highlight: "Together for Every Child.",
    intro:
      "Parental involvement and guidance are an important part of supporting a child's learning and development.",
    icon: MdVolunteerActivism,
    sections: [
      {
        title: "Parent Training and Guidance",
        text:
          "We aim to encourage parent training and guidance for home-based education so that learning and development can be supported beyond the classroom.",
      },
      {
        title: "Parent Counselling and Family Support",
        text:
          "Parent counselling and family support are included in our services to encourage families and help them participate in a child's development journey.",
      },
      {
        title: "Let's Connect",
        text:
          "For information about parent guidance and support, please contact Navnidhi Special School.",
      },
    ],
  },
};

const AboutDetails = () => {
  const { slug } = useParams();
  const page = pages[slug];

  if (!page) {
    return (
      <main className="about-details-page">
        <div className="ad-not-found">
          <h1>Page Not Found</h1>
          <p>The About Us page you are looking for does not exist.</p>
          <Link to="/about" className="ad-button">
            Back to About Us <MdArrowOutward />
          </Link>
        </div>
      </main>
    );
  }
  
  const PageIcon = page.icon;

  return (
    <main className="about-details-page">
      <section className="ad-hero">
        <div className="ad-hero-pattern" />

        <div className="ad-container ad-hero-inner">
          <div className="ad-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/about">About Us</Link>
            <span>/</span>
            <span>{page.title}</span>
          </div>

          <div className="ad-hero-content">
            <span className="ad-eyebrow">
              <span />
              {page.eyebrow}
            </span>

            <div className="ad-hero-icon">
              <PageIcon />
            </div>

            <span className="ad-page-number">
              NAVNIDHI SPECIAL SCHOOL / {page.number}
            </span>

            <h1>
              {page.title}
              <em>{page.highlight}</em>
            </h1>

            <p>{page.intro}</p>

            <Link to="/contact" className="ad-button">
              Connect With Us <MdArrowOutward />
            </Link>
          </div>

          <div className="ad-hero-bottom">
            <span>EDUCATION</span>
            <span>CARE</span>
            <span>INDEPENDENCE</span>
          </div>
        </div>
      </section>

      <section className="ad-content-section">
        <div className="ad-container">
          <div className="ad-content-heading">
            <span className="ad-eyebrow">
              <span />
              DISCOVER NAVNIDHI
            </span>
            <h2>
              {page.title}
              <em> at Navnidhi.</em>
            </h2>
          </div>

          <div className="ad-content-grid">
            {page.sections.map((section, index) => (
              <article className="ad-info-card" key={section.title}>
                <div className="ad-info-card-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {index === 0 ? <MdLightbulb /> : <MdFavorite />}
                </div>

                <h3>{section.title}</h3>

                {section.text && <p>{section.text}</p>}

                {section.items && (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>
                        <MdCheckCircle />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          <div className="ad-contact-strip">
            <div className="ad-contact-icon">
              <MdSupportAgent />
            </div>
            <div>
              <h3>Would You Like to Know More?</h3>
              <p>Connect with our team for further information.</p>
            </div>
            <Link to="/contact" className="ad-contact-link">
              Contact Us <MdArrowOutward />
            </Link>
          </div>
        </div>
      </section>

      <section className="ad-bottom-cta">
        <div className="ad-container ad-bottom-inner">
          <div>
            <span className="ad-eyebrow">NAVNIDHI SPECIAL SCHOOL</span>
            <h2>Every Child Deserves a Chance to Shine.</h2>
          </div>
          <Link to="/admission" className="ad-button ad-button-light">
            Explore Admissions <MdArrowOutward />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AboutDetails;