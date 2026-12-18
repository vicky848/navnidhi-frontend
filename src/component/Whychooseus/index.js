
import { useState } from "react";
import "./index.css";

import {
  MdSchool,
  MdFavorite,
  MdPsychology,
  MdSecurity,
  MdFamilyRestroom,
  MdCastForEducation,
  MdArrowOutward,
  MdClose,
} from "react-icons/md";

const reasons = [
  {
    id: 1,
    title: "Experienced Special Educators",
    subtitle: "Learning with care and understanding",
    description:
      "Our special education approach focuses on understanding every child's individual learning needs. Our educators aim to create a supportive and encouraging learning environment.",
    image: "/image/why-educators.jpg",
    icon: <MdSchool />,
    number: "01",
  },
  {
    id: 2,
    title: "Individual Attention",
    subtitle: "Every child is unique",
    description:
      "Every child learns differently. We focus on individual learning goals, personalized guidance and activities that support each child's development.",
    image: "/image/why-individual.jpg",
    icon: <MdFavorite />,
    number: "02",
  },
  {
    id: 3,
    title: "Integrated Therapy Services",
    subtitle: "Supporting overall development",
    description:
      "Our support approach can include developmental activities and therapy services according to the child's individual needs and available facilities.",
    image: "/image/why-therapy.jpg",
    icon: <MdPsychology />,
    number: "03",
  },
  {
    id: 4,
    title: "Safe & Secure Environment",
    subtitle: "A comfortable place to grow",
    description:
      "We aim to provide a welcoming and supportive environment where children can participate in learning activities with care and attention.",
    image: "/image/why-safety.jpg",
    icon: <MdSecurity />,
    number: "04",
  },
  {
    id: 5,
    title: "Parent Counseling & Support",
    subtitle: "Growing together with families",
    description:
      "Parents are important partners in a child's development. Regular communication and guidance help families stay involved in the learning journey.",
    image: "/image/why-parents.jpg",
    icon: <MdFamilyRestroom />,
    number: "05",
  },
  {
    id: 6,
    title: "Modern Learning Infrastructure",
    subtitle: "A space made for learning",
    description:
      "A thoughtfully arranged learning space and suitable educational resources can help children explore, participate and develop new skills.",
    image: "/image/why-infrastructure.jpg",
    icon: <MdCastForEducation />,
    number: "06",
  },
];

const Whychooseus = () => {
  const [activeCard, setActiveCard] = useState(null);

  const handleCardClick = (id) => {
    setActiveCard((current) => (current === id ? null : id));
  };

  return (
    <section className="why-section">
      <div className="why-section-inner">

        <div className="why-section-header">
          <span className="why-eyebrow">
            <span className="why-eyebrow-line"></span>
            WHY NAVNIDHI
            <span className="why-eyebrow-line"></span>
          </span>

          <h2 className="why-main-heading">
            Why Choose <span>Navnidhi</span> Special School?
          </h2>

          <p className="why-main-description">
            Every child deserves the opportunity to learn, grow and shine.
            Discover what makes our learning environment special.
          </p>
        </div>

        <div className="why-cards-grid">
          {reasons.map((item) => {
            const isActive = activeCard === item.id;

            return (
              <article
                className={`why-card ${isActive ? "why-card-active" : ""}`}
                key={item.id}
              >
                <div className="why-card-image">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.visibility = "hidden";
                    }}
                  />

                  <span className="why-card-number">
                    {item.number}
                  </span>

                  <div className="why-card-icon">
                    {item.icon}
                  </div>
                </div>

                <div className="why-card-content">
                  <h3>{item.title}</h3>

                  <p className="why-card-subtitle">
                    {item.subtitle}
                  </p>

                  {isActive && (
                    <p className="why-card-description">
                      {item.description}
                    </p>
                  )}

                  <button
                    type="button"
                    className="why-card-button"
                    onClick={() => handleCardClick(item.id)}
                    aria-expanded={isActive}
                  >
                    {isActive ? "Show Less" : "Explore More"}
                    {isActive ? <MdClose /> : <MdArrowOutward />}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="why-bottom-note">
          <div className="why-bottom-icon">
            <MdFavorite />
          </div>
          <div>
            <h3>Every Child Matters</h3>
            <p>
              Together, we can create opportunities for every child to reach
              their potential.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Whychooseus;
