import { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { label: "WOMEN", to: "/women" },
  { label: "COUPLE", to: "/couple" },
  { label: "KIDS", to: "/kids" },
  { label: "MAN", to: "/man" },
  { label: "SHOP", to: "/shop" },
  { label: "CONTACT", to: "/contact" },
];

function Navigation({ mobile = false, onNavigate }) {
  return (
    <nav className={mobile ? "site-nav site-nav--mobile" : "site-nav site-nav--desktop"} aria-label="Main navigation">
      {links.map(({ label, to, end }) => (
        <NavLink key={label} to={to} end={end} onClick={onNavigate}>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <NavLink className="wordmark" to="/" aria-label="Phantom Labs home" onClick={closeMenu}>
        <img src="/assets/phantom-labs-wordmark.png" alt="Phantom Labs" />
      </NavLink>

      <Navigation />

      <div className="site-header__actions">
        <NavLink className="header-cta" to="/collections">
          <span>Collection</span>
          <span className="header-cta__arrow" aria-hidden="true">←</span>
        </NavLink>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-nav-panel${menuOpen ? " is-open" : ""}`} id="mobile-navigation" aria-hidden={!menuOpen}>
        <Navigation mobile onNavigate={closeMenu} />
        <NavLink className="header-cta header-cta--mobile" to="/collections" onClick={closeMenu}>
          <span>Collection</span>
          <span className="header-cta__arrow" aria-hidden="true">←</span>
        </NavLink>
      </div>
    </header>
  );
}
