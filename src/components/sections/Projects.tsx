"use client";
import { useState } from "react";
import { ExternalLink, FileText, ChevronDown } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { portfolioData } from "@/data/portfolio";

const categoryColors: Record<string, string> = {
  ml: "#00D4FF",
  genai: "#8B5CF6",
  data: "#06FFA5",
  cv: "#f59e0b",
  web: "#ec4899",
  desktop: "#a78bfa",
  fullstack: "#34d399",
};

const tierConfig: Record<number, { label: string; color: string }> = {
  1: { label: "⭐ Tier 1 · Hero", color: "#f59e0b" },
  2: { label: "Tier 2 · Domain", color: "#8B5CF6" },
  3: { label: "Tier 3 · Business", color: "#06FFA5" },
};

const statusConfig: Record<string, { label: string; color: string }> = {
  completed: { label: "Completed", color: "#06FFA5" },
  "in-progress": { label: "In Progress", color: "#f59e0b" },
  planned: { label: "Planned", color: "#94a3b8" },
};

const filters = [
  { label: "All", value: "all" },
  { label: "🔥 Tier 1", value: "tier1" },
  { label: "Computer Vision", value: "cv" },
  { label: "Generative AI", value: "genai" },
  { label: "Machine Learning", value: "ml" },
  { label: "Data", value: "data" },
  { label: "Web / Full Stack", value: "web" },
  { label: "Desktop Apps", value: "desktop" },
];

export default function Projects() {
  const { projects } = portfolioData;
  const [activeFilter, setActiveFilter] = useState("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered =
    activeFilter === "all"
      ? projects
      : activeFilter === "tier1"
      ? projects.filter((p) => (p as { tier?: number }).tier === 1)
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      style={{
        padding: "100px 0",
        background: "linear-gradient(180deg, #0A0F1E 0%, #0d1427 50%, #0A0F1E 100%)",
      }}
    >
      <div className="section-container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div className="badge badge-primary" style={{ marginBottom: "16px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>// projects.showcase</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: "16px" }}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "16px", maxWidth: "500px", margin: "0 auto" }}>
            Real-world AI systems built from scratch — from concept to deployment.
          </p>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "48px", flexWrap: "wrap" }}>
          {filters.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setActiveFilter(value)}
              style={{
                padding: "8px 20px",
                borderRadius: "100px",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.3s ease",
                border: activeFilter === value
                  ? "1px solid #00D4FF"
                  : "1px solid rgba(0,212,255,0.2)",
                background: activeFilter === value
                  ? "rgba(0,212,255,0.15)"
                  : "transparent",
                color: activeFilter === value ? "#00D4FF" : "#94a3b8",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: "24px",
          }}
        >
          {filtered.map((project) => {
            const color = categoryColors[project.category];
            const status = statusConfig[project.status];
            const isExpanded = expanded === project.id;

            return (
              <div
                key={project.id}
                className="glass-card"
                style={{
                  padding: "28px",
                  transition: "all 0.3s ease",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  borderColor: isExpanded ? `${color}40` : undefined,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 40px ${color}15`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ display: "flex", gap: "6px", marginBottom: "10px", flexWrap: "wrap" }}>
                      <span
                        className="badge"
                        style={{
                          background: `${color}15`,
                          color,
                          border: `1px solid ${color}40`,
                          fontSize: "11px",
                        }}
                      >
                        {project.categoryLabel}
                      </span>
                      {(project as { tier?: number }).tier && (
                        <span
                          className="badge"
                          style={{
                            background: `${tierConfig[(project as { tier: number }).tier].color}15`,
                            color: tierConfig[(project as { tier: number }).tier].color,
                            border: `1px solid ${tierConfig[(project as { tier: number }).tier].color}40`,
                            fontSize: "10px",
                          }}
                        >
                          {tierConfig[(project as { tier: number }).tier].label}
                        </span>
                      )}
                    </div>
                    <h3 style={{ fontSize: "18px", fontWeight: 700, lineHeight: 1.3 }}>
                      {project.title}
                    </h3>
                  </div>
                  <span
                    className="badge"
                    style={{
                      background: `${status.color}15`,
                      color: status.color,
                      border: `1px solid ${status.color}30`,
                      fontSize: "11px",
                      flexShrink: 0,
                      marginLeft: "8px",
                    }}
                  >
                    ● {status.label}
                  </span>
                </div>

                {/* Problem/Solution — expandable */}
                <div>
                  <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.6 }}>
                    {project.problem}
                  </p>
                  {isExpanded && (
                    <div
                      style={{
                        marginTop: "12px",
                        padding: "12px",
                        background: `${color}08`,
                        borderRadius: "8px",
                        border: `1px solid ${color}20`,
                      }}
                    >
                      <div style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace", color, marginBottom: "6px" }}>
                        // solution
                      </div>
                      <p style={{ fontSize: "13px", color: "#cbd5e1", lineHeight: 1.6 }}>
                        {project.solution}
                      </p>
                      <ul style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "4px" }}>
                        {project.results.map((r) => (
                          <li key={r} style={{ fontSize: "12px", color: "#94a3b8", display: "flex", gap: "6px", alignItems: "center" }}>
                            <span style={{ color: "#06FFA5" }}>✓</span> {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Tech stack */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        padding: "3px 10px",
                        borderRadius: "4px",
                        fontSize: "11px",
                        fontFamily: "'JetBrains Mono', monospace",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "#94a3b8",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "auto" }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "7px 14px",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: 600,
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      color: "#94a3b8",
                      textDecoration: "none",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#FFFFFF";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#94a3b8";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                    }}
                  >
                    <FaGithub size={13} /> GitHub
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "7px 14px",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: 600,
                        background: `${color}15`,
                        border: `1px solid ${color}40`,
                        color,
                        textDecoration: "none",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <ExternalLink size={13} /> Live Demo
                    </a>
                  )}
                  <button
                    onClick={() => setExpanded(isExpanded ? null : project.id)}
                    style={{
                      marginLeft: "auto",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      padding: "7px 12px",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: 600,
                      background: "transparent",
                      border: "1px solid rgba(0,212,255,0.2)",
                      color: "#00D4FF",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {isExpanded ? "Less" : "Details"}
                    <ChevronDown
                      size={13}
                      style={{
                        transform: isExpanded ? "rotate(180deg)" : "rotate(0)",
                        transition: "transform 0.3s ease",
                      }}
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
