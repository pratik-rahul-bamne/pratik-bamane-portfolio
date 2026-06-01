"use client";
import { portfolioData } from "@/data/portfolio";

const typeColors: Record<string, string> = {
  education: "#00D4FF",
  experience: "#f59e0b",
  project: "#8B5CF6",
  goal: "#06FFA5",
};
const typeLabels: Record<string, string> = {
  education: "Education",
  experience: "Experience",
  project: "Project",
  goal: "Goal",
};

export default function Timeline() {
  const { timeline } = portfolioData;

  return (
    <section
      id="timeline"
      style={{
        padding: "100px 0",
        background: "#0A0F1E",
        overflow: "hidden",
      }}
    >
      <div className="section-container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="badge badge-secondary" style={{ marginBottom: "16px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>// career_journey.log</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: "16px" }}>
            My <span className="gradient-text">Career Journey</span>
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "16px" }}>
            The path from student to AI engineer — one project at a time.
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative", maxWidth: "900px", margin: "0 auto" }}>
          {/* Center line */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 0,
              bottom: 0,
              width: "2px",
              background: "linear-gradient(180deg, #00D4FF, #8B5CF6, #06FFA5)",
              transform: "translateX(-50%)",
              opacity: 0.4,
            }}
          />

          {timeline.map((item, index) => {
            const isLeft = index % 2 === 0;
            const color = typeColors[item.type];

            return (
              <div
                key={`${item.year}-${index}`}
                style={{
                  display: "flex",
                  justifyContent: isLeft ? "flex-start" : "flex-end",
                  marginBottom: "40px",
                  position: "relative",
                }}
                className="timeline-item"
              >
                {/* Card */}
                <div
                  className="glass-card timeline-card"
                  style={{
                    width: "43%",
                    padding: "24px",
                    position: "relative",
                    transition: "all 0.3s ease",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.transform = "translateY(-4px)";
                    el.style.boxShadow = `0 20px 40px ${color}20`;
                    el.style.borderColor = `${color}50`;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                    el.style.borderColor = "rgba(0,212,255,0.15)";
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                    <span
                      className="badge"
                      style={{
                        background: `${color}15`,
                        color,
                        border: `1px solid ${color}40`,
                        fontSize: "11px",
                      }}
                    >
                      {typeLabels[item.type]}
                    </span>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "20px",
                        fontWeight: 700,
                        color,
                        textShadow: `0 0 20px ${color}80`,
                      }}
                    >
                      {item.year}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, marginBottom: "8px" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.6 }}>
                    {item.description}
                  </p>
                </div>

                {/* Center dot */}
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "28px",
                    transform: "translateX(-50%)",
                    width: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    background: color,
                    border: "3px solid #0A0F1E",
                    boxShadow: `0 0 15px ${color}`,
                    zIndex: 2,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-item { justify-content: flex-end !important; }
          .timeline-card { width: 85% !important; }
        }
      `}</style>
    </section>
  );
}
