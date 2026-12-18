
import { useState } from "react";
import {
  MdLocationOn,
  MdCall,
  MdEmail,
  MdArrowForward,
  MdSend,
  MdCheckCircle,
  MdFavorite,
  // eslint-disable-next-line 
  MdAccessTime,
  MdClose,
  MdVerified,
  MdMap,
} from "react-icons/md";

import "./index.css";

const CONTACT_INFO = [
  {
    icon: MdLocationOn,
    title: "Visit Our School",
    detail: "Paschim Vihar, New Delhi",
    link: "https://www.google.com/maps/search/?api=1&query=Navnidhi+Special+School+Paschim+Vihar+Delhi",
    action: "Get Directions",
  },
  {
    icon: MdCall,
    title: "Call Our Team",
    detail: "011-46562443",
    secondary: ["8294647101", "7703939509"],
    link: "tel:01146562443",
    action: "Call Now",
  },
  {
    icon: MdEmail,
    title: "Email Us",
    detail: "info@navnidhispecialschool.org",
    link: "mailto:info@navnidhispecialschool.org",
    action: "Send Email",
  },
];

const Contact = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "mobile") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);

      setFormData((prev) => ({
        ...prev,
        mobile: digitsOnly,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const name = formData.name.trim();
    const mobile = formData.mobile.trim();

    if (!name || !mobile) {
      setError("Please enter your name and mobile number.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "https://navnidhi-backend-1.onrender.com/contacts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            mobile_number: mobile,
            message: formData.message.trim(),
          }),
        }
      );

      const data = await res.text();

      if (!res.ok) {
        throw new Error(data || "Something went wrong. Please try again.");
      }

      setShowPopup(true);

      setFormData({
        name: "",
        mobile: "",
        message: "",
      });
    } catch (err) {
      console.error("Contact form error:", err);
      setError(
        err.message || "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-shape contact-shape-one" />
        <div className="contact-hero-shape contact-shape-two" />

        <div className="contact-container">
          <div className="contact-hero-content">

            <span className="contact-eyebrow">
              <MdFavorite />
              WE ARE HERE FOR YOU
            </span>

            <h1>
              Let's Start a
              <span> Meaningful Conversation.</span>
            </h1>

            <p>
              Every child's journey is unique. Connect with our team
              to learn more about education, therapies, admissions
              and support at Navnidhi Special School.
            </p>

            <div className="contact-hero-points">
              <span>
                <MdVerified />
                Caring Support
              </span>
              <span>
                <MdVerified />
                Personal Attention
              </span>
              <span>
                <MdVerified />
                Helpful Guidance
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="contact-info-section">
        <div className="contact-container">

          <div className="contact-section-heading">
            <span className="contact-tag">GET IN TOUCH</span>
            <h2>
              We'd Love to <span>Hear From You</span>
            </h2>
            <p>
              Choose the easiest way to connect with our school.
            </p>
          </div>

          <div className="contact-info-grid">
            {CONTACT_INFO.map((item) => {
              const Icon = item.icon;

              return (
                <article className="contact-info-card" key={item.title}>
                  <div className="contact-info-icon">
                    <Icon />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.detail}</p>

                  {item.secondary && (
                    <div className="contact-secondary-numbers">
                      {item.secondary.map((number) => (
                        <a
                          href={`tel:${number}`}
                          key={number}
                        >
                          {number}
                        </a>
                      ))}
                    </div>
                  )}

                  <a
                    href={item.link}
                    target={item.link.startsWith("https") ? "_blank" : undefined}
                    rel={item.link.startsWith("https") ? "noreferrer" : undefined}
                    className="contact-info-link"
                  >
                    {item.action}
                    <MdArrowForward />
                  </a>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* FORM SECTION */}
      <section className="contact-main-section">
        <div className="contact-container">

          <div className="contact-main-grid">

            {/* LEFT CONTENT */}
            <div className="contact-form-intro">

              <span className="contact-tag">
                CONNECT WITH NAVNIDHI
              </span>

              <h2>
                Your Questions
                <span> Matter to Us.</span>
              </h2>

              <p>
                Whether you are looking for admission information,
                special education services or guidance for your child,
                our team is ready to assist you.
              </p>

              <div className="contact-promise-list">

                <div className="contact-promise">
                  <span><MdCheckCircle /></span>
                  <div>
                    <h4>Personalised Guidance</h4>
                    <p>We listen to your concerns and understand your needs.</p>
                  </div>
                </div>

                <div className="contact-promise">
                  <span><MdCheckCircle /></span>
                  <div>
                    <h4>Supportive Environment</h4>
                    <p>Every enquiry is treated with care and respect.</p>
                  </div>
                </div>

                <div className="contact-promise">
                  <span><MdCheckCircle /></span>
                  <div>
                    <h4>Easy Communication</h4>
                    <p>Reach out to us using the enquiry form or contact details.</p>
                  </div>
                </div>

              </div>

              <div className="contact-note">
                <MdFavorite />
                <p>
                  Together, we can explore opportunities for your child's
                  learning and development.
                </p>
              </div>

            </div>

            {/* FORM */}
            <div className="contact-form-card">

              <div className="contact-form-heading">
                <span className="contact-form-icon">
                  <MdSend />
                </span>

                <div>
                  <h3>Send Us an Enquiry</h3>
                  <p>Fill in the details below and our team will get in touch.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit}>

                {error && (
                  <div className="contact-error" role="alert">
                    {error}
                  </div>
                )}

                <div className="contact-field">
                  <label htmlFor="contact-name">
                    Your Full Name <span>*</span>
                  </label>

                  <input
                    id="contact-name"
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

                <div className="contact-field">
                  <label htmlFor="contact-mobile">
                    Mobile Number <span>*</span>
                  </label>

                  <div className="contact-phone-input">
                    <span>+91</span>

                    <input
                      id="contact-mobile"
                      type="tel"
                      name="mobile"
                      placeholder="Enter 10-digit mobile number"
                      value={formData.mobile}
                      onChange={handleChange}
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      required
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">
                    How Can We Help You?
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Write your enquiry or message here..."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={1500}
                  />
                </div>

                <button
                  type="submit"
                  className="contact-submit-btn"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Enquiry"}
                  {!loading && <MdArrowForward />}
                </button>

                <p className="contact-form-privacy">
                  <MdVerified />
                  Your details will be used to respond to your enquiry.
                </p>

              </form>
            </div>

          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="contact-map-section">
        <div className="contact-container">

          <div className="contact-section-heading">
            <span className="contact-tag">FIND OUR LOCATION</span>
            <h2>
              Come <span>Visit Us</span>
            </h2>
            <p>
              We welcome you to connect with our school.
            </p>
          </div>

          <div className="contact-map-card">

            <div className="contact-map-heading">
              <div>
                <span className="contact-map-icon">
                  <MdLocationOn />
                </span>

                <div>
                  <h3>Navnidhi Special School</h3>
                  <p>Paschim Vihar, New Delhi</p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Navnidhi+Special+School+Paschim+Vihar+Delhi"
                target="_blank"
                rel="noreferrer"
              >
                <MdMap />
                Open Map
              </a>
            </div>

            <iframe
              title="Navnidhi Special School location"
              src="https://www.google.com/maps?q=Navnidhi%20Special%20School%2C%20Paschim%20Vihar%2C%20New%20Delhi&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

          </div>

        </div>
      </section>

      {/* SUCCESS POPUP */}
      {showPopup && (
        <div
          className="contact-success-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-success-title"
          onClick={() => setShowPopup(false)}
        >
          <div
            className="contact-success-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="contact-modal-close"
              onClick={() => setShowPopup(false)}
              aria-label="Close popup"
            >
              <MdClose />
            </button>

            <div className="contact-success-icon">
              <MdCheckCircle />
            </div>

            <span className="contact-success-tag">
              ENQUIRY SUBMITTED
            </span>

            <h3 id="contact-success-title">
              Thank You!
            </h3>

            <p>
              Your enquiry has been submitted successfully.
              Our team will contact you soon.
            </p>

            <button
              type="button"
              className="contact-success-btn"
              onClick={() => setShowPopup(false)}
            >
              Continue
              <MdArrowForward />
            </button>
          </div>
        </div>
      )}

    </main>
  );
};

export default Contact;
