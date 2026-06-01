"use client";
import { Download, Eye, FileText, Briefcase } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Resume() {
  const { personal } = portfolioData;

  return (
    <section
      id="resume"
      style={{ padding: "100px 0", background: "#0A0F1E" }}
    >
      <div className="section-container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div className="badge badge-primary" style={{ marginBottom: "16px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>// resume.pdf</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: "16px" }}>
            My <span className="gradient-text">Resume</span>
          </h2>
        </div>

        <div
          style={{
            maxWidth: "720px",
            margin: "0 auto",
          }}
        >
          <div
            className="animated-border"
            style={{
              borderRadius: "20px",
              padding: "2px",
              background: "linear-gradient(135deg, rgba(0,212,255,0.3), rgba(139,92,246,0.3))",
            }}
          >
            <div
              style={{
                background: "#111827",
                borderRadius: "18px",
                padding: "48px",
                textAlign: "center",
              }}
            >
              {/* Icon */}
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "20px",
                  background: "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(139,92,246,0.15))",
                  border: "1px solid rgba(0,212,255,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 24px",
                  animation: "pulse-glow 3s ease-in-out infinite",
                }}
              >
                <FileText size={36} color="#00D4FF" />
              </div>

              <h3 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "8px" }}>
                {personal.name}&apos;s Resume
              </h3>
              <p style={{ fontSize: "15px", color: "#94a3b8", marginBottom: "32px", lineHeight: 1.6 }}>
                B.Tech AI & Data Science · Machine Learning · Data Engineering · Generative AI
              </p>

              {/* Details */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: "16px",
                  marginBottom: "36px",
                }}
                className="resume-stats"
              >
                {[
                  { icon: <Briefcase size={18} />, label: "Experience", value: "Projects & Coursework" },
                  { icon: <FileText size={18} />, label: "Format", value: "PDF, ATS-Optimized" },
                  { icon: <Eye size={18} />, label: "Updated", value: "2026" },
                ].map(({ icon, label, value }) => (
                  <div
                    key={label}
                    style={{
                      padding: "16px",
                      background: "rgba(255,255,255,0.03)",
                      borderRadius: "10px",
                      border: "1px solid rgba(0,212,255,0.1)",
                    }}
                  >
                    <div style={{ color: "#00D4FF", marginBottom: "6px", display: "flex", justifyContent: "center" }}>
                      {icon}
                    </div>
                    <div style={{ fontSize: "13px", fontWeight: 600, marginBottom: "2px" }}>{value}</div>
                    <div style={{ fontSize: "11px", color: "#94a3b8" }}>{label}</div>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
                <a
                  href={personal.resumeUrl}
                  download
                  className="glow-button-primary"
                  style={{
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "15px",
                    padding: "14px 32px",
                  }}
                >
                  <Download size={18} />
                  Download Resume
                </a>
                <a
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-button-secondary"
                  style={{
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "15px",
                    padding: "14px 32px",
                  }}
                >
                  <Eye size={18} />
                  View Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 560px) {
          .resume-stats { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
