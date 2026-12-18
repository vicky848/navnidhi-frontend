
import { useRef, useState } from "react";
import {
  MdWork,
  MdSchool,
  MdRecordVoiceOver,
  MdVolunteerActivism,
  MdArrowForward,
  MdCheckCircle,
  MdGroups,
  MdFavorite,
  MdUploadFile,
  MdClose,
  MdVerified,
  MdSend,
  MdDescription,
} from "react-icons/md";

import "./index.css";

const JOBS = [
  {
    title: "Special Educator",
    category: "Education",
    icon: MdSchool,
    description:
      "Support children with special educational needs through individual learning activities and structured educational programs.",
    skills: [
      "Special education knowledge",
      "Patience and communication",
      "Child development",
    ],
    type: "Full Time",
    experience: "Fresher can also apply",
  },
  {
    title: "Speech / Occupational Therapist",
    category: "Therapy",
    icon: MdRecordVoiceOver,
    description:
      "Support children's communication, motor development and everyday functional abilities through appropriate therapy activities.",
    skills: [
      "Relevant therapy qualification",
      "Communication skills",
      "Individual attention",
    ],
    type: "Full Time",
    experience: "Relevant qualification preferred",
  },
  {
    title: "Internship",
    category: "Internship",
    icon: MdSchool,
    description:
      "Gain practical exposure by working with educators and professionals in a supportive special education environment.",
    skills: [
      "Interest in child development",
      "Willingness to learn",
      "Communication and teamwork",
    ],
    type: "Internship",
    experience: "Students and freshers can apply",
  },
  {
    title: "Volunteer",
    category: "Volunteering",
    icon: MdVolunteerActivism,
    description:
      "Contribute your time and skills to support children's activities, school events and inclusive learning experiences.",
    skills: [
      "Caring and positive attitude",
      "Patience and responsibility",
      "Interest in social work",
    ],
    type: "Volunteer",
    experience: "No prior experience required",
  },
  {
    title: "Helper / Assistant",
    category: "Support",
    icon: MdVolunteerActivism,
    description:
      "Assist children and the school team with daily activities in a caring, supportive and safe environment.",
    skills: [
      "Caring attitude",
      "Teamwork",
      "Responsible approach",
    ],
    type: "Full Time",
    experience: "Fresher can also apply",
  },
];

const CareerPage = () => {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    position: "",
    duration: "",
    resume: null,
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const isDurationRequired = ["Internship", "Volunteer"].includes(
    formData.position
  );

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "resume") {
      const file = files?.[0];

      if (!file) return;

      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];

      if (!allowedTypes.includes(file.type)) {
        setMessage("Please upload a PDF, DOC or DOCX resume.");
        setMessageType("error");
        e.target.value = "";
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setMessage("Resume file size must be less than 5 MB.");
        setMessageType("error");
        e.target.value = "";
        return;
      }

      setFormData((prev) => ({
        ...prev,
        resume: file,
      }));

      setMessage("");
      setMessageType("");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "position" &&
      !["Internship", "Volunteer"].includes(value)
        ? { duration: "" }
        : {}),
    }));

    setMessage("");
    setMessageType("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const mobile = formData.mobile.trim();

    if (!name || !email || !mobile) {
      setMessage("Please complete all required fields.");
      setMessageType("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setMessage("Please enter a valid 10-digit mobile number.");
      setMessageType("error");
      return;
    }

    if (isDurationRequired && !formData.duration) {
      setMessage("Please select your preferred duration.");
      setMessageType("error");
      return;
    }

    setLoading(true);

    // Frontend demonstration only.
    // Backend or email integration is required to receive applications.

    setTimeout(() => {
      setMessage(
        "Your form has been completed successfully. Please note that online application submission is not connected yet."
      );
      setMessageType("success");

      setFormData({
        name: "",
        email: "",
        mobile: "",
        position: "",
        duration: "",
        resume: null,
      });

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setLoading(false);
    }, 500);
  };

  const selectPosition = (position) => {
    setFormData((prev) => ({
      ...prev,
      position,
      duration: "",
    }));

    setMessage("");
    setMessageType("");

    document.getElementById("career-application")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="career-page">

      {/* HERO */}
      <section className="career-hero">
        <div className="career-hero-circle career-circle-one" />
        <div className="career-hero-circle career-circle-two" />

        <div className="career-container">
          <div className="career-hero-content">

            <span className="career-eyebrow">
              <MdFavorite />
              BUILD A CAREER WITH PURPOSE
            </span>

            <h1>
              Make a Difference.
              <span> Inspire Every Day.</span>
            </h1>

            <p>
              Join the Navnidhi Special School team and become
              part of a supportive environment dedicated to
              children's learning, development and independence.
            </p>

            <div className="career-hero-points">
              <span><MdCheckCircle /> Meaningful Work</span>
              <span><MdCheckCircle /> Supportive Team</span>
              <span><MdCheckCircle /> Growth Opportunities</span>
            </div>

            <a href="#career-openings" className="career-hero-btn">
              Explore Opportunities
              <MdArrowForward />
            </a>

          </div>

          <div className="career-hero-visual">
            <div className="career-visual-card">
              <div className="career-visual-icon">
                <MdGroups />
              </div>

              <span>WORK WITH PURPOSE</span>

              <h3>
                Every Role Can
                <span> Make an Impact.</span>
              </h3>

              <p>
                Be part of a team that supports learning,
                care and inclusion.
              </p>

              <div className="career-visual-line" />

              <div className="career-visual-footer">
                <MdFavorite />
                <span>Care • Respect • Development</span>
              </div>
            </div>

            <div className="career-floating-badge">
              <MdVerified />
              <span>Join Our Team</span>
            </div>
          </div>

        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="career-intro">
        <div className="career-container">

          <div className="career-section-heading">
            <span className="career-tag">WHY JOIN US</span>

            <h2>
              Work That Has a
              <span> Meaningful Purpose</span>
            </h2>

            <p>
              Be part of an environment where compassion,
              patience and dedication contribute to every
              child's learning journey.
            </p>
          </div>

          <div className="career-benefits-grid">

            <article className="career-benefit-card">
              <span><MdFavorite /></span>
              <h3>Purposeful Work</h3>
              <p>
                Contribute to opportunities that encourage
                children's growth and independence.
              </p>
            </article>

            <article className="career-benefit-card">
              <span><MdGroups /></span>
              <h3>Team Collaboration</h3>
              <p>
                Work together with people who value care,
                responsibility and teamwork.
              </p>
            </article>

            <article className="career-benefit-card">
              <span><MdSchool /></span>
              <h3>Learning & Development</h3>
              <p>
                Continue developing your knowledge and
                professional skills.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* JOB OPENINGS */}
      <section className="career-openings" id="career-openings">
        <div className="career-container">

          <div className="career-section-heading">
            <span className="career-tag">CAREER OPPORTUNITIES</span>

            <h2>
              Explore Our
              <span> Job Opportunities</span>
            </h2>

            <p>
              Explore the roles listed below and find an
              opportunity that matches your interests and qualifications.
            </p>
          </div>

          <div className="career-jobs-grid">

            {JOBS.map((job) => {
              const Icon = job.icon;

              return (
                <article className="career-job-card" key={job.title}>

                  <div className="career-job-top">
                    <span className="career-job-icon">
                      <Icon />
                    </span>

                    <span className="career-job-category">
                      {job.category}
                    </span>
                  </div>

                  <h3>{job.title}</h3>

                  <p className="career-job-description">
                    {job.description}
                  </p>

                  <div className="career-job-details">
                    <span>
                      <MdWork />
                      {job.type}
                    </span>

                    <span>
                      <MdVerified />
                      {job.experience}
                    </span>
                  </div>

                  <div className="career-job-skills">
                    <h4>Preferred Skills</h4>

                    {job.skills.map((skill) => (
                      <span key={skill}>
                        <MdCheckCircle />
                        {skill}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="career-apply-link"
                    onClick={() => selectPosition(job.title)}
                  >
                    Apply for This Role
                    <MdArrowForward />
                  </button>

                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section
        className="career-application-section"
        id="career-application"
      >
        <div className="career-container">

          <div className="career-application-grid">

            <div className="career-application-intro">

              <span className="career-tag">TAKE THE NEXT STEP</span>

              <h2>
                Your Journey
                <span> Starts Here.</span>
              </h2>

              <p>
                Interested in joining our team? Share your
                details and professional interests using
                the application form.
              </p>

              <div className="career-application-points">

                <div>
                  <MdCheckCircle />
                  <span>Share your professional details</span>
                </div>

                <div>
                  <MdCheckCircle />
                  <span>Select your preferred position</span>
                </div>

                <div>
                  <MdCheckCircle />
                  <span>Attach your resume</span>
                </div>

              </div>

              <div className="career-application-note">
                <MdFavorite />
                <p>
                  We appreciate your interest in being part
                  of our educational and support team.
                </p>
              </div>

            </div>

            <div className="career-form-card">

              <div className="career-form-heading">
                <span><MdSend /></span>

                <div>
                  <h3>Career Application</h3>
                  <p>Fill in your details below.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit}>

                {message && (
                  <div
                    className={`career-message career-message-${messageType}`}
                    role="alert"
                  >
                    {message}
                  </div>
                )}

                {/* NAME AND EMAIL */}
                <div className="career-form-row">

                  <div className="career-field">
                    <label htmlFor="career-name">
                      Full Name <span>*</span>
                    </label>

                    <input
                      id="career-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      maxLength={100}
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="career-field">
                    <label htmlFor="career-email">
                      Email Address <span>*</span>
                    </label>

                    <input
                      id="career-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>

                </div>

                {/* MOBILE AND POSITION */}
                <div className="career-form-row">

                  <div className="career-field">
                    <label htmlFor="career-mobile">
                      Mobile Number <span>*</span>
                    </label>

                    <input
                      id="career-mobile"
                      type="tel"
                      name="mobile"
                      placeholder="10-digit mobile number"
                      value={formData.mobile}
                      onChange={(e) => {
                        const value = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10);

                        setFormData((prev) => ({
                          ...prev,
                          mobile: value,
                        }));

                        setMessage("");
                        setMessageType("");
                      }}
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      required
                    />
                  </div>

                  <div className="career-field">
                    <label htmlFor="career-position">
                      Preferred Position
                    </label>

                    <select
                      id="career-position"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                    >
                      <option value="">Select a position</option>

                      {JOBS.map((job) => (
                        <option key={job.title} value={job.title}>
                          {job.title}
                        </option>
                      ))}
                    </select>

                    <span className="career-select-note">
                      You can also enquire about other opportunities.
                    </span>
                  </div>

                </div>

                {/* DURATION - ONLY INTERNSHIP AND VOLUNTEER */}
                {isDurationRequired && (
                  <div className="career-field">
                    <label htmlFor="career-duration">
                      Preferred Duration <span>*</span>
                    </label>

                    <select
                      id="career-duration"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select duration</option>
                      <option value="1 Month">1 Month</option>
                      <option value="3 Months">3 Months</option>
                      <option value="6 Months">6 Months</option>
                    </select>
                  </div>
                )}

                {/* RESUME UPLOAD */}
                <div className="career-field">
                  <label htmlFor="career-resume">
                    Upload Your Resume
                  </label>

                  <label
                    className="career-upload-area"
                    htmlFor="career-resume"
                  >
                    <span className="career-upload-icon">
                      <MdUploadFile />
                    </span>

                    <strong>
                      {formData.resume
                        ? formData.resume.name
                        : "Choose your resume"}
                    </strong>

                    <span>
                      PDF, DOC or DOCX • Maximum 5 MB
                    </span>

                    <input
                      ref={fileInputRef}
                      id="career-resume"
                      type="file"
                      name="resume"
                      accept=".pdf,.doc,.docx"
                      onChange={handleChange}
                    />
                  </label>

                  {formData.resume && (
                    <div className="career-file-selected">
                      <MdDescription />

                      <span>{formData.resume.name}</span>

                      <button
                        type="button"
                        aria-label="Remove resume"
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            resume: null,
                          }));

                          if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                          }
                        }}
                      >
                        <MdClose />
                      </button>
                    </div>
                  )}
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="career-submit-btn"
                  disabled={loading}
                >
                  {loading ? "Please Wait..." : "Submit Application"}
                  {!loading && <MdArrowForward />}
                </button>

                <p className="career-form-footnote">
                  <MdVerified />
                  Please ensure your details are accurate.
                </p>

              </form>
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="career-bottom-cta">
        <div className="career-container">

          <div className="career-bottom-inner">

            <div>
              <span>HAVE QUESTIONS?</span>

              <h2>Let's Talk About Your Future.</h2>

              <p>
                Contact our school team for information
                about career opportunities.
              </p>
            </div>

            <a href="/contact">
              Contact Us
              <MdArrowForward />
            </a>

          </div>
        </div>
      </section>

    </main>
  );
};

export default CareerPage;
