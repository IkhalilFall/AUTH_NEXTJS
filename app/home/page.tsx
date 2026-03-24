"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function HomePage() {
  const router = useRouter();
  const [nom, setNom] = useState("");

  useEffect(() => {
    const storedNom = localStorage.getItem("nom");
    if (!storedNom) {
      router.push("/");
    } else {
      setNom(storedNom);
    }
  }, []);

  return (
    <main
      className="min-h-screen"
      style={{ background: "linear-gradient(135deg, #0f2744 0%, #1a3a6b 50%, #0f2744 100%)" }}
    >
      {/* Navbar */}
      <nav style={{
        background: "rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        padding: "16px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <h1 style={{ color: "#fff", fontSize: 20, fontWeight: 500 }}>
          Dashboard
        </h1>
        <button
          onClick={() => {
            localStorage.removeItem("nom");
            router.push("/");
          }}
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 10,
            padding: "8px 18px",
            color: "rgba(255,255,255,0.7)",
            fontSize: 14,
            cursor: "pointer"
          }}
        >
          Se déconnecter
        </button>
      </nav>

      {/* Contenu */}
      <div style={{ padding: "40px 32px" }}>
        {/* Cards stats */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
          marginBottom: 32
        }}>
          {[
            { label: "Utilisateurs", value: "1", icon: "👤" },
            { label: "Connexions", value: "1", icon: "🔗" },
            { label: "Statut", value: "Actif", icon: "✅" },
          ].map(({ label, value, icon }) => (
            <div key={label} style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 16,
              padding: "24px 20px",
              textAlign: "center"
            }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
              <div style={{ fontSize: 24, fontWeight: 500, color: "#fff", marginBottom: 4 }}>
                {value}
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Message bienvenue */}
        <div style={{
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 16,
          padding: "32px",
          textAlign: "center"
        }}>
          <div style={{
            width: 64, height: 64, borderRadius: "50%",
            background: "rgba(56,139,253,0.2)",
            border: "1px solid rgba(56,139,253,0.4)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px"
          }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none"
              stroke="#5aa8ff" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="8" r="4"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
            </svg>
          </div>
          <h2 style={{ color: "#fff", fontSize: 22, fontWeight: 500, marginBottom: 8 }}>
            Bienvenue, {nom} !
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
            Vous êtes connecté avec succès.
          </p>
        </div>
      </div>
    </main>
  );
}