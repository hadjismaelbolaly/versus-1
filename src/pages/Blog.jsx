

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
    </div>
  );
}