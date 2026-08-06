

import React from "react";
import { Sun, MessageCircle } from "lucide-react";
import { WHATSAPP_LINK, YOUTUBE_LINK, EMAIL, PHONE_DISPLAY } from "../pages/Accueil";
import "./Footer.css";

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

/* Icônes de réseaux sociaux en SVG inline —
   volontairement pas via lucide-react, dont certaines icônes de marques
   ont été retirées selon les versions. Ça évite ce problème pour de bon. */

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" {...props}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94z" />
    </svg>
  );
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" {...props}>
      <path d="M21.6 7.2s-.21-1.5-.87-2.16c-.83-.87-1.76-.87-2.19-.92C15.44 4 12 4 12 4h-.01s-3.44 0-6.54.12c-.43.05-1.36.05-2.19.92C2.6 5.7 2.4 7.2 2.4 7.2S2.18 8.96 2.18 10.72v1.46c0 1.76.22 3.52.22 3.52s.21 1.5.86 2.16c.83.87 1.93.85 2.42.94 1.75.17 7.32.22 7.32.22s3.45 0 6.55-.12c.43-.05 1.36-.05 2.19-.92.65-.66.87-2.16.87-2.16s.22-1.76.22-3.52v-1.46c0-1.76-.22-3.52-.22-3.52zM9.98 14.5V8.7l5.4 2.9-5.4 2.9z" />
    </svg>
  );
}

function WhatsappIcon(props) {
  return <MessageCircle {...props} />;
}

/**
 * Footer
 * props:
 *  - onNavigate: (id) => void  -> navigation vers une page interne
 */
export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Sun size={20} strokeWidth={1.4} />
          <span>Hadj Ismaël Bohlaly</span>
          <p>Consultant spirituel · Chercheur en sciences spirituelles et mystiques</p>
          <div className="footer-contact">
            <span>{PHONE_DISPLAY}</span>
            <span>{EMAIL}</span>
          </div>
        </div>

        <div className="footer-links">
          <h4>Navigation</h4>
          {NAV_LINKS.map((n) => (
            <button key={n.id} onClick={() => onNavigate && onNavigate(n.id)}>
              {n.label}
            </button>
          ))}
        </div>

        <div className="footer-social">
          <h4>Suivez-nous</h4>
          <div className="social-row">
            <a href="#" aria-label="Facebook"><FacebookIcon /></a>
            <a href="#" aria-label="Instagram"><InstagramIcon /></a>
            <a href={YOUTUBE_LINK} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <YoutubeIcon />
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsappIcon size={17} />
            </a>
          </div>
        </div>
      </div>

     <div className="footer-bottom">
  ©        {new Date().getFullYear()} Hadj Ismaël Bohlaly — Tous droits réservés.
        {" "}
       <span
          onClick={() => onNavigate && onNavigate("admin")}
          style={{ cursor: "pointer", opacity: 1, fontSize: "16px", color: "#f5d78e" }}>
    •
        </span>
      </div>
    </footer>
  );
}