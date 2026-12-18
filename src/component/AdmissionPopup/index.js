import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { IoLogoWhatsapp } from "react-icons/io";
import {
  MdClose,
  MdPhone,
  MdHotel,
  MdChildCare,
  MdWbSunny,
  MdSchool,
} from "react-icons/md";
import "./index.css";

/* ====== Yahin se content badlo ====== */
const PHONE = "8294647101";
const WHATSAPP_URL = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hello, I would like to enquire about admission at Navnidhi Special School."
)}`;

const DELAY_MS = 800; // page khulne ke kitni der baad popup aaye
const AUTO_CLOSE_MS = 12000; // itne ms baad apne aap band (12 sec)
const SHOW_ONCE_PER_SESSION = false; // true = ek session mein sirf ek baar
const STORAGE_KEY = "navnidhi-admission-popup-seen";
const BG_IMAGE = `${process.env.PUBLIC_URL || ""}/image/navnidhi4.png`;

const HIGHLIGHTS = [
  { icon: MdSchool, title: "NIOS OBE Study Centre", text: "Study centre for NIOS students" },
  { icon: MdHotel, title: "Hostel facility", text: "Safe and caring stay for students" },
  { icon: MdChildCare, title: "Day care services", text: "Supervised care with therapy support" },
  { icon: MdWbSunny, title: "Summer camp", text: "Enrollments open" }, // <-- saal yahan likho
];
/* ==================================== */

const FOCUSABLE = 'a[href], button:not([disabled])';

const AdmissionPopup = () => {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef(null);
  const lastFocused = useRef(null);
  const closeTimer = useRef(null);

  const close = useCallback(() => {
    if (closeTimer.current) return;
    setClosing(true);
    if (SHOW_ONCE_PER_SESSION) {
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch (e) {
        /* storage blocked - ignore */
      }
    }
    closeTimer.current = setTimeout(() => {
      setOpen(false);
      setClosing(false);
      closeTimer.current = null;
    }, 280);
  }, []);

  // Delay ke baad popup kholo
  useEffect(() => {
    if (SHOW_ONCE_PER_SESSION) {
      try {
        if (sessionStorage.getItem(STORAGE_KEY)) return;
      } catch (e) {
        /* ignore */
      }
    }
    const t = setTimeout(() => {
      lastFocused.current = document.activeElement;
      setOpen(true);
    }, DELAY_MS);
    return () => {
      clearTimeout(t);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  // Khulne par: scroll lock, Esc se band, focus andar rakhna
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll(FOCUSABLE);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      lastFocused.current?.focus?.();
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className={`ap-overlay ${closing ? "is-closing" : ""}`}
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        className="ap-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ap-title"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button
          type="button"
          className="ap-close"
          aria-label="Close popup"
          onClick={close}
        >
          <MdClose aria-hidden="true" />
        </button>

        {/* Left: photo + big message */}
        <div
          className="ap-hero"
          style={{ "--ap-bg": `url("${BG_IMAGE}")` }}
        >
          <img
            src="/image/nav-logo.png"
            alt=""
            width="72"
            height="72"
            className="ap-logo"
          />
          <h2 id="ap-title">Admissions Open</h2>
          <p className="ap-school">Navnidhi Special School</p>
          <p className="ap-tag">
            Empowering Special Children with Love, Care &amp; Education
          </p>
        </div>

        {/* Right: details + actions */}
        <div className="ap-body">
          <ul className="ap-list">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="ap-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </li>
            ))}
          </ul>

          <div className="ap-actions">
            <Link to="/admission" className="ap-btn ap-btn-red" onClick={close}>
              Apply for admission
            </Link>
            <div className="ap-row">
              <a href={`tel:+91${PHONE}`} className="ap-btn ap-btn-line">
                <MdPhone aria-hidden="true" /> Call now
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="ap-btn ap-btn-wa"
              >
                <IoLogoWhatsapp aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>

          <p className="ap-phone">Call us: {PHONE}</p>
        </div>

        {/* Auto-close progress bar: hover karne par ruk jata hai */}
        <div className="ap-progress" aria-hidden="true">
          <span
            style={{ animationDuration: `${AUTO_CLOSE_MS}ms` }}
            onAnimationEnd={close}
          />
        </div>
      </div>
    </div>
  );
};

export default AdmissionPopup;