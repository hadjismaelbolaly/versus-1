

import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";

import Navbar from "./composants/Navbar";
import Footer from "./composants/Footer";
import Accueil, { WHATSAPP_LINK, PHONE_NUMBER } from "./pages/Accueil";
import About from "./pages/About";
import Services from "./pages/Services";
import Products from "./pages/Products";
import Testimonials from "./pages/Testimonials";
import Blog from "./pages/Blog";
import Faq from "./pages/FAQ";
import Contact from "./pages/Contact";
import RendezVous from "./pages/RendezVous";

import "./App.css";
import Admin from "./pages/Admin";

/**
 * App
 * Assemble la Navbar, le Footer et toutes les pages du site.
 * La navigation se fait par état (pas de vraie URL/router pour l'instant) :
 * chaque page reçoit `onNavigate` pour changer de vue.
 */
export default function App() {
  const [page, setPage] = useState("accueil");
  const [showTop, setShowTop] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => setShowTop(el.scrollTop > 500);
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  function goTo(id) {
    setPage(id);
    if (scrollRef.current) scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app" ref={scrollRef}>
      <Navbar currentPage={page} onNavigate={goTo} />

      <main>
        {page === "accueil" && <Accueil onNavigate={goTo} />}
        {page === "apropos" && <About onNavigate={goTo} />}
        {page === "services" && <Services onNavigate={goTo} />}
        {page === "produits" && <Products />}
        {page === "temoignages" && <Testimonials />}
        {page === "blog" && <Blog />}
        {page === "faq" && <Faq />}
        {page === "contact" && <Contact />}
        {page === "rendezvous" && <RendezVous />}
        {page === "blog" && <Blog />}
        {page === "admin" && <Admin />}
      </main>

      <Footer onNavigate={goTo} />

      {/* BOUTONS FLOTTANTS */}
      <a
        className="float-btn whatsapp"
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
      >
        <MessageCircle size={24} strokeWidth={1.6} />
      </a>
      <a className="float-btn call" href={`tel:${PHONE_NUMBER}`} aria-label="Appeler">
        <Phone size={20} strokeWidth={1.6} />
      </a>
      {showTop && (
        <button
          className="float-btn top"
          onClick={() => scrollRef.current.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Retour en haut"
        >
          <ArrowUp size={20} strokeWidth={1.8} />
        </button>
      )}
      <Analytics />
    </div>
  );
}