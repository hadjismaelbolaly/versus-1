

import React, { useState } from "react";
import { Menu, X, Sun, CalendarDays } from "lucide-react";
import "./Navbar.css";

const NAV_LINKS = [
  { id: "accueil", label: "Accueil" },
  { id: "apropos", label: "À propos" },
  { id: "services", label: "Services" },
  { id: "produits", label: "Produits" },
  { id: "temoignages", label: "Témoignages" },
  { id: "blog", label: "Blog" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

/**
 * Navbar
 * props:
 *  - currentPage: string   -> id of the currently active page (for highlighting)
 *  - onNavigate: (id) => void -> called when a link / logo / CTA is clicked
 */
export default function Navbar({ currentPage, onNavigate }) {
  const [open, setOpen] = useState(false);

  function go(id) {
    onNavigate(id);
    setOpen(false);
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="navbar-brand" onClick={() => go("accueil")}>
          <Sun size={20} strokeWidth={1.4} />
          <span>Hadj Ismaël Bohlaly</span>
        </button>

        <nav className="navbar-links">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              className={`navbar-link ${currentPage === link.id ? "active" : ""}`}
              onClick={() => go(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="navbar-cta">
          <button className="navbar-btn" onClick={() => go("rendezvous")}>
            <CalendarDays size={16} />
            Rendez-vous
          </button>
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="navbar-mobile">
          {NAV_LINKS.map((link) => (
            <button key={link.id} className="navbar-mobile-link" onClick={() => go(link.id)}>
              {link.label}
            </button>
          ))}
          <button className="navbar-mobile-link accent" onClick={() => go("rendezvous")}>
            Prendre rendez-vous
          </button>
        </div>
      )}
    </header>
  );
}