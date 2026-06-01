"use client";
import { portfolioData } from "@/data/portfolio";
import { Award, ExternalLink } from "lucide-react";

const issuerIcons: Record<string, string> = {
  Coursera: "📚",
  IBM: "🔵",
  Google: "🔴",
  DeepLearning: "🧠",
  default: "🏆",
};

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section
      id="certifications"
      style={{ padding: "100px 0", background: "linear-gradient(180deg, #0A0F1E 0%, #0d1427 50%, #0A0F1E 100%)" }}
    >
      <div className="section-container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="badge badge-secondary" style={{ marginBottom: "16px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>// certifications.verified</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: "16px" }}>
            <span className="gradient-text">Certifications</span>
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "16px", maxWidth: "500px", margin: "0 auto" }}>
            Verified credentials from globally recognized platforms.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="glass-card"
              style={{
                padding: "28px",
                transition: "all 0.3s ease",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 40px ${cert.color}20`;
                (e.currentTarget as HTMLElement).style.borderColor = `${cert.color}40`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.15)";
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "12px",
                  background: `${cert.color}15`,
                  border: `1px solid ${cert.color}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                }}
              >
                <Award size={24} color={cert.color} />
              </div>

              {/* Content */}
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "6px", lineHeight: 1.3 }}>
                  {cert.title}
                </h3>
                <p style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "12px" }}>
                  {cert.issuer}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      padding: "3px 10px",
                      borderRadius: "4px",
                      fontSize: "11px",
                      fontFamily: "'JetBrains Mono', monospace",
                      background: `${cert.color}10`,
                      color: cert.color,
                      border: `1px solid ${cert.color}30`,
                    }}
                  >
                    {cert.year}
                  </span>
                  <span style={{ fontSize: "11px", color: "#475569", display: "flex", alignItems: "center", gap: "4px" }}>
                    <ExternalLink size={11} /> View Credential
                  </span>
                </div>
              </div>

              {/* Accent line */}
              <div
                style={{
                  height: "2px",
                  background: `linear-gradient(90deg, ${cert.color}, transparent)`,
                  borderRadius: "1px",
                  marginTop: "auto",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
