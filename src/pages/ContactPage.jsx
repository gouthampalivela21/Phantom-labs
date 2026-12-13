import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const initialBrief = {
  occasion: "",
  media: "",
  location: "",
  date: "",
  reference: "",
  name: "",
  phone: "",
  email: "",
  reachBy: "Email",
  budget: 5000,
};

const INQUIRY_WHATSAPP_NUMBER = "919686552606";
const money = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;

function Stepper({ step }) {
  return (
    <div className="booking-stepper" aria-label={`Step ${step} of 2`}>
      <div className={`booking-step${step === 1 ? " is-current" : " is-complete"}`}>
        <span className="booking-step__number">{step === 1 ? "1" : "✓"}</span>
        <span>Your Brief</span>
      </div>
      <span className={`booking-stepper__line${step === 2 ? " is-complete" : ""}`} />
      <div className={`booking-step${step === 2 ? " is-current" : ""}`}>
        <span className="booking-step__number">2</span>
        <span>Checkout</span>
      </div>
    </div>
  );
}

function ReviewRow({ label, children, emphasis = false }) {
  return (
    <div className={`booking-review__row${emphasis ? " is-emphasis" : ""}`}>
      <dt>{label}</dt>
      <dd>{children || "—"}</dd>
    </div>
  );
}

export default function ContactPage() {
  const [step, setStep] = useState(1);
  const [brief, setBrief] = useState(initialBrief);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const update = (event) => setBrief((current) => ({ ...current, [event.target.name]: event.target.value }));

  const continueToReview = (event) => {
    event.preventDefault();
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sendRequest = (event) => {
    event.preventDefault();
    const message = [
      "Hello Phantom Labs, I’d like to enquire about a portrait session.",
      "",
      `Session: ${brief.occasion}`,
      `Media: ${brief.media}`,
      `Location: ${brief.location}`,
      `Preferred date: ${brief.date}`,
      brief.reference ? `Reference link: ${brief.reference}` : null,
      "",
      `Name: ${brief.name}`,
      `Mobile: ${brief.phone}`,
      `Email: ${brief.email}`,
      `Preferred contact: ${brief.reachBy}`,
      `Budget guide: ${money(brief.budget)}`,
    ].filter(Boolean).join("\n");
    const whatsappUrl = `https://wa.me/${INQUIRY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.location.assign(whatsappUrl);
  };

  return (
    <main className="booking-page">
      <section className="booking-intro" aria-labelledby="booking-title">
        <div className="booking-intro__eyebrow-row">
          <p className="booking-kicker">Creative brief / portraiture</p>
          <div className="booking-category">
            <span>Portraits</span>
            <Link to="/portraits">Switch category</Link>
          </div>
        </div>
        <h1 id="booking-title">The quiet art of being seen.</h1>
        <p className="booking-intro__copy">
          Individual character studies, artist monographs, executive profiles, and personal milestones<br className="booking-desktop-break" />
          crafted with natural light and unhurried space.
        </p>
        <Stepper step={step} />
      </section>

      <section className="booking-card" aria-live="polite">
        {step === 1 ? (
          <form onSubmit={continueToReview}>
            <header className="booking-card__heading">
              <p className="booking-kicker">Your session</p>
              <h2>Tell us what you have in mind.</h2>
              <p>A few details help us prepare a thoughtful proposal for your portraits session.</p>
            </header>

            <div className="booking-fields">
              <label className="booking-field">
                <span>Occasion or session type <b>*</b></span>
                <input name="occasion" value={brief.occasion} onChange={update} placeholder="Portrait session, engagement, birthday…" required />
              </label>

              <fieldset className="booking-field booking-field--choice">
                <legend>What do you need? <b>*</b></legend>
                <div className="booking-options">
                  {["Photos", "Videos", "Photos & Videos"].map((option) => (
                    <label key={option} className={`booking-chip${brief.media === option ? " is-selected" : ""}`}>
                      <input type="radio" name="media" value={option} checked={brief.media === option} onChange={update} required />
                      {option}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="booking-field">
                <span>Location <b>*</b></span>
                <input name="location" value={brief.location} onChange={update} placeholder="City, venue, or ‘open to suggestions’" required />
              </label>

              <label className="booking-field">
                <span>Preferred date <b>*</b></span>
                <input type="date" name="date" value={brief.date} onChange={update} required />
              </label>

              <label className="booking-field">
                <span>Reference video link <small>Optional</small></span>
                <input type="url" name="reference" value={brief.reference} onChange={update} placeholder="Paste a YouTube, Drive, or other reference link" />
              </label>
            </div>

            <div className="booking-subsection">
              <p className="booking-kicker">Your contact details</p>
              <h3>How can we reach you?</h3>
            </div>

            <div className="booking-fields booking-fields--contact">
              <label className="booking-field">
                <span>Name <b>*</b></span>
                <input name="name" autoComplete="name" value={brief.name} onChange={update} placeholder="Your name" required />
              </label>
              <label className="booking-field">
                <span>Mobile number <b>*</b></span>
                <input type="tel" name="phone" autoComplete="tel" value={brief.phone} onChange={update} placeholder="+91 98765 43210" required />
              </label>
              <label className="booking-field">
                <span>Email <b>*</b></span>
                <input type="email" name="email" autoComplete="email" value={brief.email} onChange={update} placeholder="you@example.com" required />
              </label>
              <fieldset className="booking-field booking-field--choice">
                <legend>How should we reach you?</legend>
                <div className="booking-options booking-options--contact">
                  {["WhatsApp", "Phone Call", "Email"].map((option) => (
                    <button key={option} type="button" className={`booking-chip${brief.reachBy === option ? " is-selected" : ""}`} aria-pressed={brief.reachBy === option} onClick={() => setBrief((current) => ({ ...current, reachBy: option }))}>{option}</button>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="booking-budget">
              <div className="booking-budget__title"><label htmlFor="budget">Your budget</label><output htmlFor="budget">{money(brief.budget)}</output></div>
              <input id="budget" type="range" name="budget" min="5000" max="200000" step="5000" value={brief.budget} onChange={update} />
              <div className="booking-budget__limits"><span>₹5,000</span><span>₹2,00,000</span></div>
              <p>This helps us shape a suitable proposal. It is not a confirmed price or payment.</p>
            </div>

            <div className="booking-actions">
              <Link className="booking-button booking-button--outline" to="/">← Return to home</Link>
              <button className="booking-button booking-button--dark" type="submit">Continue to checkout <span aria-hidden="true">→</span></button>
            </div>
          </form>
        ) : (
          <form onSubmit={sendRequest}>
            <header className="booking-card__heading">
              <p className="booking-kicker">Step 02 / Checkout</p>
              <h2>Review your session request.</h2>
              <p>Your selected budget is a planning guide. The studio will confirm the final quote and payment details with you before any payment is due.</p>
            </header>
            <dl className="booking-review">
              <ReviewRow label="Session">{brief.occasion}</ReviewRow>
              <ReviewRow label="Media">{brief.media}</ReviewRow>
              <ReviewRow label="Location">{brief.location}</ReviewRow>
              <ReviewRow label="Preferred date">{brief.date}</ReviewRow>
              <ReviewRow label="Contact">{brief.name} · {brief.email} · {brief.phone}</ReviewRow>
              <ReviewRow label="Reach by">{brief.reachBy}</ReviewRow>
              <ReviewRow label="Budget guide" emphasis>{money(brief.budget)}</ReviewRow>
            </dl>
            <p className="booking-payment-note">No payment is collected on this page. After reviewing your request, Phantom Labs will send your confirmed proposal and checkout details.</p>
            <div className="booking-actions">
              <button className="booking-button booking-button--outline" type="button" onClick={() => { setStep(1); window.scrollTo({ top: 0, behavior: "smooth" }); }}>← Previous step</button>
              <button className="booking-button booking-button--accent" type="submit">Send session request <span aria-hidden="true">→</span></button>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}
