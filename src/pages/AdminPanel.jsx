import React, { useState } from "react";

export default function AdminPanel({ password }) {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [tag, setTag] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePublish = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, title, excerpt, tag }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("Article publié avec succès !");
        setTitle("");
        setExcerpt("");
        setTag("");
      } else {
        setStatus("Erreur : " + (data.error || "inconnue"));
      }
    } catch (err) {
      setStatus("Erreur réseau : " + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="admin-panel">
      <h2>Publier un article</h2>
      <form onSubmit={handlePublish}>
        <input placeholder="Titre" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Résumé court" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} required />
        <input placeholder="Catégorie (ex: Protection)" value={tag} onChange={(e) => setTag(e.target.value)} required />
        <button type="submit" disabled={loading}>{loading ? "Publication..." : "Publier"}</button>
      </form>
      {status && <p>{status}</p>}
    </div>
  );
}