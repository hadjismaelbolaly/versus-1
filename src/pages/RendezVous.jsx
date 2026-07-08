

import React, { useState } from "react";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import { SERVICES } from "./Services";
import "./RendezVous.css";

/**
 * RendezVous (Prendre rendez-vous)
 * Aucune prop requise — formulaire autonome avec son propre état d'envoi.
 * NOTE : la soumission n'est pas encore branchée à un serveur/email —
 * pour l'instant elle affiche seulement une confirmation côté client.
 */
export default function RendezVous() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="rendezvous">
      <div className="page-header">
        <div className="eyebrow">Réservation</div>
        <h1>Prendre rendez-vous</h1>
        <p>Remplissez le formulaire ci-dessous, nous confirmons votre rendez-vous rapidement.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        {sent ? (
          <div className="form-success">
            <CheckCircle2 size={28} />
            <p>
              Votre demande de rendez-vous a été enregistrée. Vous recevrez une
              confirmation par email ou WhatsApp.
            </p>
          </div>
        ) : (
          <>
            <div className="form-row">
              <label>
                Nom complet
                <input required type="text" placeholder="Votre nom" />
              </label>
              <label>
                Téléphone
                <input required type="tel" placeholder="Votre numéro" />
              </label>
            </div>

            <div className="form-row">
              <label>
                Pays
                <input required type="text" placeholder="Votre pays" />
              </label>
              <label>
                Email
                <input type="email" placeholder="Votre email" />
              </label>
            </div>

            <label>
              Sujet
              <select required defaultValue="">
                <option value="" disabled>
                  Choisissez un service
                </option>
                {SERVICES.map((s) => (
                  <option key={s.title}>{s.title}</option>
                ))}
              </select>
            </label>

            <div className="form-row">
              <label>
                Date souhaitée
                <input required type="date" />
              </label>
              <label>
                Heure souhaitée
                <input required type="time" />
              </label>
            </div>

            <label>
              Message
              <textarea rows={4} placeholder="Décrivez brièvement votre demande" />
            </label>

            <button className="btn btn-gold" type="submit">
              <CalendarDays size={17} /> Confirmer la demande
            </button>
          </>
        )}
      </form>
    </div>
  );
}