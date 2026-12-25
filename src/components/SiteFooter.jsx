import { NavLink } from "react-router-dom";

const footerLinks = [
  { label: "Women", to: "/women" },
  { label: "Couple", to: "/couple" },
  { label: "Kids", to: "/kids" },
  { label: "Man", to: "/man" },
  { label: "Shop", to: "/shop" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <NavLink className="site-footer__brand" to="/" aria-label="Phantom Labs home">
          <img src="/assets/phantom-labs-wordmark.png" alt="Phantom Labs" />
        </NavLink>
        <nav className="site-footer__nav" aria-label="Footer navigation">
          {footerLinks.map(({ label, to }) => (
            <NavLink key={to} to={to}>{label}</NavLink>
          ))}
        </nav>
        <p className="site-footer__tagline">Visual Stories, Framed Differently.</p>
        <p className="site-footer__location">Bangalore, India · Worldwide Inquiries</p>
      </div>
      <div className="site-footer__bottom">
        <div className="site-footer__contacts">
          <a href="https://instagram.com/phantomlabs.in">Instagram — @phantomlabs.in</a>
          <a href="mailto:teamphantomlabs@gmail.com">teamphantomlabs@gmail.com</a>
        </div>
        <p>© 2026 Phantom Labs Studio. All rights reserved.</p>
      </div>
    </footer>
  );
}
