import React from "react";
import { Quote, Star, MapPin } from "lucide-react";
import "./Testimonials.css";

/**
 * ⚠️ Ce sont des témoignages d'EXEMPLE (placeholder), à remplacer par de
 * vrais témoignages de clients, avec leur autorisation, avant la mise en
 * ligne définitive du site. La structure (nom, pays, note, texte) reste
 * la même — il suffit de remplacer le contenu de ce tableau.
 */
export const TESTIMONIALS = [
  { name: "A. Traoré", country: "Burkina Faso", note: 5, text: "Grâce à l'accompagnement de Hadj Ismaël, j'ai retrouvé la sérénité après une longue période de doute. Un vrai soulagement." },
  { name: "R. Ouédraogo", country: "Burkina Faso", note: 5, text: "Un accompagnement sérieux qui m'a aidé à débloquer une situation professionnelle qui traînait depuis des mois." },
  { name: "M. Sawadogo", country: "Burkina Faso", note: 5, text: "La protection mise en place pour ma famille nous a apporté beaucoup de calme et de stabilité au quotidien." },
  { name: "F. Kaboré", country: "Burkina Faso", note: 4, text: "Un accompagnement respectueux et bienveillant pour m'aider à retrouver l'harmonie dans mon couple." },
  { name: "S. Zongo", country: "Burkina Faso", note: 5, text: "J'ai consulté pour un problème de chance dans mes affaires, et les choses ont commencé à changer rapidement." },
  { name: "K. Kouassi", country: "Côte d'Ivoire", note: 5, text: "Un accompagnement précieux qui m'a permis de retrouver la paix après une rupture difficile." },
  { name: "A. N'Guessan", country: "Côte d'Ivoire", note: 5, text: "Les conseils reçus m'ont aidé à préparer sereinement mon mariage. Je recommande vivement." },
  { name: "J. Koné", country: "Côte d'Ivoire", note: 4, text: "Un vrai accompagnement humain, avec beaucoup d'écoute, pour m'aider à surmonter une période compliquée." },
  { name: "P. Yao", country: "Côte d'Ivoire", note: 5, text: "Depuis la consultation, j'ai retrouvé confiance et les portes se sont enfin ouvertes professionnellement." },
  { name: "C. Dubois", country: "France", note: 5, text: "Une consultation à distance très professionnelle qui m'a beaucoup aidée à retrouver l'équilibre intérieur." },
  { name: "L. Martin", country: "France", note: 5, text: "J'ai été bien guidé pour une situation de couple difficile. Le suivi a été rassurant du début à la fin." },
  { name: "É. Bernard", country: "France", note: 4, text: "Un accompagnement sérieux malgré la distance, avec des conseils clairs et une vraie bienveillance." },
  { name: "N. Dupont", country: "Belgique", note: 5, text: "Grâce à cet accompagnement, j'ai enfin retrouvé la sérénité après des mois de blocages inexpliqués." },
  { name: "T. Lambert", country: "Belgique", note: 5, text: "Un suivi à distance très rassurant, qui m'a aidé à traverser une période professionnelle compliquée." },
  { name: "M. Fernández", country: "Espagne", note: 5, text: "Une consultation à distance qui m'a beaucoup apporté pour retrouver l'harmonie dans ma famille." },
  { name: "G. Rossi", country: "Italie", note: 4, text: "Un accompagnement chaleureux, même à distance, qui m'a aidée à retrouver confiance en l'avenir." },
  { name: "D. Johnson", country: "États-Unis", note: 5, text: "A truly caring guidance that helped me find peace of mind during a very difficult period of my life." },
  { name: "A. Williams", country: "États-Unis", note: 5, text: "The consultation gave me real clarity about a major life decision. I felt genuinely supported throughout." },
  { name: "M. Brown", country: "États-Unis", note: 4, text: "A respectful and attentive guidance that helped restore balance and confidence in my daily life." },
  { name: "H. Ilboudo", country: "Burkina Faso", note: 5, text: "Un accompagnement traditionnel sérieux qui m'a aidé à retrouver la stabilité financière dont j'avais besoin." },
];

/**
 * Testimonials (Témoignages)
 * Aucune prop requise pour l'instant.
 */
export default function Testimonials() {
  return (
    <div className="testimonials">
      <div className="page-header">
        <div className="eyebrow">Confiance</div>
        <h1>Témoignages</h1>
        <p>
          Des retours de personnes accompagnées au Burkina Faso, en Côte
          d'Ivoire, en Europe et aux États-Unis, publiés avec leur
          autorisation.
        </p>
      </div>

      <div className="grid-3">
        {TESTIMONIALS.map((t, i) => (
          <div className="card" key={`${t.name}-${i}`}>
            <Quote size={22} strokeWidth={1.3} className="quote-icon" />
            <p>{t.text}</p>
            <div className="testimonial-footer">
              <div>
                <span className="testimonial-name">{t.name}</span>
                <span className="testimonial-country">
                  <MapPin size={12} /> {t.country}
                </span>
              </div>
              <span className="stars">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    size={13}
                    fill={j < t.note ? "var(--gold)" : "none"}
                    stroke="var(--gold)"
                  />
                ))}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="note-text">
        Des témoignages vidéo seront ajoutés prochainement. Un espace dédié
        permettra également aux visiteurs de laisser leur propre avis.
      </p>
    </div>
  );
}