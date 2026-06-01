"use client";
import { portfolioData } from "@/data/portfolio";

const statusConfig: Record<string, { label: string; color: string; glow: string; dot: string }> = {
  completed: {
    label: "Completed",
    color: "#06FFA5",
    glow: "rgba(6,255,165,0.15)",
    dot: "#06FFA5",
  },
  "in-progress": {
    label: "In Progress",
    color: "#f59e0b",
    glow: "rgba(245,158,11,0.15)",
    dot: "#f59e0b",
  },
  planned: {
    label: "Planned",
    color: "#8B5CF6",
    glow: "rgba(139,92,246,0.15)",
    dot: "#8B5CF6",
  },
};

export default function AILab() {
  const { aiLab } = portfolioData;

  return (
    <section
      id="ai-lab"
      style={{
        padding: "100px 0",
        background: "#0A0F1E",
      }}
    >
      <div className="section-container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="badge badge-success" style={{ marginBottom: "16px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>// ai_lab.experiments</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: "16px" }}>
            The <span className="gradient-text">AI Lab</span>
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "16px", maxWidth: "500px", margin: "0 auto" }}>
            Where ideas become experiments. Tracking my active AI research and upcoming builds.
          </p>
        </div>

        {/* Lab grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {aiLab.map((exp, i) => {
            const status = statusConfig[exp.status];
            return (
              <div
                key={exp.id}
                className="glass-card"
                style={{
                  padding: "28px",
                  transition: "all 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 40px ${status.glow}`;
                  (e.currentTarget as HTMLElement).style.borderColor = `${status.color}40`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.15)";
                }}
              >
                {/* Background glow */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "100px",
                    height: "100px",
                    background: status.glow,
                    filter: "blur(40px)",
                    borderRadius: "50%",
                    pointerEvents: "none",
                  }}
                />

                {/* Experiment number */}
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "11px",
                    color: "#475569",
                    marginBottom: "16px",
                    letterSpacing: "1px",
                  }}
                >
                  EXPERIMENT {String(i + 1).padStart(2, "0")}
                </div>

                {/* Status badge */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "4px 12px",
                      borderRadius: "100px",
                      fontSize: "11px",
                      fontWeight: 600,
                      background: status.glow,
                      color: status.color,
                      border: `1px solid ${status.color}40`,
                    }}
                  >
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: status.dot,
                        animation: exp.status === "in-progress" ? "pulse-glow 2s ease-in-out infinite" : "none",
                        boxShadow: exp.status === "in-progress" ? `0 0 8px ${status.dot}` : "none",
                      }}
                    />
                    {status.label}
                  </span>
                </div>

                {/* Title */}
                <h3 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "10px" }}>
                  {exp.title}
                </h3>

                {/* Description */}
                <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.6, marginBottom: "20px" }}>
                  {exp.description}
                </p>

                {/* Terminal-style footer */}
                <div
                  style={{
                    padding: "10px 14px",
                    background: "rgba(0,0,0,0.3)",
                    borderRadius: "8px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "11px",
                    color: "#475569",
                  }}
                >
                  <span style={{ color: status.color }}>$</span> tags:{" "}
                  {exp.tags.map((tag, j) => (
                    <span key={tag}>
                      <span style={{ color: "#8B5CF6" }}>&quot;{tag}&quot;</span>
                      {j < exp.tags.length - 1 && <span style={{ color: "#475569" }}>, </span>}
                    </span>
                  ))}
                  {exp.status === "in-progress" && (
                    <span style={{ color: "#f59e0b" }}>
                      {" "}
                      <span style={{ animation: "blink 1s step-end infinite" }}>▊</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
