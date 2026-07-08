import React from "react";
import { ChevronRight } from "lucide-react";
import "./Blog.css";

export const BLOG_POSTS = [
  {
    title: "Comment reconnaître un envoûtement ?",
    excerpt:
      "Les signes qui doivent alerter, et comment distinguer une mauvaise passe d'un véritable blocage énergétique.",
    tag: "Protection",
  },
  {
    title: "Comment retrouver la paix intérieure ?",
    excerpt:
      "Quelques pratiques traditionnelles simples pour apaiser l'esprit au quotidien.",
    tag: "Bien-être",
  },
  {
    title: "Comment attirer la chance ?",
    excerpt:
      "Comprendre les blocages invisibles qui freinent vos opportunités et comment les lever.",
    tag: "Réussite",
  },
  {
    title: "Pourquoi consulter un maître spirituel ?",
    excerpt:
      "Le rôle du consultant spirituel dans l'accompagnement des grandes étapes de la vie.",
    tag: "Spiritualité",
  },
  {
    title: "Protection spirituelle au quotidien",
    excerpt:
      "Des gestes simples issus de la tradition pour renforcer votre équilibre énergétique.",
    tag: "Protection",
  },
  {
    title: "Traditions africaines : un patrimoine vivant",
    excerpt:
      "Pourquoi la transmission des savoirs ancestraux reste essentielle aujourd'hui.",
    tag: "Culture",
  },
  {
    title: "Consultation spirituelle en ligne : comment ça se passe ?",
    excerpt:
      "Une consultation spirituelle à distance, avec un maître spirituel sérieux, permet d'être accompagné où que vous soyez en Europe ou aux États-Unis. Voici comment se déroule un échange à distance, de la prise de contact à la restitution.",
    tag: "Spiritualité",
    keywords: ["Consultation spirituelle en ligne", "Consultant spirituel à distance", "Maître spirituel sérieux"],
  },
  {
    title: "Retour affectif : retrouver l'harmonie dans son couple",
    excerpt:
      "Un retour affectif rapide n'est pas une formule magique, mais un accompagnement traditionnel sérieux pour sauver son couple et retrouver son ex peut réellement aider à rétablir le dialogue et la confiance.",
    tag: "Relations",
    keywords: ["Retour affectif rapide", "Récupérer son ex avec la spiritualité", "Rituel pour sauver son couple"],
  },
  {
    title: "Se protéger de la sorcellerie au quotidien",
    excerpt:
      "Un désenvoûtement rapide commence souvent par des gestes simples de protection spirituelle efficace. Voici comment se protéger de la sorcellerie et des énergies négatives dans la vie de tous les jours.",
    tag: "Protection",
    keywords: ["Protection spirituelle efficace", "Désenvoûtement rapide", "Se protéger de la sorcellerie"],
  },
];

/* Nuage de mots-clés utilisés sur le blog, pour le référencement (SEO) */
export const BLOG_TAGS = [
  // Spiritualité & consultation
  "Consultation spirituelle en ligne", "Maître spirituel sérieux", "Voyant medium Afrique",
  "Consultant spirituel à distance", "Marabout sérieux Europe", "Consultation spirituelle gratuite",
  "Meilleur voyant sérieux", "Guide spirituel africain", "Voyance sérieuse en ligne",

  // Protection & désenvoûtement
  "Comment reconnaître un envoûtement", "Protection spirituelle efficace", "Désenvoûtement rapide",
  "Se protéger de la sorcellerie", "Rituel de protection traditionnel", "Signes d'un mauvais sort",
  "Protection contre les énergies négatives", "Comment enlever un mauvais sort", "Amulette de protection africaine",

  // Amour & relations
  "Retour affectif rapide", "Récupérer son ex avec la spiritualité", "Rituel pour sauver son couple",
  "Problèmes de couple solutions spirituelles", "Mariage réussi rituel traditionnel", "Retour d'affection efficace",
  "Comment récupérer son amour perdu", "Rituel d'amour puissant", "Harmonie conjugale spirituelle",

  // Chance & réussite
  "Attirer la chance rapidement", "Déblocage spirituel réussite", "Rituel prospérité financière",
  "Réussir professionnellement spiritualité", "Chance au travail rituel", "Débloquer sa chance",
  "Rituel de réussite professionnelle", "Attirer l'argent spirituellement", "Portes qui s'ouvrent spiritualité",

  // Bien-être & sérénité
  "Retrouver la paix intérieure", "Équilibre spirituel quotidien", "Gérer le stress spiritualité africaine",
  "Bien-être spirituel Afrique", "Sérénité et spiritualité", "Guérison spirituelle intérieure",

  // Mots-clés géographiques (diaspora)
  "Marabout Burkina Faso Europe", "Consultation spirituelle Belgique", "Voyant africain France",
  "Maître spirituel USA diaspora africaine", "Consultation à distance Espagne Italie",
  "Marabout sérieux Paris", "Voyant africain Bruxelles", "Consultation spirituelle Suisse",
  "Marabout diaspora africaine Amérique", "Guide spirituel africain Canada",

  // Anglais (pour toucher les USA/international)
  "African spiritual consultant", "Traditional healer online", "Spiritual protection ritual",
  "Love spell reunite couple", "Psychic reading Africa", "Online spiritual guidance",
  "African traditional medium", "Remove bad luck spell", "Spiritual healer United States",
];

/**
 * Blog
 * props:
 *  - onOpenPost: (post) => void  (optionnel) -> pour brancher plus tard une page d'article détaillé
 */
export default function Blog({ onOpenPost }) {
  return (
    <div className="blog">
      <div className="page-header">
        <div className="eyebrow">Ressources</div>
        <h1>Blog</h1>
        <p>Réflexions et conseils autour de la spiritualité et des traditions africaines.</p>
      </div>

      <div className="grid-3">
        {BLOG_POSTS.map((post) => (
          <button
            className="card blog-card"
            key={post.title}
            onClick={() => onOpenPost && onOpenPost(post)}
          >
            <span className="blog-tag">{post.tag}</span>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <span className="card-link">
              Lire l'article <ChevronRight size={14} />
            </span>
          </button>
        ))}
      </div>

      <p className="note-text">
        De nouveaux articles seront publiés régulièrement, pensés pour
        répondre aux questions les plus fréquentes des visiteurs et améliorer
        le référencement du site sur Google.
      </p>

      <div className="blog-tags-cloud">
        <h4>Sujets abordés</h4>
        <div className="tags-list">
          {BLOG_TAGS.map((tag) => (
            <span className="blog-tag-pill" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}