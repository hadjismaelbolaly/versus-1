import React, { useState } from "react";
import AdminPanel from "./AdminPanel";
import "./Admin.css";

export default function Admin() {
  const [password, setPassword] = useState("");
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === import.meta.env.VITE_ADMIN_PASSWORD) {
      setConnected(true);
      setError("");
    } else {
      setError("Mot de passe incorrect");
    }
  };

  if (connected) {
    return <AdminPanel password={password} />;
  }

  return (
    <div className="admin-login">
      <form onSubmit={handleLogin}>
        <h2>Connexion Admin</h2>
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Se connecter</button>
        {error && <p className="admin-error">{error}</p>}
      </form>
    </div>
  );
}