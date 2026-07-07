

import React from "react";
import {
  CalendarDays, MessageCircle, Phone, ChevronRight, Sun,
  Compass, Sparkles, Heart, Shield, Feather, TrendingUp, Star, Quote,
} from "lucide-react";
import "./Accueil.css";
import herophoto from "../assets/boh.jpeg";


/* Coordonnées officielles */
export const WHATSAPP_LINK = "https://wa.me/message/M3V72WB7GUSTD1";
export const PHONE_NUMBER = "+22603809292";
export const PHONE_DISPLAY = "+226 03 80 92 92";
export const EMAIL = "hadjismaelbolaly@gmail.com";
export const YOUTUBE_LINK =
  "https://youtube.com/@hadjismaelbolalyofficiel?si=nrCuXn7kza5Jyn_v";

function waLink(text) {
  // Le lien wa.me/message/... est un lien de contact direct fourni par le client :
  // on l'utilise tel quel (il ouvre déjà une conversation WhatsApp pré-configurée).
  return WHATSAPP_LINK;
}

const HIGHLIGHT_SERVICES = [
  { icon: Compass, title: "Consultation spirituelle", desc: "Un temps d'écoute et d'analyse pour comprendre une situation de vie." },
  { icon: Sparkles, title: "Voyance", desc: "Une lecture des énergies pour éclairer votre présent et votre avenir proche." },
  { icon: Heart, title: "Retour affectif", desc: "Un accompagnement pour apaiser une relation fragilisée." },
  { icon: Shield, title: "Protection spirituelle", desc: "Des pratiques traditionnelles pour renforcer votre équilibre." },
  { icon: Feather, title: "Désenvoûtement", desc: "Un accompagnement pour lever les blocages énergétiques." },
  { icon: TrendingUp, title: "Déblocage de la chance", desc: "Identifier et lever les freins à vos opportunités." },
];

const TESTIMONIALS = [
  { name: "A. Traoré", note: 5, text: "Un accueil chaleureux et une écoute que j'ai rarement rencontrée. J'ai retrouvé une vraie sérénité." },
  { name: "R. Ouédraogo", note: 5, text: "Un accompagnement sérieux, avec des explications claires à chaque étape." },
  { name: "M. Sawadogo", note: 4, text: "Beaucoup de respect et de professionnalisme dans l'accompagnement." },
];

/**
 * Accueil (Home)
 * props:
 *  - onNavigate: (id) => void  -> navigation vers une autre page (ex: "services", "rendezvous")
 */
export default function Accueil({ onNavigate }) {
  return (
    <div className="accueil">
      {/* HERO */}
      <section className="hero">
        <svg className="hero-sigil" viewBox="0 0 200 200" width="520" height="520">
          <circle cx="100" cy="100" r="92" fill="none" stroke="var(--gold)" strokeWidth="0.6" strokeDasharray="2 6" />
          <circle cx="100" cy="100" r="70" fill="none" stroke="var(--gold)" strokeWidth="0.6" />
          <circle cx="100" cy="100" r="45" fill="none" stroke="var(--gold)" strokeWidth="0.6" strokeDasharray="1 4" />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2;
            const x1 = 100 + Math.cos(angle) * 70;
            const y1 = 100 + Math.sin(angle) * 70;
            const x2 = 100 + Math.cos(angle) * 92;
            const y2 = 100 + Math.sin(angle) * 92;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--gold)" strokeWidth="0.6" />;
          })}
          <circle cx="100" cy="100" r="4" fill="var(--gold)" />
        </svg>

        <div className="hero-inner">
          <div className="eyebrow">Consultant spirituel · Chercheur · Voyant &amp; médium</div>
          <h1>
            Hadj Ismaël <em>Bohlaly</em>
          </h1>
          <p className="hero-tagline">
            Un accompagnement spirituel enraciné dans les traditions africaines,
            au service de votre équilibre, de votre chance et de votre sérénité.
          </p>

          <div className="hero-actions">
            <button className="btn btn-gold" onClick={() => onNavigate("rendezvous")}>
              <CalendarDays size={17} /> Prendre rendez-vous
            </button>
            <a className="btn btn-ghost-gold" href={waLink()} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} /> Consultation WhatsApp
            </a>
            <a className="btn btn-ghost" href={`tel:${PHONE_NUMBER}`}>
              <Phone size={17} /> Appeler maintenant
            </a>
          </div>
        </div>

        <div className="hero-photo-frame">
          <div className="portrait-frame">
              <img src= {herophoto}  alt="Hadj Ismaël Bohlaly"/>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="intro-strip">
        <div className="intro-inner">
          <p>
            Depuis de nombreuses années, Hadj Ismaël Bohlaly accompagne des personnes
            en quête de réponses, à travers la consultation spirituelle, la recherche
            sur les sciences spirituelles et la préservation des valeurs culturelles
            africaines. Ses interventions régulières dans les médias burkinabè
            témoignent de son engagement pour un dialogue vivant entre traditions
            africaines et religions.
          </p>
        </div>
      </section>

      {/* SERVICES HIGHLIGHT */}
      <section className="section">
        <div className="section-title">
          <div className="eyebrow">Domaines d'accompagnement</div>
          <h2>Des services pour chaque étape de votre vie</h2>
          <p className="section-sub">
            Un accompagnement personnalisé, dans le respect de votre histoire et de vos croyances.
          </p>
        </div>

        <div className="grid-3">
          {HIGHLIGHT_SERVICES.map((s) => (
            <div className="card" key={s.title}>
              <s.icon size={26} strokeWidth={1.3} />
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="center-cta">
          <button className="btn btn-ghost-gold" onClick={() => onNavigate("services")}>
            Voir tous les services <ChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section alt">
        <div className="section-title light">
          <div className="eyebrow">Confiance</div>
          <h2>Ce que disent les visiteurs</h2>
        </div>

        <div className="grid-3">
          {TESTIMONIALS.map((t) => (
            <div className="card testimonial-card" key={t.name}>
              <Quote size={22} strokeWidth={1.3} className="quote-icon" />
              <p>{t.text}</p>
              <div className="testimonial-footer">
                <span className="testimonial-name">{t.name}</span>
                <span className="stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={13} fill={i < t.note ? "var(--gold)" : "none"} stroke="var(--gold)" />
                  ))}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <section className="cta-band">
        <h2>Prêt à échanger avec Hadj Ismaël Bohlaly ?</h2>
        <p>Prenez rendez-vous dès aujourd'hui, en cabinet ou à distance.</p>
        <button className="btn btn-gold" onClick={() => onNavigate("rendezvous")}>
          <CalendarDays size={17} /> Prendre rendez-vous
        </button>
      </section>
    </div>
  );
}