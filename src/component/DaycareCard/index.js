import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { IoLogoWhatsapp } from "react-icons/io";
import {
  MdAccessTime,
  MdChildCare,
  MdEvent,
  MdTimer,
  MdFavorite,
  MdClose,
  MdPhone,
} from "react-icons/md";
import "./index.css";

/* ====== Yahin se content badlo ====== */
const PHONE = "8294647101";
const WHATSAPP_URL = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hello, I would like to know more about the daycare at Navnidhi Special School."
)}`;

const DETAILS = [
  { icon: MdAccessTime, label: "Timing", value: "9:00 AM – 6:00 PM" },
  { icon: MdChildCare, label: "Individual Session", value: "1:30 PM – 6:00 PM" },
  { icon: MdEvent, label: "Working Days", value: "Mon – Sat" },
  { icon: MdTimer, label: "Session Duration", value: "45 min – 1 Hour" },
  { icon: MdFavorite, label: "Care Type", value: "Personalized Attention" },
];
/* ==================================== */

const FOCUSABLE = "a[href], button:not([disabled])";

const DaycareCard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState(true); // tab ka label dikhe ya nahi

  const drawerRef = useRef(null);
  const lastFocused = useRef(null);
  const collapseTimer = useRef(null);
  const touchStartX = useRef(null);

  /* ---------- Tab: kuch der baad apne aap chhota ho jata hai ---------- */
  const scheduleCollapse = useCallback((ms) => {
    clearTimeout(collapseTimer.current);
    collapseTimer.current = setTimeout(() => setExpanded(false), ms);
  }, []);

  const expand = useCallback(() => {
    clearTimeout(collapseTimer.current);
    setExpanded(true);
  }, []);

  useEffect(() => {
    scheduleCollapse(4000); // pehli baar 4 sec label dikhao, phir chhota
    return () => clearTimeout(collapseTimer.current);
  }, [scheduleCollapse]);

  /* ---------- Drawer open / close ---------- */
  const openDrawer = () => {
    lastFocused.current = document.activeElement;
    setIsOpen(true);
  };

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
    scheduleCollapse(1500);
  }, [scheduleCollapse]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const items = drawerRef.current.querySelectorAll(FOCUSABLE);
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
  }, [isOpen, closeDrawer]);

  /* ---------- Swipe left se band ---------- */
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx < -70) closeDrawer();
  };

  return (
    <>
      {/* Chhota side tab */}
      <button
        type="button"
        className={`dc-tab ${expanded ? "is-expanded" : ""} ${isOpen ? "is-hidden" : ""}`}
        onClick={openDrawer}
        onMouseEnter={expand}
        onMouseLeave={() => scheduleCollapse(1500)}
        onFocus={expand}
        onBlur={() => scheduleCollapse(1500)}
        onTouchStart={expand}
        aria-label="Open daycare information"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <MdChildCare aria-hidden="true" />
        <span className="dc-tab-label">Daycare Info</span>
      </button>

      {/* Overlay */}
      <div
        className={`dc-overlay ${isOpen ? "open" : ""}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        ref={drawerRef}
        className={`dc-drawer ${isOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dc-title"
        aria-hidden={!isOpen}
        tabIndex={-1}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <header className="dc-head">
          <button
            type="button"
            className="dc-close"
            onClick={closeDrawer}
            aria-label="Close daycare information"
          >
            <MdClose aria-hidden="true" />
          </button>
          <span className="dc-head-icon">
            <MdChildCare aria-hidden="true" />
          </span>
          <h2 id="dc-title">Daycare Details</h2>
          <p>Safe and nurturing day care with trained professionals.</p>
        </header>

        <div className="dc-body">
          <ul className="dc-list">
            {DETAILS.map(({ icon: Icon, label, value }) => (
              <li key={label}>
                <span className="dc-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <footer className="dc-foot">
          <Link to="/admission" className="dc-btn dc-btn-main" onClick={closeDrawer}>
            Enquire now
          </Link>
          <div className="dc-row">
            <a href={`tel:+91${PHONE}`} className="dc-btn dc-btn-line">
              <MdPhone aria-hidden="true" /> Call
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="dc-btn dc-btn-wa"
            >
              <IoLogoWhatsapp aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </footer>
      </aside>
    </>
  );
};

export default DaycareCard;