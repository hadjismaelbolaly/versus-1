

import React from "react";
import { CheckCircle2, Sun, CalendarDays, Import } from "lucide-react";
import "./About.css";
import herophoto from "../assets/boh2.jpeg";

/**
 * About (À propos)
 * props:
 *  - onNavigate: (id) => void  -> navigation vers une autre page (ex: "rendezvous")
 */
export default function About({ onNavigate }) {
  return (
    <div className="about">
      <div className="page-header">
        <div className="eyebrow">Qui est-il</div>
        <h1>À propos de Hadj Ismaël Bohlaly</h1>
      </div>

      <div className="about-grid">
        <div className="about-portrait-frame">
          <img src={herophoto} alt="Hadj Ismaël Bohlaly" />
         
        </div>

        <div className="about-text">
          <p>
            Hadj Ismaël Bohlaly est consultant spirituel, chercheur en sciences
            spirituelles et mystiques, voyant et médium. Reconnu au Burkina Faso,
            il intervient régulièrement dans les médias nationaux pour partager
            son regard sur la spiritualité, les traditions africaines et leurs
            liens avec les religions.
          </p>
          <p>
            Son parcours s'est construit autour d'une recherche approfondie sur
            les sciences spirituelles et les traditions africaines, avec une
            conviction forte&: ces savoirs ancestraux méritent d'être
            préservés, transmis et mis au service des personnes qui en ont
            besoin aujourd'hui.
          </p>

          <h3>Sa mission</h3>
          <p>
            Accompagner chaque personne avec écoute et discernement, en
            s'appuyant sur les sciences spirituelles et les traditions
            africaines, pour éclairer les décisions de vie et retrouver un
            équilibre durable.
          </p>

          <h3>Ses valeurs</h3>
          <ul className="value-list">
            <li><CheckCircle2 size={16} /> Écoute et confidentialité</li>
            <li><CheckCircle2 size={16} /> Respect des traditions et des croyances de chacun</li>
            <li><CheckCircle2 size={16} /> Rigueur dans la recherche spirituelle</li>
            <li><CheckCircle2 size={16} /> Transmission des savoirs africains</li>
          </ul>

          <h3>Son engagement public</h3>
          <p>
            Au-delà du cabinet, Hadj Ismaël Bohlaly prend part à des
            interventions publiques et médiatiques sur la spiritualité, les
            religions, la culture et la transmission des savoirs, contribuant
            à faire connaître et respecter les traditions africaines.
          </p>

          {onNavigate && (
            <button className="btn btn-gold" onClick={() => onNavigate("rendezvous")}>
              <CalendarDays size={17} /> Prendre rendez-vous avec lui
            </button>
          )}
        </div>
      </div>
    </div>
  );
}