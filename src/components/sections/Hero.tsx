"use client";
import Image from "next/image";
import { ArrowDown, Mail, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolioData } from "@/data/portfolio";
import ParticleBackground from "@/components/ui/ParticleBackground";
import TypewriterText from "@/components/ui/TypewriterText";

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background:
          "radial-gradient(ellipse at 20% 50%, rgba(0,212,255,0.07) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.07) 0%, transparent 60%), #0A0F1E",
      }}
    >
      <ParticleBackground />

      {/* Ambient glow orbs */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          background: "rgba(0,212,255,0.04)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          right: "5%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "rgba(139,92,246,0.05)",
          filter: "blur(100px)",
          pointerEvents: "none",
        }}
      />

      <div
        className="section-container"
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          padding: "120px 24px 80px",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: "60px",
          alignItems: "center",
        }}
      >
        {/* Left: Text content */}
        <div style={{ maxWidth: "700px" }}>
          {/* Status badge */}
          <div
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "24px" }}
          >
            <div
              className="badge badge-primary"
              style={{ gap: "8px" }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#06FFA5",
                  display: "inline-block",
                  animation: "pulse-glow 2s ease-in-out infinite",
                  boxShadow: "0 0 10px #06FFA5",
                }}
              />
              Open to Opportunities
            </div>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: "clamp(36px, 5vw, 64px)",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: "20px",
              letterSpacing: "-1px",
            }}
          >
            Building{" "}
            <span className="gradient-text">AI Systems</span>,{" "}
            <br />
            Data Pipelines &{" "}
            <br />
            <span className="gradient-text-alt">Intelligent Apps</span>
          </h1>

          {/* Typewriter subtitle */}
          <div
            style={{
              fontSize: "clamp(16px, 2vw, 22px)",
              color: "#94a3b8",
              marginBottom: "32px",
              minHeight: "36px",
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            <TypewriterText
              texts={[
                "AI Engineer in Training",
                "Data Science Student",
                "ML Model Builder",
                "Agentic AI Explorer",
                "Data Pipeline Architect",
              ]}
              speed={55}
              pause={2000}
              className="text-primary"
            />
          </div>

          {/* Description */}
          <p
            style={{
              fontSize: "17px",
              color: "#94a3b8",
              lineHeight: 1.7,
              marginBottom: "40px",
              maxWidth: "560px",
            }}
          >
            B.Tech AI & Data Science student passionate about building intelligent systems.
            Specializing in Machine Learning, Agentic AI, RAG systems, and Data Engineering.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginBottom: "48px" }}>
            <a href="#projects" className="glow-button-primary" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px" }}>
              View Projects
              <ArrowDown size={16} />
            </a>
            <a
              href={personal.resumeUrl}
              download
              className="glow-button-secondary"
              style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px" }}
            >
              <Download size={16} />
              Download Resume
            </a>
            <a href="#contact" className="glow-button-secondary" style={{ textDecoration: "none" }}>
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <span style={{ fontSize: "13px", color: "#475569", fontFamily: "'JetBrains Mono', monospace" }}>
              // find me at
            </span>
            {[
              { icon: <FaGithub size={20} />, href: `https://github.com/${personal.github}`, label: "GitHub" },
              { icon: <FaLinkedin size={20} />, href: `https://linkedin.com/in/${personal.linkedin}`, label: "LinkedIn" },
              { icon: <Mail size={20} />, href: `mailto:${personal.email}`, label: "Email" },
            ].map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "8px",
                  border: "1px solid rgba(0,212,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#94a3b8",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#00D4FF";
                  (e.currentTarget as HTMLElement).style.borderColor = "#00D4FF";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(0,212,255,0.3)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#94a3b8";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.2)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Profile photo */}
        <div
          className="hero-photo"
          style={{
            position: "relative",
            flexShrink: 0,
          }}
        >
          {/* Rotating border ring */}
          <div
            style={{
              position: "absolute",
              inset: "-12px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #00D4FF, #8B5CF6, #06FFA5, #00D4FF)",
              animation: "spin 8s linear infinite",
              padding: "2px",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                background: "#0A0F1E",
              }}
            />
          </div>

          {/* Glow behind */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(0,212,255,0.2) 0%, transparent 70%)",
              filter: "blur(20px)",
              animation: "pulse-glow 3s ease-in-out infinite",
            }}
          />

          {/* Photo */}
          <div
            style={{
              position: "relative",
              width: "260px",
              height: "260px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "3px solid rgba(0,212,255,0.4)",
            }}
          >
            <Image
              src={personal.avatarUrl}
              alt={`${personal.name} - AI & Data Science Student`}
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          </div>

          {/* Floating status badge */}
          <div
            style={{
              position: "absolute",
              bottom: "-10px",
              left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(17,24,39,0.95)",
              border: "1px solid rgba(0,212,255,0.3)",
              borderRadius: "20px",
              padding: "6px 16px",
              fontSize: "12px",
              fontFamily: "'JetBrains Mono', monospace",
              color: "#06FFA5",
              whiteSpace: "nowrap",
              boxShadow: "0 0 20px rgba(6,255,165,0.2)",
            }}
          >
            ● B.Tech AI & DS
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          color: "#475569",
          fontSize: "12px",
          fontFamily: "'JetBrains Mono', monospace",
          animation: "float 3s ease-in-out infinite",
        }}
      >
        <span>scroll</span>
        <ArrowDown size={16} color="#00D4FF" />
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .hero-photo { display: none !important; }
        }
      `}</style>
    </section>
  );
}
