import React, { useState } from "react";
import {
  Compass, Sparkles, Heart, Shield, Feather, TrendingUp, Scale,
  Users, Gem, Briefcase, Moon, ChevronRight, ChevronLeft, CalendarDays,
  Droplet, Home, Route, Unlock, HeartHandshake, Handshake, Lightbulb,
  Wind, GraduationCap, Rocket, Store, KeyRound, MessageCircle, Globe,
  Hand, LifeBuoy, Leaf, Navigation,
} from "lucide-react";
import "./Services.css";

export const SERVICES = [
  {
    icon: Compass, title: "Consultation spirituelle",
    desc: "Un temps d'écoute et d'analyse pour comprendre une situation de vie à la lumière des sciences spirituelles et des traditions africaines.",
    pour: "Toute personne cherchant à comprendre une situation floue ou difficile.",
    deroulement: "Échange initial, analyse spirituelle, restitution claire et pistes d'accompagnement.",
  },
  {
    icon: Sparkles, title: "Voyance",
    desc: "Une lecture des énergies et des signes pour éclairer votre présent et les tendances de votre avenir proche.",
    pour: "Ceux qui traversent une période d'incertitude ou de choix important.",
    deroulement: "Séance individuelle en cabinet ou à distance, restitution orale détaillée.",
  },
  {
    icon: Heart, title: "Retour affectif",
    desc: "Un accompagnement pour apaiser une relation fragilisée et retrouver l'harmonie dans le couple.",
    pour: "Les personnes en rupture, en éloignement ou en incompréhension avec leur partenaire.",
    deroulement: "Analyse de la situation, rituel d'accompagnement adapté, suivi dans le temps.",
  },
  {
    icon: Shield, title: "Désenvoûtement",
    desc: "Un accompagnement traditionnel visant à lever les blocages énergétiques négatifs identifiés dans votre vie.",
    pour: "Les personnes confrontées à une série de malchances ou de blocages inexpliqués.",
    deroulement: "Diagnostic spirituel, protocole traditionnel, conseils de suivi.",
  },
  {
    icon: Feather, title: "Protection spirituelle",
    desc: "Des pratiques traditionnelles pour renforcer votre bouclier énergétique au quotidien.",
    pour: "Toute personne souhaitant se prémunir des énergies négatives.",
    deroulement: "Évaluation, mise en place d'une protection personnalisée, entretien régulier conseillé.",
  },
  {
    icon: TrendingUp, title: "Déblocage de la chance",
    desc: "Un accompagnement pour identifier et lever les freins qui limitent vos opportunités.",
    pour: "Les personnes qui sentent leurs projets freinés sans raison apparente.",
    deroulement: "Analyse de votre parcours, accompagnement traditionnel, recommandations concrètes.",
  },
  {
    icon: Scale, title: "Rupture de mauvais liens",
    desc: "Un travail spirituel pour se détacher d'influences ou de relations qui pèsent sur votre équilibre.",
    pour: "Ceux qui se sentent freinés par une relation ou une influence extérieure.",
    deroulement: "Écoute approfondie, protocole de rupture, accompagnement post-rituel.",
  },
  {
    icon: Users, title: "Problèmes de couple",
    desc: "Un accompagnement pour retrouver le dialogue, la confiance et l'harmonie au sein du couple.",
    pour: "Les couples traversant une crise, une incompréhension ou une usure du lien.",
    deroulement: "Entretien avec le ou les demandeurs, analyse, pistes d'apaisement.",
  },
  {
    icon: Gem, title: "Mariage",
    desc: "Un accompagnement spirituel autour des questions d'union, de projet de mariage et de stabilité conjugale.",
    pour: "Les personnes en préparation de mariage ou en questionnement sur leur union.",
    deroulement: "Échange sur le contexte, accompagnement adapté, conseils de préparation.",
  },
  {
    icon: Briefcase, title: "Travail et réussite",
    desc: "Un accompagnement pour lever les blocages professionnels et avancer vers vos objectifs de carrière.",
    pour: "Les personnes en recherche d'emploi, de promotion ou de stabilité professionnelle.",
    deroulement: "Analyse du parcours professionnel, accompagnement ciblé, suivi des évolutions.",
  },
  {
    icon: Scale, title: "Justice",
    desc: "Un soutien spirituel pour aborder avec plus de sérénité une procédure ou un différend en cours.",
    pour: "Les personnes engagées dans une démarche judiciaire ou un litige.",
    deroulement: "Écoute du dossier, accompagnement traditionnel, conseils de sérénité.",
  },
  {
    icon: TrendingUp, title: "Prospérité financière",
    desc: "Un accompagnement pour lever les blocages liés à l'argent et ouvrir la voie à plus de stabilité.",
    pour: "Les personnes confrontées à des difficultés financières récurrentes.",
    deroulement: "Analyse de la situation, accompagnement traditionnel, recommandations pratiques.",
  },
  {
    icon: Shield, title: "Protection contre la sorcellerie",
    desc: "Des pratiques traditionnelles de protection face aux énergies négatives perçues dans l'entourage.",
    pour: "Les personnes qui se sentent menacées ou ciblées par des énergies négatives.",
    deroulement: "Diagnostic, mise en place d'une protection, suivi régulier.",
  },
  {
    icon: Moon, title: "Guidance personnalisée",
    desc: "Un accompagnement sur mesure, quel que soit le sujet, pour éclairer une décision ou une étape de vie.",
    pour: "Toute personne en recherche de clarté sur un sujet personnel.",
    deroulement: "Entretien libre, analyse spirituelle, recommandations personnalisées.",
  },
  {
    icon: Droplet, title: "Purification spirituelle",
    desc: "Un accompagnement traditionnel pour nettoyer les énergies négatives accumulées et retrouver un espace intérieur apaisé.",
    pour: "Toute personne souhaitant se libérer d'un poids énergétique ressenti au quotidien.",
    deroulement: "Diagnostic, rituel de purification adapté, conseils de suivi.",
  },
  {
    icon: Home, title: "Protection du foyer et de la famille",
    desc: "Un accompagnement pour renforcer la protection énergétique de votre maison et de vos proches.",
    pour: "Les familles souhaitant préserver l'harmonie et la sécurité de leur foyer.",
    deroulement: "Évaluation du foyer, mise en place d'une protection, entretien régulier conseillé.",
  },
  {
    icon: Route, title: "Ouverture des chemins",
    desc: "Un accompagnement traditionnel pour lever les obstacles qui freinent l'avancement d'un projet ou d'une situation de vie.",
    pour: "Les personnes qui sentent leur chemin bloqué malgré leurs efforts.",
    deroulement: "Analyse de la situation, accompagnement traditionnel, recommandations concrètes.",
  },
  {
    icon: Unlock, title: "Libération des blocages spirituels",
    desc: "Un accompagnement pour identifier et lever des blocages énergétiques profonds affectant plusieurs domaines de la vie.",
    pour: "Les personnes confrontées à des difficultés répétées sans cause apparente.",
    deroulement: "Diagnostic approfondi, protocole traditionnel, suivi dans le temps.",
  },
  {
    icon: HeartHandshake, title: "Harmonisation familiale",
    desc: "Un accompagnement pour apaiser les tensions et restaurer un climat de confiance au sein de la famille.",
    pour: "Les familles traversant des tensions ou une mésentente durable.",
    deroulement: "Écoute des parties concernées, analyse, pistes d'apaisement.",
  },
  {
    icon: Handshake, title: "Réconciliation familiale",
    desc: "Un accompagnement pour renouer le dialogue après une rupture ou un conflit familial prolongé.",
    pour: "Les personnes séparées d'un proche par un conflit ou un malentendu.",
    deroulement: "Écoute individuelle, accompagnement traditionnel, démarche de rapprochement.",
  },
  {
    icon: Lightbulb, title: "Accompagnement dans les décisions importantes",
    desc: "Un éclairage spirituel pour aborder avec plus de clarté une décision de vie déterminante.",
    pour: "Les personnes face à un choix important et en recherche de discernement.",
    deroulement: "Entretien approfondi, analyse spirituelle, recommandations personnalisées.",
  },
  {
    icon: Wind, title: "Recherche de sérénité et de paix intérieure",
    desc: "Un accompagnement pour apaiser l'esprit et retrouver un équilibre émotionnel durable.",
    pour: "Toute personne traversant une période d'anxiété ou d'agitation intérieure.",
    deroulement: "Écoute, pratiques traditionnelles d'apaisement, conseils de suivi.",
  },
  {
    icon: Briefcase, title: "Bénédiction des activités professionnelles",
    desc: "Un accompagnement traditionnel pour placer vos activités professionnelles sous de bons auspices.",
    pour: "Les personnes qui démarrent ou développent une activité professionnelle.",
    deroulement: "Échange sur le projet, rituel de bénédiction, conseils pratiques.",
  },
  {
    icon: GraduationCap, title: "Soutien pour les examens et concours",
    desc: "Un accompagnement pour aborder les examens et concours avec plus de confiance et de clarté d'esprit.",
    pour: "Les étudiants et candidats en préparation d'une échéance importante.",
    deroulement: "Échange sur le contexte, accompagnement traditionnel, conseils de préparation.",
  },
  {
    icon: Rocket, title: "Aide à la réussite des projets",
    desc: "Un accompagnement pour lever les freins qui ralentissent la concrétisation de vos projets personnels ou professionnels.",
    pour: "Les personnes porteuses d'un projet qui peine à avancer.",
    deroulement: "Analyse du projet, accompagnement traditionnel, suivi des avancées.",
  },
  {
    icon: Store, title: "Protection des commerces et entreprises",
    desc: "Un accompagnement traditionnel pour protéger votre commerce ou votre entreprise des influences négatives.",
    pour: "Les commerçants et chefs d'entreprise soucieux de la stabilité de leur activité.",
    deroulement: "Évaluation du lieu d'activité, mise en place d'une protection, suivi régulier.",
  },
  {
    icon: KeyRound, title: "Bénédiction d'une nouvelle maison ou d'un terrain",
    desc: "Un accompagnement traditionnel pour accueillir sereinement une nouvelle maison ou un nouveau terrain.",
    pour: "Les personnes qui emménagent ou acquièrent un bien immobilier.",
    deroulement: "Visite ou échange sur le lieu, rituel de bénédiction, conseils d'installation.",
  },
  {
    icon: MessageCircle, title: "Conseils spirituels personnalisés",
    desc: "Un espace d'écoute libre pour aborder toute question personnelle sous un angle spirituel.",
    pour: "Toute personne en recherche de conseils adaptés à sa situation propre.",
    deroulement: "Entretien libre, analyse spirituelle, recommandations personnalisées.",
  },
  {
    icon: Moon, title: "Interprétation des rêves",
    desc: "Une lecture traditionnelle de vos rêves pour en comprendre le sens et les messages qu'ils portent.",
    pour: "Les personnes marquées par des rêves récurrents ou particulièrement marquants.",
    deroulement: "Récit du rêve, analyse traditionnelle, restitution détaillée.",
  },
  {
    icon: Globe, title: "Accompagnement spirituel à distance",
    desc: "Un accompagnement complet accessible où que vous soyez, par téléphone ou WhatsApp.",
    pour: "Les personnes ne pouvant pas se déplacer ou résidant hors du pays.",
    deroulement: "Échange à distance, analyse spirituelle, suivi personnalisé.",
  },
  {
    icon: Hand, title: "Prières de protection",
    desc: "Des prières traditionnelles dédiées à la protection de votre personne et de vos proches.",
    pour: "Toute personne souhaitant renforcer sa protection spirituelle au quotidien.",
    deroulement: "Échange sur les besoins, prières adaptées, conseils de pratique régulière.",
  },
  {
    icon: LifeBuoy, title: "Accompagnement en période de difficultés",
    desc: "Un soutien spirituel pour traverser une période de vie particulièrement difficile.",
    pour: "Les personnes confrontées à une épreuve personnelle, familiale ou professionnelle.",
    deroulement: "Écoute approfondie, accompagnement adapté, suivi dans le temps.",
  },
  {
    icon: Leaf, title: "Équilibre et bien-être spirituel",
    desc: "Un accompagnement global pour restaurer l'équilibre entre le corps, l'esprit et les énergies environnantes.",
    pour: "Toute personne souhaitant retrouver un mieux-être durable.",
    deroulement: "Analyse globale de la situation, recommandations traditionnelles, suivi régulier.",
  },
  {
    icon: Navigation, title: "Orientation spirituelle",
    desc: "Un accompagnement pour clarifier le sens d'une étape de vie et identifier la direction à prendre.",
    pour: "Les personnes en recherche de sens ou en questionnement sur leur trajectoire de vie.",
    deroulement: "Entretien approfondi, analyse spirituelle, pistes d'orientation concrètes.",
  },
];

/**
 * Services
 * props:
 *  - onNavigate: (id) => void  -> navigation vers une autre page (ex: "rendezvous")
 */
export default function Services({ onNavigate }) {
  const [active, setActive] = useState(null);

  if (active) {
    const s = active;
    return (
      <div className="services">
        <button className="back-link" onClick={() => setActive(null)}>
          <ChevronLeft size={16} /> Retour aux services
        </button>

        <div className="service-detail">
          <div className="service-detail-icon">
            <s.icon size={34} strokeWidth={1.2} />
          </div>
          <h1>{s.title}</h1>
          <p className="service-detail-desc">{s.desc}</p>

          <div className="service-detail-grid">
            <div>
              <h4>Pour qui ?</h4>
              <p>{s.pour}</p>
            </div>
            <div>
              <h4>Déroulement</h4>
              <p>{s.deroulement}</p>
            </div>
          </div>

          {onNavigate && (
            <button className="btn btn-gold" onClick={() => onNavigate("rendezvous")}>
              <CalendarDays size={17} /> Prendre rendez-vous pour ce service
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="services">
      <div className="page-header">
        <div className="eyebrow">Accompagnement</div>
        <h1>Nos services</h1>
        <p>
          Chaque accompagnement est adapté à votre situation personnelle, avec
          écoute et discrétion.
        </p>
      </div>

      <div className="grid-3">
        {SERVICES.map((s) => (
          <button className="card service-card" key={s.title} onClick={() => setActive(s)}>
            <s.icon size={26} strokeWidth={1.3} />
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <span className="card-link">
              En savoir plus <ChevronRight size={14} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}