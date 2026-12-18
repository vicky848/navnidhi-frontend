
import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";


import {
 
  MdPhone,
  MdEmail,
  MdKeyboardArrowDown,
  MdMenu,
  MdClose,
  MdSchool,
  MdGroups,
  MdVolunteerActivism,
  MdFlag,
  MdAssignment,
  // eslint-disable-next-line 
  MdDescription,
  MdPhotoLibrary,
  MdEvent,
  MdWork,
  MdLocationOn,
  MdContactMail,
  MdArrowForward,
  MdCheckCircle,
  MdSportsSoccer,
  MdPalette,
  MdMusicNote,
  MdHelpOutline,
} from "react-icons/md";


import "./index.css";

/* SCHOOL CONTACT DETAILS */

const CONTACT = {
  phone: "011-46562443",
  email: "info@navnidhispecialschool.in",
};

/* NAVIGATION DATA */

const LINKS = [
  {
    label: "Home",
    to: "/",
    dropdown: false,
  },

  {
    label: "About Us",
    to: "/about",
    dropdown: true,
    icon: MdGroups,
    description: "Discover Navnidhi Special School",
      
children: [
  {
    label: "About Our School",
    to: "/about/school",
    icon: MdSchool,
    description: "Know our school and approach",
  },
  {
    label: "Mission & Vision",
    to: "/about/mission-vision",
    icon: MdFlag,
    description: "Our goals, values and vision",
  },
  {
    label: "Our Team",
    to: "/about/team",
    icon: MdGroups,
    description: "Meet our dedicated team",
  },
  {
    label: "Our Facilities",
    to: "/about/facilities",
    icon: MdCheckCircle,
    description: "Explore our school facilities",
  },
  {
    label: "Parent Support",
    to: "/about/parent-support",
    icon: MdVolunteerActivism,
    description: "Family guidance and involvement",
  },
],

  },

  {
    label: "Services",
    to: "/services",
    dropdown: true,
    icon: MdSchool,
    description: "Education, therapies and development",
    children: [
     {
  label: "All Services",
  to: "/services",
  icon: MdSchool,
  description: "Explore all our services",
},
      {
        label: "Special Education (IEP)",
        to: "/services/special-education",
        icon: MdAssignment,
        description: "Personalized learning support",
      },
      {
        label: "Speech Therapy",
        to: "/services/speech-therapy",
        icon: MdContactMail,
        description: "Communication and language development",
      },
      {
        label: "Occupational Therapy",
        to: "/services/occupational-therapy",
        icon: MdGroups,
        description: "Everyday skills and independence",
      },
      {
        label: "Physiotherapy",
        to: "/services/physiotherapy",
        icon: MdCheckCircle,
        description: "Movement and physical development",
      },
      {
        label: "Behaviour Therapy",
        to: "/services/behaviour-therapy",
        icon: MdGroups,
        description: "Positive behaviour and social skills",
      },
      {
        label: "Vocational Training",
        to: "/services/vocational-training",
        icon: MdWork,
        description: "Practical skills and independence",
      },
      {
        label: "Life Skill Development",
        to: "/services/life-skill-development",
        icon: MdCheckCircle,
        description: "Daily living and self-care skills",
      },
      {
        label: "Day Care & Hostel Facility",
        to: "/services/day-care-hostel",
        icon: MdSchool,
        description: "Care and supportive environment",
      },
      {
        label: "Parent Counseling",
        to: "/services/parent-counseling",
        icon: MdGroups,
        description: "Guidance and family support",
      },
      {
        label: "Holistic Development",
        to: "/services/holistic-development",
        icon: MdFlag,
        description: "Overall child development",
      },
      {
        label: "Dance & Music",
        to: "/services/dance-music",
        icon: MdMusicNote,
        description: "Creative expression and activities",
      },
      {
        label: "Sports & Physical Activities",
        to: "/services/sports-activities",
        icon: MdSportsSoccer,
        description: "Fitness and teamwork",
      },
      {
        label: "Recreation Activities",
        to: "/services/recreation-activities",
        icon: MdPalette,
        description: "Games and creative activities",
      },
      {
        label: "Yoga And Exercise",
        to: "/services/yoga-exercise",
        icon: MdCheckCircle,
        description: "Movement and physical well-being",
      },
    ],
  },

 
  {
    label: "Student Life",
    to: "/gallery",
    dropdown: true,
    icon: MdGroups,
    description: "Learning, creativity and activities",
    children: [
      {
        label: "Sports & Fitness",
        to: "/gallery/sports",
        icon: MdSportsSoccer,
        description: "Sports, yoga and physical activities",
      },
      {
        label: "Art & Craft",
        to: "/gallery/art-craft",
        icon: MdPalette,
        description: "Creative learning and expression",
      },
      {
        label: "Dance & Music",
        to: "/gallery/dance-music",
        icon: MdMusicNote,
        description: "Music, dance and cultural activities",
      },
      {
        label: "Smart Classes",
        to: "/gallery/smart-classes",
        icon: MdSchool,
        description: "Interactive learning activities",
      },
      {
        label: "School Events",
        to: "/gallery/events",
        icon: MdEvent,
        description: "Celebrations and special moments",
      },
    ],
  },

  {
    label: "Gallery",
    to: "/gallery",
    dropdown: true,
    icon: MdPhotoLibrary,
    description: "Explore our school memories",
    children: [
      {
        label: "Photo Gallery",
        to: "/gallery#photos",
        icon: MdPhotoLibrary,
        description: "Photos from our school",
      },
      {
        label: "School Activities",
        to: "/gallery#activities",
        icon: MdGroups,
        description: "Learning and daily activities",
      },
      {
        label: "Events & Celebrations",
        to: "/gallery#events",
        icon: MdEvent,
        description: "Special school moments",
      },
    ],
  },

  {
    label: "Parents",
    to: "/contact",
    dropdown: true,
    icon: MdGroups,
    description: "Information and support for families",
    children: [
      {
        label: "Parent Support",
        to: "/about#parent-support",
        icon: MdGroups,
        description: "Guidance and family involvement",
      },
      {
        label: "Transport Facility",
        to: "/contact#transport",
        icon: MdLocationOn,
        description: "School transport information",
      },
      {
        label: "Hostel Facility",
        to: "/contact#hostel",
        icon: MdSchool,
        description: "Residential facility information",
      },
      {
        label: "Frequently Asked Questions",
        to: "/contact#faq",
        icon: MdHelpOutline,
        description: "Answers to common questions",
      },
    ],
  },

  {
    label: "Career",
    to: "/career",
    dropdown: true,
    icon: MdWork,
    description: "Become a part of our team",
    children: [
      {
        label: "Current Openings",
        to: "/career#openings",
        icon: MdWork,
        description: "Explore available opportunities",
      },
      {
        label: "Apply for a Job",
        to: "/career#apply",
        icon: MdAssignment,
        description: "Submit your job application",
      },
    ],
  },

  {
    label: "Contact",
    to: "/contact",
    dropdown: true,
    icon: MdContactMail,
    description: "We are here to help you",
    children: [
      {
        label: "Contact Details",
        to: "/contact#details",
        icon: MdPhone,
        description: "Phone and email information",
      },
      {
        label: "Our Location",
        to: "/contact#location",
        icon: MdLocationOn,
        description: "Find our school location",
      },
      {
        label: "Send an Enquiry",
        to: "/contact#enquiry",
        icon: MdEmail,
        description: "Send us your questions",
      },
    ],
  },
];

/* MAIN NAVBAR COMPONENT */

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const { pathname } = useLocation();
  const rootRef = useRef(null);

  /* Close menu after page navigation */

  useEffect(() => {
    setMenuOpen(false);
    setDropdown(null);
  }, [pathname]);

  /* Sticky navbar scroll effect */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* Close dropdown on outside click and Escape */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
        setDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /* Toggle dropdown */

  const toggleDropdown = (label) => {
    setDropdown((current) =>
      current === label ? null : label
    );
  };

  /* Close all menus */

  const closeMenus = () => {
    setMenuOpen(false);
    setDropdown(null);
  };

  return (
    <header
      ref={rootRef}
      className={`np-header ${scrolled ? "is-scrolled" : ""}`}
    >
      {/* TOP INFORMATION BAR */}

      <div className="np-strip">
        <div className="np-wrap np-strip-inner">
          <div className="np-strip-links">
            <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>
              <MdPhone />
              <span>{CONTACT.phone}</span>
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              className="np-hide-sm"
            >
              <MdEmail />
              <span>{CONTACT.email}</span>
            </a>
          </div>

          <div className="np-strip-note">
            <MdSchool />
            <span>Every Child Has the Right to Learn</span>
          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION */}

      <nav className="np-nav" aria-label="Main navigation">
        <div className="np-wrap np-nav-inner">

          {/* BRAND */}

          <Link
            to="/"
            className="np-brand"
            onClick={closeMenus}
          >
            <img
              src="/image/nav-logo.png"
              alt="Navnidhi Special School logo"
              width="57"
              height="57"
              className="np-logo"
            />

            <span className="np-brand-text">
              <strong>Navnidhi</strong>
              <span>Special School & Therapy Centre</span>
            </span>
          </Link>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            className="np-burger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="np-menu"
            onClick={() => {
              setMenuOpen((open) => !open);
              setDropdown(null);
            }}
          >
            {menuOpen ? <MdClose /> : <MdMenu />}
          </button>

          {/* NAVIGATION LINKS */}

          <ul
            id="np-menu"
            className={`np-menu ${menuOpen ? "open" : ""}`}
          >
            {LINKS.map((item) => {
              /* HOME WITHOUT DROPDOWN */

              if (!item.dropdown) {
                return (
                  <li key={item.label} className="np-item">
                    <NavLink
                      to={item.to}
                      end
                      className={({ isActive }) =>
                        `np-link ${isActive ? "active" : ""}`
                      }
                      onClick={closeMenus}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              }

              /* DROPDOWN ITEMS */

              const Icon = item.icon;
              const isOpen = dropdown === item.label;

              const isActive =
                pathname === item.to ||
                pathname.startsWith(`${item.to}/`);

              return (
                <li
                  key={item.label}
                  className={`np-item has-sub ${
                    isOpen ? "sub-open" : ""
                  } ${isActive ? "parent-active" : ""}`}
                >
                  <button
                    type="button"
                    className={`np-link np-sub-btn ${
                      isActive ? "active" : ""
                    }`}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    onClick={() => toggleDropdown(item.label)}
                  >
                    {item.label}

                    <MdKeyboardArrowDown className="np-arrow" />
                  </button>

                  {/* DROPDOWN PANEL */}

                  <div className="np-sub">
                    <div className="np-sub-heading">
                      <span className="np-sub-heading-icon">
                        <Icon />
                      </span>

                      <div>
                        <strong>{item.label}</strong>
                        <p>{item.description}</p>
                      </div>
                    </div>

                    <div className="np-sub-list">
                      {item.children.map((child) => {
                        const ChildIcon = child.icon;

                        return (
                          <Link
                            key={child.label}
                            to={child.to}
                            className="np-sub-link"
                            onClick={closeMenus}
                          >
                            <span className="np-sub-link-icon">
                              <ChildIcon />
                            </span>

                            <span className="np-sub-link-content">
                              <strong>{child.label}</strong>
                              <small>{child.description}</small>
                            </span>

                            <MdArrowForward className="np-sub-link-arrow" />
                          </Link>
                        );
                      })}
                    </div>

                    <Link
                      to={item.to}
                      className="np-sub-footer"
                      onClick={closeMenus}
                    >
                      Explore all {item.label}
                      <MdArrowForward />
                    </Link>
                  </div>
                </li>
              );
            })}

            {/* ADMISSION CTA */}

            <li className="np-item np-cta-item">
              <Link
                to="/admission"
                className="np-cta"
                onClick={closeMenus}
              >
                Apply for Admission
                <MdArrowForward />
              </Link>
            </li>

    
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
