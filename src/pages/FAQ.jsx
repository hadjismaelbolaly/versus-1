

import React, { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";
import "./FAQ.css";

export const FAQ_ITEMS = [
  {
    q: "Comment prendre rendez-vous ?",
    a: "Vous pouvez réserver directement via le formulaire de la page « Rendez-vous », ou nous contacter par WhatsApp, téléphone ou email.",
  },
  {
    q: "Les consultations sont-elles possibles à distance ?",
    a: "Oui, les consultations peuvent se faire en cabinet ou à distance, par téléphone ou WhatsApp, selon votre préférence.",
  },
  {
    q: "Quels sont les moyens de paiement acceptés ?",
    a: "Mobile Money, Orange Money, MTN Money et virement sont acceptés. Le paiement en ligne sécurisé sera bientôt disponible.",
  },
  {
    q: "Combien de temps dure une consultation ?",
    a: "Une consultation dure généralement entre 30 et 60 minutes, selon la nature de votre demande.",
  },
  {
    q: "Les échanges sont-ils confidentiels ?",
    a: "Oui. La confidentialité de chaque échange est une priorité absolue, quel que soit le sujet abordé.",
  },
];

/**
 * Faq (FAQ)
 * Aucune prop requise — accordéon autonome avec son propre état d'ouverture.
 */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="faq">
      <div className="page-header">
        <div className="eyebrow">Questions fréquentes</div>
        <h1>FAQ</h1>
      </div>

      <div className="faq-list">
        {FAQ_ITEMS.map((item, i) => (
          <div className="faq-item" key={item.q}>
            <button
              className="faq-q"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
            >
              <HelpCircle size={16} />
              <span>{item.q}</span>
              <ChevronDown size={16} className={`chev ${openIndex === i ? "open" : ""}`} />
            </button>
            {openIndex === i && <div className="faq-a">{item.a}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}