"use client";
import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { Brain, Database, Cpu, Zap } from "lucide-react";

const icons = [Brain, Database, Cpu, Zap];
const interestColors = ["#00D4FF", "#8B5CF6", "#06FFA5", "#f59e0b", "#ec4899", "#00D4FF"];

function AnimatedCounter({ target, suffix = "" }: { target: string; suffix?: string }) {
  const [value, setValue] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const numericTarget = parseInt(target.replace(/\D/g, ""), 10);
          const hasSuffix = target.includes("+");
          let current = 0;
          const step = Math.ceil(numericTarget / 40);
          const timer = setInterval(() => {
            current = Math.min(current + step, numericTarget);
            setValue(current + (hasSuffix ? "+" : ""));
            if (current >= numericTarget) clearInterval(timer);
          }, 40);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <div ref={ref}>{value}{suffix}</div>;
}

export default function About() {
  const { personal, stats, about, interests } = portfolioData;

  const statItems = [
    { label: "Projects Built", value: stats.projects, icon: "🚀" },
    { label: "Technologies", value: stats.technologies, icon: "⚙️" },
    { label: "Hackathons", value: stats.hackathons, icon: "🏆" },
    { label: "Internships", value: stats.internships, icon: "💼" },
  ];

  return (
    <section
      id="about"
      style={{
        padding: "100px 0",
        background:
          "linear-gradient(180deg, #0A0F1E 0%, #0d1427 50%, #0A0F1E 100%)",
      }}
    >
      <div className="section-container">
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="badge badge-primary" style={{ marginBottom: "16px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>// about_me.json</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: "16px" }}>
            The <span className="gradient-text">Mind</span> Behind the Code
          </h2>
          <p style={{ color: "#94a3b8", maxWidth: "500px", margin: "0 auto", fontSize: "16px" }}>
            Turning data into decisions and ideas into intelligent systems.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
            alignItems: "start",
          }}
          className="about-grid"
        >
          {/* Left: Bio */}
          <div>
            <div
              className="glass-card"
              style={{ padding: "32px", marginBottom: "24px" }}
            >
              {/* Terminal header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "20px",
                  paddingBottom: "16px",
                  borderBottom: "1px solid rgba(0,212,255,0.1)",
                }}
              >
                {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
                  <div key={i} style={{ width: "12px", height: "12px", borderRadius: "50%", background: c }} />
                ))}
                <span style={{ marginLeft: "8px", fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "#475569" }}>
                  pratik@ai-lab: ~/about
                </span>
              </div>

              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.8,
                  color: "#cbd5e1",
                  marginBottom: "24px",
                }}
              >
                {about}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { label: "Education", value: "B.Tech AI & Data Science" },
                  { label: "Location", value: personal.location },
                  { label: "Focus", value: "AI Engineering & Data Engineering" },
                  { label: "Status", value: "Open to Internships & Projects" },
                ].map(({ label, value }) => (
                  <div key={label} style={{ display: "flex", gap: "12px" }}>
                    <span style={{ color: "#00D4FF", fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", minWidth: "100px" }}>
                      {label}:
                    </span>
                    <span style={{ color: "#94a3b8", fontSize: "14px" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="glass-card" style={{ padding: "24px" }}>
              <h3 style={{ fontSize: "14px", fontFamily: "'JetBrains Mono', monospace", color: "#475569", marginBottom: "16px" }}>
                // interests
              </h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {interests.map((interest, i) => (
                  <span
                    key={interest}
                    style={{
                      padding: "6px 14px",
                      borderRadius: "100px",
                      fontSize: "13px",
                      fontWeight: 500,
                      border: `1px solid ${interestColors[i % interestColors.length]}40`,
                      color: interestColors[i % interestColors.length],
                      background: `${interestColors[i % interestColors.length]}10`,
                      transition: "all 0.3s ease",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 0 15px ${interestColors[i % interestColors.length]}40`;
                      (e.currentTarget as HTMLElement).style.transform = "scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = "none";
                      (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                    }}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Stats */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {statItems.map(({ label, value, icon }, i) => {
                const IconComp = icons[i];
                return (
                  <div
                    key={label}
                    className="glass-card"
                    style={{
                      padding: "28px 20px",
                      textAlign: "center",
                      transition: "all 0.3s ease",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                      (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 40px rgba(0,212,255,0.1)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                      (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    }}
                  >
                    <div style={{ fontSize: "28px", marginBottom: "8px" }}>{icon}</div>
                    <div
                      className="gradient-text"
                      style={{
                        fontSize: "42px",
                        fontWeight: 800,
                        lineHeight: 1,
                        marginBottom: "8px",
                      }}
                    >
                      <AnimatedCounter target={value} />
                    </div>
                    <div style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 500 }}>
                      {label}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* What I build */}
            <div className="glass-card" style={{ padding: "28px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "20px", color: "#00D4FF" }}>
                What I Build
              </h3>
              {[
                { title: "ML Models & Pipelines", desc: "Classification, regression, NLP, and computer vision systems" },
                { title: "Agentic AI Systems", desc: "Multi-agent orchestration with LangGraph and LangChain" },
                { title: "RAG Applications", desc: "Retrieval-augmented generation for intelligent Q&A systems" },
                { title: "Data Pipelines", desc: "ETL workflows and analytical dashboards" },
              ].map(({ title, desc }) => (
                <div
                  key={title}
                  style={{
                    display: "flex",
                    gap: "12px",
                    marginBottom: "16px",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#00D4FF",
                      marginTop: "7px",
                      flexShrink: 0,
                      boxShadow: "0 0 8px #00D4FF",
                    }}
                  />
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: 600, marginBottom: "2px" }}>{title}</div>
                    <div style={{ fontSize: "13px", color: "#94a3b8" }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
