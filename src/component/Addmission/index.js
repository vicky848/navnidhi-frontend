import { useEffect, useRef, useState } from "react";
import { IoLogoWhatsapp } from "react-icons/io";
import { MdCheckCircle, MdPhone, MdErrorOutline } from "react-icons/md";
import "./index.css";

/* ====== Yahin se content badlo ====== */
const API_URL = "https://navnidhi-backend-1.onrender.com/admissions";
const PHONE = "8294647101";
const WHATSAPP_URL = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hello, I have a question about admission at Navnidhi Special School."
)}`;
const BG_IMAGE = `${process.env.PUBLIC_URL || ""}/image/navnidhi4.png`;

const GENDERS = ["Male", "Female", "Other"];

const DISABILITIES = [
  "Autism Spectrum Disorder (A.S.D)",
  "A.D.H.D",
  "Learning Disability",
  "Intellectual Disability",
  "Speech Difficulty",
  "Down Syndrome",
  "Multiple Disabilities",
  "Slow Learner",
  "Cerebral Palsy",
  "Hearing Impairment",
  "Other",
];

// Apne school ke asli process ke hisaab se badal lena
const STEPS = [
  { title: "Submit the form", text: "Share your child’s basic details with us." },
  { title: "We get in touch", text: "Our team contacts you to understand your child’s needs." },
  { title: "Visit the school", text: "Meet the team and plan the next steps together." },
];
/* ==================================== */

const EMPTY = {
  childName: "",
  age: "",
  gender: "",
  disability: "",
  parentName: "",
  mobile: "",
  address: "",
};

const FIELD_ORDER = ["childName", "age", "gender", "disability", "parentName", "mobile"];

const validateField = (name, value) => {
  const v = String(value).trim();
  switch (name) {
    case "childName":
      if (!v) return "Please enter the child’s name";
      if (v.length < 2) return "Name is too short";
      return "";
    case "age": {
      if (!v) return "Please enter the child’s age";
      const n = Number(v);
      if (!Number.isFinite(n) || n < 1 || n > 50) return "Enter an age between 1 and 50";
      return "";
    }
    case "gender":
      return v ? "" : "Please select a gender";
    case "disability":
      return v ? "" : "Please select the type of disability";
    case "parentName":
      return v ? "" : "Please enter the parent or guardian name";
    case "mobile":
      if (!v) return "Please enter a mobile number";
      if (!/^[6-9]\d{9}$/.test(v)) return "Enter a valid 10-digit mobile number";
      return "";
    default:
      return "";
  }
};

const validateAll = (values) => {
  const errs = {};
  FIELD_ORDER.forEach((k) => {
    const msg = validateField(k, values[k]);
    if (msg) errs[k] = msg;
  });
  return errs;
};

const Field = ({ id, label, required, error, hint, children }) => (
  <div className={`ad-field ${error ? "has-error" : ""}`}>
    <label htmlFor={id}>
      {label}
      {required && <span className="ad-req" aria-hidden="true"> *</span>}
    </label>
    {children}
    {error ? (
      <p className="ad-err" id={`${id}-err`} role="alert">
        <MdErrorOutline aria-hidden="true" /> {error}
      </p>
    ) : hint ? (
      <p className="ad-hint">{hint}</p>
    ) : null}
  </div>
);

const Admission = () => {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);
  const [done, setDone] = useState(false);

  const formRef = useRef(null);
  const doneRef = useRef(null);

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  const setValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Jis field mein error dikh raha hai, usko likhte hi live check karo
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "mobile") {
      setValue(name, value.replace(/\D/g, "").slice(0, 10));
    } else {
      setValue(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (FIELD_ORDER.includes(name)) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const errs = validateAll(values);
    setErrors(errs);
    setSubmitError("");

    const firstBad = FIELD_ORDER.find((k) => errs[k]);
    if (firstBad) {
      formRef.current?.querySelector(`[name="${firstBad}"]`)?.focus();
      return;
    }

    setLoading(true);
    setSlow(false);
    const slowTimer = setTimeout(() => setSlow(true), 6000);
    const controller = new AbortController();
    const abortTimer = setTimeout(() => controller.abort(), 60000);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          child_name: values.childName.trim(),
          age: values.age,
          gender: values.gender,
          disability_type: values.disability,
          parent_name: values.parentName.trim(),
          mobile_number: values.mobile,
          address: values.address.trim(),
        }),
      });

      const data = await res.text();

      if (res.ok) {
        setDone(true);
        setValues(EMPTY);
        setErrors({});
      } else {
        const msg = data && data.length < 150 ? data : "";
        setSubmitError(msg || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setSubmitError(
        err.name === "AbortError"
          ? "The server is taking too long to respond. Please try again, or call us."
          : "Could not reach the server. Check your internet and try again."
      );
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(abortTimer);
      setLoading(false);
      setSlow(false);
    }
  };

  const describe = (name) => (errors[name] ? `${name}-err` : undefined);

  return (
    <main className="ad-page" style={{ "--ad-bg": `url("${BG_IMAGE}")` }}>
      <div className="ad-wrap">
        {/* ---------- Left: message ---------- */}
        <section className="ad-intro">
          <h1>Admission Enquiry</h1>
          <p className="ad-lead">
            Tell us about your child and our team will guide you on admission,
            therapies and support at Navnidhi Special School.
          </p>

          <ol className="ad-steps">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className="ad-step-no">{i + 1}</span>
                <span>
                  <strong>{s.title}</strong>
                  <small>{s.text}</small>
                </span>
              </li>
            ))}
          </ol>

          <div className="ad-contact">
            <p>Prefer to talk first?</p>
            <div className="ad-contact-btns">
              <a href={`tel:+91${PHONE}`} className="ad-link-btn">
                <MdPhone aria-hidden="true" /> {PHONE}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="ad-link-btn ad-wa"
              >
                <IoLogoWhatsapp aria-hidden="true" /> WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* ---------- Right: form / success ---------- */}
        <section className="ad-card">
          {done ? (
            <div className="ad-done" ref={doneRef} tabIndex={-1}>
              <MdCheckCircle className="ad-done-icon" aria-hidden="true" />
              <h2>Enquiry submitted successfully</h2>
              <p>
                Thank you. We have received your details and our team will
                contact you soon.
              </p>
              <div className="ad-done-actions">
                <button
                  type="button"
                  className="ad-submit"
                  onClick={() => setDone(false)}
                >
                  Submit another enquiry
                </button>
                <a href={`tel:+91${PHONE}`} className="ad-link-btn ad-dark">
                  <MdPhone aria-hidden="true" /> Call {PHONE}
                </a>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <header className="ad-card-head">
                <h2>Tell us about your child</h2>
                <p>Fields marked * are required.</p>
              </header>

              {submitError && (
                <div className="ad-alert" role="alert">
                  <MdErrorOutline aria-hidden="true" /> {submitError}
                </div>
              )}

              <div className="ad-grid">
                <Field
                  id="childName"
                  label="Child name"
                  required
                  error={errors.childName}
                >
                  <input
                    id="childName"
                    name="childName"
                    type="text"
                    autoComplete="off"
                    value={values.childName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={!!errors.childName}
                    aria-describedby={describe("childName")}
                  />
                </Field>

                <Field id="age" label="Age" required error={errors.age}>
                  <input
                    id="age"
                    name="age"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    max="50"
                    value={values.age}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={!!errors.age}
                    aria-describedby={describe("age")}
                  />
                </Field>

                <div className="ad-full">
                  <fieldset
                    className={`ad-field ad-fieldset ${errors.gender ? "has-error" : ""}`}
                  >
                    <legend>
                      Gender<span className="ad-req" aria-hidden="true"> *</span>
                    </legend>
                    <div className="ad-pills">
                      {GENDERS.map((g, i) => (
                        <label className="ad-pill" key={g}>
                          <input
                            type="radio"
                            name="gender"
                            value={g}
                            checked={values.gender === g}
                            onChange={handleChange}
                            aria-describedby={i === 0 ? describe("gender") : undefined}
                          />
                          <span>{g}</span>
                        </label>
                      ))}
                    </div>
                    {errors.gender && (
                      <p className="ad-err" id="gender-err" role="alert">
                        <MdErrorOutline aria-hidden="true" /> {errors.gender}
                      </p>
                    )}
                  </fieldset>
                </div>

                <div className="ad-full">
                  <Field
                    id="disability"
                    label="Type of disability"
                    required
                    error={errors.disability}
                  >
                    <select
                      id="disability"
                      name="disability"
                      value={values.disability}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!errors.disability}
                      aria-describedby={describe("disability")}
                    >
                      <option value="">Select</option>
                      {DISABILITIES.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field
                  id="parentName"
                  label="Parent / Guardian name"
                  required
                  error={errors.parentName}
                >
                  <input
                    id="parentName"
                    name="parentName"
                    type="text"
                    autoComplete="name"
                    value={values.parentName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={!!errors.parentName}
                    aria-describedby={describe("parentName")}
                  />
                </Field>

                <Field
                  id="mobile"
                  label="Mobile number"
                  required
                  error={errors.mobile}
                >
                  <div className="ad-phone">
                    <span aria-hidden="true">+91</span>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      value={values.mobile}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!errors.mobile}
                      aria-describedby={describe("mobile")}
                    />
                  </div>
                </Field>

                <div className="ad-full">
                  <Field id="address" label="Address" hint="Optional">
                    <textarea
                      id="address"
                      name="address"
                      rows="3"
                      autoComplete="street-address"
                      value={values.address}
                      onChange={handleChange}
                    />
                  </Field>
                </div>
              </div>

              <button type="submit" className="ad-submit" disabled={loading}>
                {loading ? (
                  <>
                    <span className="ad-spinner" aria-hidden="true" /> Submitting…
                  </>
                ) : (
                  "Submit enquiry"
                )}
              </button>

              <p className="ad-status" aria-live="polite">
                {slow
                  ? "Our server is waking up, this can take up to a minute. Please keep this page open."
                  : ""}
              </p>
            </form>
          )}
        </section>
      </div>
    </main>
  );
};

export default Admission;