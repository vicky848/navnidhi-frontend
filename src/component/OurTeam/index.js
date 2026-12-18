
import "./index.css";

const teamMembers = [
  {
    id: 1,
    name: "Team Member Name",
    role: "Founder & Director",
    experience: "Leadership",
    image: "/image/team/team1.jpg",
    description:
      "Dedicated to creating an inclusive learning environment where every child gets an opportunity to grow.",
  },
  {
    id: 2,
    name: "Team Member Name",
    role: "Special Educator",
    experience: "Special Education",
    image: "/image/team/team2.jpg",
    description:
      "Supporting children through personalized education and meaningful learning experiences.",
  },
  {
    id: 3,
    name: "Team Member Name",
    role: "Speech Therapist",
    experience: "Speech & Language",
    image: "/image/team/team3.jpg",
    description:
      "Helping children improve communication, language and confidence through therapy.",
  },
  {
    id: 4,
    name: "Team Member Name",
    role: "Occupational Therapist",
    experience: "Occupational Therapy",
    image: "/image/team/team4.jpg",
    description:
      "Encouraging independence and everyday life skills through supportive activities.",
  },
  {
    id: 5,
    name: "Team Member Name",
    role: "Physiotherapist",
    experience: "Physical Development",
    image: "/image/team/team5.jpg",
    description:
      "Supporting movement, coordination and physical development.",
  },
  {
    id: 6,
    name: "Team Member Name",
    role: "Support Staff",
    experience: "Student Care",
    image: "/image/team/team6.jpg",
    description:
      "Providing daily care, encouragement and a welcoming environment for every student.",
  },
];

const OurTeam = () => {
  return (
    <main className="team-page">

      {/* HERO SECTION */}
      <section className="team-hero">
        <div className="team-container">
          <span className="team-eyebrow">THE PEOPLE BEHIND OUR MISSION</span>
          <h1>Meet Our Dedicated Team</h1>
          <p>
            A passionate team of educators, therapists and caregivers
            working together to empower every ability.
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="team-intro">
        <div className="team-container team-intro-grid">
          <div>
            <span className="team-label">OUR PEOPLE</span>
            <h2>Together, We Make a Difference</h2>
          </div>

          <p>
            At Navnidhi Special School, our team believes that every child
            has unique strengths and potential. Through care, patience,
            expertise and teamwork, we create opportunities for every
            student to learn and grow.
          </p>
        </div>
      </section>

      {/* TEAM MEMBERS */}
      <section className="team-members-section">
        <div className="team-container">

          <div className="team-section-heading">
            <span className="team-label">OUR PROFESSIONALS</span>
            <h2>Meet the People Who Care</h2>
            <p>
              Dedicated professionals committed to children's learning,
              development and well-being.
            </p>
          </div>

          <div className="team-grid">
            {teamMembers.map((member) => (
              <article className="team-card" key={member.id}>
                <div className="team-image">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                  />
                  <span className="team-image-label">
                    NAVNIDHI TEAM
                  </span>
                </div>

                <div className="team-card-content">
                  <span className="team-role">{member.role}</span>
                  <h3>{member.name}</h3>
                  <p>{member.description}</p>
                  <div className="team-experience">
                    <span>{member.experience}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="team-cta">
        <div className="team-container">
          <span>OUR SHARED COMMITMENT</span>
          <h2>Every Child. Every Ability. Every Opportunity.</h2>
          <p>
            Together, we work towards a future where every child feels
            valued, supported and empowered.
          </p>
        </div>
      </section>

    </main>
  );
};

export default OurTeam;

