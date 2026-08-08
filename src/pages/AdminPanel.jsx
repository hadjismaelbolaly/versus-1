import React, { useState } from "react";

export default function AdminPanel({ password }) {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [tag, setTag] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handlePublish = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      let imageBase64 = null;
      let imageName = null;
      if (image) {
        imageBase64 = await fileToBase64(image);
        imageName = `${Date.now()}-${image.name.replace(/\s+/g, "-")}`;
      }

      const res = await fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password,
          title,
          excerpt,
          tag,
          imageBase64,
          imageName,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("Article publié avec succès !");
        setTitle("");
        setExcerpt("");
        setTag("");
        setImage(null);
        setImagePreview(null);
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

        <label className="admin-file-label">
          Ajouter une photo (optionnel)
          <input type="file" accept="image/*" onChange={handleImageChange} />
        </label>

        {imagePreview && (
          <img src={imagePreview} alt="Aperçu" className="admin-image-preview" />
        )}

        <button type="submit" disabled={loading}>{loading ? "Publication..." : "Publier"}</button>
      </form>
      {status && <p>{status}</p>}
    </div>
  );
}