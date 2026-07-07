import React from "react";
import {
  Moon, Flame, Droplet, Sparkles, Gem, Wind, Waves, CircleDot, Shield,
  ShieldCheck, Package, TrendingUp, Unlock, Heart, HeartHandshake, Home,
  MessageCircle, Leaf, Star, BookOpen, Calendar, ShoppingBag,
} from "lucide-react";
import { WHATSAPP_LINK } from "./Accueil";
import "./Products.css";

export const PRODUCTS = [
  { icon: Moon, name: "Lune Soleil", desc: "Composition traditionnelle d'équilibre et d'harmonie.", price: "Sur devis" },
  { icon: Flame, name: "Encens", desc: "Encens traditionnel pour la purification des lieux de vie.", price: "Sur devis" },
  { icon: Droplet, name: "Huiles spirituelles", desc: "Huiles rituelles pour les accompagnements spirituels.", price: "Sur devis" },
  { icon: Sparkles, name: "Savons spirituels", desc: "Savons traditionnels de purification corporelle.", price: "Sur devis" },
  { icon: Wind, name: "Poudres spirituelles", desc: "Poudres traditionnelles utilisées selon les rituels indiqués.", price: "Sur devis" },
  { icon: Flame, name: "Bougies spirituelles", desc: "Bougies rituelles pour les cérémonies d'accompagnement.", price: "Sur devis" },
  { icon: Gem, name: "Talismans", desc: "Talismans traditionnels confectionnés sur mesure.", price: "Sur devis" },
  { icon: Wind, name: "Parfums spirituels", desc: "Parfums traditionnels utilisés pour l'harmonisation personnelle.", price: "Sur devis" },
  { icon: Droplet, name: "Eau spirituelle", desc: "Eau bénite traditionnelle pour vos pratiques quotidiennes.", price: "Sur devis" },
  { icon: Waves, name: "Eau de purification", desc: "Eau traditionnelle dédiée à la purification des lieux et des personnes.", price: "Sur devis" },
  { icon: Flame, name: "Bâtons d'encens", desc: "Bâtons d'encens traditionnels pour un usage quotidien.", price: "Sur devis" },
  { icon: Package, name: "Résines d'encens", desc: "Résines naturelles à brûler pour la purification et la protection.", price: "Sur devis" },
  { icon: CircleDot, name: "Chapelets", desc: "Chapelets traditionnels pour l'accompagnement des prières.", price: "Sur devis" },
  { icon: Shield, name: "Amulettes", desc: "Amulettes traditionnelles de protection personnalisée.", price: "Sur devis" },
  { icon: ShieldCheck, name: "Coffrets de protection spirituelle", desc: "Coffret complet réunissant plusieurs éléments de protection.", price: "Sur devis" },
  { icon: Package, name: "Kits de purification", desc: "Kit complet pour une purification personnelle ou du foyer.", price: "Sur devis" },
  { icon: ShieldCheck, name: "Kits de protection", desc: "Kit complet dédié à la protection spirituelle quotidienne.", price: "Sur devis" },
  { icon: TrendingUp, name: "Kits de prospérité", desc: "Kit traditionnel dédié à l'ouverture vers la prospérité financière.", price: "Sur devis" },
  { icon: Unlock, name: "Kits de déblocage", desc: "Kit complet pour accompagner la levée de blocages spirituels.", price: "Sur devis" },
  { icon: Heart, name: "Kits de mariage", desc: "Kit traditionnel dédié à la préparation ou à la stabilité du mariage.", price: "Sur devis" },
  { icon: HeartHandshake, name: "Kits de retour affectif", desc: "Kit complet pour accompagner un retour affectif.", price: "Sur devis" },
  { icon: Home, name: "Kits de bénédiction du foyer", desc: "Kit traditionnel pour bénir et protéger votre maison.", price: "Sur devis" },
  { icon: MessageCircle, name: "Coffrets de consultation spirituelle", desc: "Coffret pensé pour accompagner une consultation spirituelle complète.", price: "Sur devis" },
  { icon: Leaf, name: "Mélanges d'herbes spirituelles", desc: "Compositions traditionnelles d'herbes utilisées dans les pratiques rituelles.", price: "Sur devis" },
  { icon: Star, name: "Sel de purification", desc: "Sel traditionnel utilisé pour purifier les lieux et se protéger.", price: "Sur devis" },
  { icon: Shield, name: "Pochettes de protection", desc: "Pochettes traditionnelles à porter sur soi pour la protection.", price: "Sur devis" },
  { icon: Gem, name: "Bracelets de protection", desc: "Bracelets traditionnels confectionnés pour la protection personnelle.", price: "Sur devis" },
  { icon: Gem, name: "Pendentifs spirituels", desc: "Pendentifs traditionnels porteurs de sens et de protection.", price: "Sur devis" },
  { icon: BookOpen, name: "Livrets de prières et d'invocations", desc: "Recueil de prières et d'invocations traditionnelles.", price: "Sur devis" },
  { icon: Calendar, name: "Calendriers ou guides de pratiques spirituelles", desc: "Support pratique pour organiser vos rituels et pratiques au fil de l'année.", price: "Sur devis" },
];

/**
 * Products (Produits spirituels)
 * Aucune prop requise — le bouton "Commander" ouvre WhatsApp directement.
 */
export default function Products() {
  return (
    <div className="products">
      <div className="page-header">
        <div className="eyebrow">Boutique</div>
        <h1>Produits spirituels</h1>
        <p>
          Des produits traditionnels préparés pour accompagner vos rituels et
          votre équilibre quotidien.
        </p>
      </div>

      <div className="grid-4">
        {PRODUCTS.map((p) => (
          <div className="card" key={p.name}>
            <div className="product-icon">
              <p.icon size={26} strokeWidth={1.3} />
            </div>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <div className="product-price">{p.price}</div>
            <a
              className="btn btn-ghost-gold"
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ShoppingBag size={15} /> Commander
            </a>
          </div>
        ))}
      </div>

      <p className="note-text">
        Le paiement en ligne sécurisé (carte bancaire, Mobile Money, Orange
        Money, MTN Money) sera bientôt disponible directement sur le site.
        En attendant, chaque commande est finalisée par WhatsApp ou téléphone.
      </p>
    </div>
  );
}