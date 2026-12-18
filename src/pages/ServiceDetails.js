import { Link, useParams } from "react-router-dom";
import servicesData from "../data/servicesData";
import "./ServiceDetails.css";

const ServiceDetails = () => {
  const { slug } = useParams();

  const service = servicesData.find((item) => item.slug === slug);

  if (!service) {
    return (
      <div className="container py-5 text-center">
        <h2>Service Not Found</h2>

        <Link to="/services" className="premium-detail-btn">
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <main className="premium-detail-page">
      {/* Hero Section */}
      <section
        className="detail-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(16,39,57,.91), rgba(16,39,57,.35)), url(${service.image})`,
        }}
      >
        <div className="container">
          <Link to="/services" className="detail-back-link">
            ← All Services
          </Link>
          <br />
          <span className="detail-eyebrow">NAVNIDHI SPECIAL SCHOOL</span>

          <h1>{service.title}</h1>

          <p>{service.subtitle}</p>

          <Link to="/contact" className="premium-detail-btn">
            Enquire Now ↗
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="container detail-about">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="section-label">ABOUT THE SERVICE</span>

            <h2>{service.title}</h2>

            <p>{service.detail}</p>

            <p>
              Every kid should be supported, understood, and given the chance to
              grow at their own speed, in our opinion at Navnidhi Special
              School. The end
            </p>

            <Link to="/contact" className="premium-detail-btn">
              Talk to Our Team ↗
            </Link>
          </div>

          <div className="col-lg-6">
            <div className="detail-image">
              <img src={service.image} alt={service.title} loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="detail-benefits">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">OUR APPROACH</span>

            <h2>How We Support Every Child</h2>

            <p>
              A supportive approach focused on individual strengths,
              participation and development.
            </p>
          </div>

          <div className="row g-4">
            {(service.benefits || []).map((benefit, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div className="detail-benefit-card">
                  {/* index use a part of codeing  */}
                  <span>{String(index + 1).padStart(2, "0")}</span>

                  <h4>{benefit}</h4>

                  <p>
                    Activities and support are adapted to individual needs and
                    abilities.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="detail-cta">
        <div className="container text-center">
          <span className="section-label">WE ARE HERE TO HELP</span>
          {/*we are here to help   */}

          <h2>
            Let's Make Every
            <br />
            Step Count.
          </h2>

          <p>Get in touch with our team to learn more about this service.</p>

          <Link to="/contact" className="premium-detail-btn">
            Contact Navnidhi Special School ↗
          </Link>

          <div>
            <Link to="/services" className="all-services-link">
              ← Explore All Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ServiceDetails;
