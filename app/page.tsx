"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [login, setLogin] = useState("");
  const [mdp, setMdp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ login, mdp }),
    });
    const data = await res.json();
    if (res.ok) {
        localStorage.setItem("nom", data.nom);
        router.push("/home");
      }   else {
      setError(data.message || "Erreur de connexion");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a3a6b 50%, #0f2744 100%)" }}>

      <div style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%",
        background: "rgba(56,139,253,0.15)", top: -80, right: -80 }} />
      <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%",
        background: "rgba(56,139,253,0.1)", bottom: -50, left: -50 }} />

      <div style={{
        background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)",
        borderRadius: 20, padding: "36px 32px", width: "100%", maxWidth: 380,
        backdropFilter: "blur(12px)", position: "relative", zIndex: 1
      }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(56,139,253,0.2)",
          border: "1px solid rgba(56,139,253,0.4)", display: "flex", alignItems: "center",
          justifyContent: "center", margin: "0 auto 16px" }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
            stroke="#5aa8ff" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
          </svg>
        </div>

        <h1 style={{ textAlign: "center", fontSize: 22, fontWeight: 500, color: "#fff", marginBottom: 6 }}>
          Connexion
        </h1>
        <p style={{ textAlign: "center", fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 28 }}>
          Bienvenue, connectez-vous
        </p>

        {error && (
          <div style={{ background: "rgba(220,50,50,0.2)", border: "1px solid rgba(220,50,50,0.4)",
            color: "#ff8080", padding: "10px 14px", borderRadius: 10, fontSize: 13, marginBottom: 16 }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: "block", fontSize: 12, color: "rgba(255,255,255,0.6)",
              marginBottom: 6, letterSpacing: "0.5px" }}>LOGIN</label>
            <input type="text" value={login} onChange={e => setLogin(e.target.value)}
              placeholder="Votre login" required
              style={{ width: "100%", background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10,
                padding: "10px 14px", fontSize: 14, color: "#fff", outline: "none" }} />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 12, color: "rgba(255,255,255,0.6)",
              marginBottom: 6, letterSpacing: "0.5px" }}>MOT DE PASSE</label>
            <input type="password" value={mdp} onChange={e => setMdp(e.target.value)}
              placeholder="••••••••" required
              style={{ width: "100%", background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10,
                padding: "10px 14px", fontSize: 14, color: "#fff", outline: "none" }} />
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button type="submit" disabled={loading}
              style={{ flex: 1, padding: "11px", background: "#185FA5", border: "none",
                borderRadius: 10, color: "#fff", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
              {loading ? "Connexion..." : "Valider"}
            </button>
            <button type="button" onClick={() => { setLogin(""); setMdp(""); setError(""); }}
              style={{ flex: 1, padding: "11px", background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.15)", borderRadius: 10,
                color: "rgba(255,255,255,0.7)", fontSize: 14, cursor: "pointer" }}>
              Annuler
            </button>
          </div>
        </form>

        <p style={{ textAlign: "center", fontSize: 13, color: "rgba(255,255,255,0.45)", marginTop: 20 }}>
          Pas de compte ?{" "}
          <a href="/inscription" style={{ color: "#5aa8ff", textDecoration: "none" }}>
            S'inscrire
          </a>
        </p>
      </div>
    </main>
  );
}