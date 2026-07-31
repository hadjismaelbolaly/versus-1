

import React, { useState } from "react";
import { MessageCircle, Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { WHATSAPP_LINK, PHONE_NUMBER, PHONE_DISPLAY, EMAIL } from "./Accueil";
import "./Contact.css";

/**
 * Contact
 * Aucune prop requise — formulaire autonome avec son propre état d'envoi.
 * NOTE : l'envoi n'est pas encore branché à un serveur ou service d'email
 * (ex: Formspree, EmailJS, ou une API dédiée) — pour l'instant, la soumission
 * affiche seulement un message de confirmation côté client.
 */
export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="contact">
      <div className="page-header">
        <div className="eyebrow">Nous écrire</div>
        <h1>Contact</h1>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="info-line">
            <MessageCircle size={18} />
            <div>
              <strong>WhatsApp</strong>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <div className="info-line">
            <Phone size={18} />
            <div>
              <strong>Téléphone</strong>
              <a href={`tel:${PHONE_NUMBER}`}>{PHONE_DISPLAY}</a>
            </div>
          </div>

          <div className="info-line">
            <Mail size={18} />
            <div>
              <strong>Email</strong>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
          </div>

          <div className="info-line">
            <MapPin size={18} />
            <div>
              <strong>Adresse</strong>
              <span>Ouagadougou, Burkina Faso</span>
            </div>
          </div>

          <div className="info-line">
            <Clock size={18} />
            <div>
              <strong>Horaires</strong>
              <span>Lun – Sam · 8h – 19h</span>
            </div>
          </div>

          <div className="map-placeholder">
            <MapPin size={22} />
            <span>Carte Google Maps</span>
          </div>
        </div>

        <form className="form-card" onSubmit={handleSubmit}>
          {sent ? (
            <div className="form-success">
              <CheckCircle2 size={28} />
              <p>Votre message a été envoyé. Nous revenons vers vous rapidement.</p>
            </div>
          ) : (
            <>
              <label>
                Nom complet
                <input required type="text" placeholder="Votre nom" />
              </label>
              <label>
                Email
                <input required type="email" placeholder="Votre email" />
              </label>
              <label>
                Message
                <textarea required rows={5} placeholder="Votre message" />
              </label>
              <button className="btn btn-gold" type="submit">
                Envoyer le message
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}