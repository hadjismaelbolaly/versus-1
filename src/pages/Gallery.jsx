

import React from "react";
import { Sparkles, Image as ImageIcon, PlayCircle } from "lucide-react";
import "./Gallery.css";

export const GALLERY_ITEMS = [
  { label: "Cabinet de consultation", type: "photo" },
  { label: "Espace d'accueil", type: "photo" },
  { label: "Produits spirituels", type: "photo" },
  { label: "Cérémonie traditionnelle", type: "photo" },
  { label: "Intervention médiatique", type: "video" },
  { label: "Rencontre avec les visiteurs", type: "photo" },
];

/**
 * Gallery (Galerie)
 * Aucune prop requise — grille de vignettes placeholder,
 * à remplacer par les vraies photos / vidéos du client.
 */
export default function Gallery() {
  return (
    <div className="gallery">
      <div className="page-header">
        <div className="eyebrow">En images</div>
        <h1>Galerie</h1>
        <p>Photos du cabinet, des produits, des cérémonies — et vidéos à venir.</p>
      </div>

      <div className="grid-3">
        {GALLERY_ITEMS.map((item) => (
          <div className="gallery-tile" key={item.label}>
            {item.type === "video" ? (
              <PlayCircle size={26} strokeWidth={1.2} />
            ) : (
              <ImageIcon size={26} strokeWidth={1.2} />
            )}
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <p className="note-text">
        <Sparkles size={14} /> Ces vignettes sont des emplacements réservés —
        elles seront remplacées par les vraies photos et vidéos dès qu'elles
        seront disponibles.
      </p>
    </div>
  );
}