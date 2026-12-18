
import { Link, useParams } from "react-router-dom";

import {
  MdSchool,
  MdLightbulb,
  MdGroups,
  MdApartment,
  MdVolunteerActivism,
  MdArrowOutward,
  MdCheckCircle,
} from "react-icons/md";

import "./AboutInnerPage.css";

const pages = {
  school: {
    number: "01",
    label: "ABOUT OUR SCHOOL",
    title: "A Place Where Every Ability Is Celebrated.",
    intro:
      "Navnidhi Special School is dedicated to the education, therapy and overall development of children with special needs.",

    icon: MdSchool,
    heading: "Our Story",

    paragraphs: [
      "We believe every child has unique abilities. Our aim is to recognise those abilities and provide the right support, skills and opportunities to help children become confident, independent and self-reliant.",

      "Navnidhi Special School was established in 2022 with a commitment to creating meaningful learning opportunities for children with special needs. We focus on education, developmental support, life skills and individual growth.",
    ],

    points: [
      "Special education and individual learning support",
      "Therapy and developmental support",
      "Life skills and vocational training",
      "Opportunities for confidence and independence",
    ],
  },

  "mission-vision": {
    number: "02",
    label: "OUR PURPOSE",
    title: "Guided by Purpose. Driven by Possibility.",

    intro:
      "Our vision and mission shape the way we support, educate and encourage every child.",

    icon: MdLightbulb,
    heading: "Our Vision",

    paragraphs: [
      "To create an inclusive society where children with special needs are empowered with education, life skills and confidence to live with dignity and independence.",

      "At Navnidhi Special School, our mission is to recognise every child's individual abilities and provide learning opportunities that encourage development, participation and self-reliance.",
    ],

    points: [
      "Provide quality special education and therapy support",
      "Support holistic development of every child",
      "Encourage parental involvement and guidance",
      "Create awareness and acceptance in society",
    ],
  },

  team: {
    number: "03",
    label: "OUR TEAM",
    title: "People Dedicated to Every Child's Growth.",

    intro:
      "Our school team works together to support children's learning, development and progress.",

    icon: MdGroups,
    heading: "Working Together",

    paragraphs: [
      "The progress of our students is supported by the dedication of teachers, special educators, therapists and other school staff members.",

      "We believe that encouragement, individual attention and teamwork help create a supportive learning environment for every child.",
    ],

    points: [
      "Dedicated educators and teachers",
      "Individual attention to learning needs",
      "Therapy and developmental support",
      "Collaboration with parents and families",
    ],
  },

  facilities: {
    number: "04",
    label: "OUR FACILITIES",
    title: "A Supportive Environment for Learning and Growth.",

    intro:
      "We aim to provide educational, therapeutic and developmental support according to each child's needs.",

    icon: MdApartment,
    heading: "Learning and Development",

    paragraphs: [
      "Our school focuses on special education, therapy, life skills, vocational activities and opportunities for children to develop confidence and independence.",

      "We aim to create a supportive learning environment where every child gets opportunities to explore their abilities and develop essential everyday skills.",
    ],

    points: [
      "Special education and individual learning support",
      "Occupational therapy and physiotherapy",
      "Speech and language therapy",
      "Vocational and life skills activities",
    ],
  },

  "parent-support": {
    number: "05",
    label: "PARENT SUPPORT",
    title: "Supporting Families. Empowering Children.",

    intro:
      "Parents and families play an important role in every child's learning and development journey.",

    icon: MdVolunteerActivism,
    heading: "Our Parent Support Approach",

    paragraphs: [
      "At Navnidhi Special School, we encourage parental involvement and guidance as part of a child's educational and developmental journey.",

      "We believe that working together with parents helps create a consistent and supportive environment for children both at school and at home.",
    ],

    points: [
      "Parent training and guidance",
      "Home-based education guidance",
      "Parent counselling",
      "Family support and involvement",
    ],
  },
};

const AboutInnerPage = () => {
  const { slug } = useParams();

  const page = pages[slug];

  if (!page) {
    return (
      <main className="about-inner-page">
        <div className="about-inner-container about-inner-not-found">
          <h1>Page Not Found</h1>

          <p>
            The page you are looking for could not be found.
          </p>

          <Link to="/about">
            Back to About Us
          </Link>
        </div>
      </main>
    );
  }

  const PageIcon = page.icon;

  return (
    <main className="about-inner-page">

      {/* HERO SECTION */}
      <section className="about-inner-hero">
        <div className="about-inner-container">

          <div className="about-inner-number">
            {page.number}
          </div>

          <p className="about-inner-label">
            {page.label}
          </p>

          <h1>
            {page.title}
          </h1>

          <p className="about-inner-intro">
            {page.intro}
          </p>

          <div className="about-inner-breadcrumb">
            <Link to="/">Home</Link>

            <span>/</span>

            <Link to="/about">About Us</Link>

            <span>/</span>

            <strong>{page.label}</strong>
          </div>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="about-inner-content">
        <div className="about-inner-container">

          <div className="about-inner-grid">

            <div className="about-inner-main">

              <h2>
                {page.heading}
              </h2>

              {page.paragraphs.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}

              <div className="about-inner-points">

                {page.points.map((point) => (
                  <div
                    className="about-inner-point"
                    key={point}
                  >
                    <MdCheckCircle />

                    <span>
                      {point}
                    </span>
                  </div>
                ))}

              </div>

            </div>

            {/* SIDE COMMITMENT CARD */}
            <aside className="about-inner-aside">

              <div className="about-inner-icon">
                <PageIcon />
              </div>

              <span>
                OUR COMMITMENT
              </span>

              <h3>
                Every Child Deserves an Opportunity to Shine.
              </h3>

              <p>
                Education, care, encouragement and opportunities
                can help children discover their abilities and
                grow with confidence.
              </p>

              <Link to="/contact">
                Contact Our School Team
                <MdArrowOutward />
              </Link>

            </aside>

          </div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="about-inner-cta">
        <div className="about-inner-container">

          <div>
            <span>
              TAKE THE NEXT STEP
            </span>

            <h2>
              Let's Build a Brighter Future Together.
            </h2>
          </div>

          <div className="about-inner-cta-actions">

            <Link
              to="/admission"
              className="about-inner-btn gold"
            >
              Explore Admissions
              <MdArrowOutward />
            </Link>

            <Link
              to="/about"
              className="about-inner-btn outline"
            >
              About Our School
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
};

export default AboutInnerPage;
