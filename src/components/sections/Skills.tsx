"use client";
import { portfolioData } from "@/data/portfolio";

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      style={{
        padding: "100px 0",
        background: "linear-gradient(180deg, #0A0F1E 0%, #0d1427 50%, #0A0F1E 100%)",
      }}
    >
      <div className="section-container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="badge badge-primary" style={{ marginBottom: "16px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>// skills.dashboard</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: "16px" }}>
            Skills <span className="gradient-text">Dashboard</span>
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "16px", maxWidth: "500px", margin: "0 auto" }}>
            My technical toolkit — built through real projects and continuous learning.
          </p>
        </div>

        {/* Skills grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "24px",
          }}
        >
          {skills.map((category) => (
            <div
              key={category.category}
              className="glass-card"
              style={{
                padding: "28px",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = `${category.color}40`;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 40px ${category.color}10`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.15)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Category header */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: `${category.color}15`,
                    border: `1px solid ${category.color}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                  }}
                >
                  {category.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: "15px", fontWeight: 700 }}>{category.category}</h3>
                  <div
                    style={{
                      width: "40px",
                      height: "2px",
                      background: category.color,
                      borderRadius: "1px",
                      marginTop: "4px",
                      boxShadow: `0 0 10px ${category.color}`,
                    }}
                  />
                </div>
              </div>

              {/* Skill pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {category.items.map((skill) => {
                  const isFuture = skill.endsWith("*");
                  const skillName = skill.replace("*", "");
                  return (
                    <span
                      key={skill}
                      title={isFuture ? "Learning / Planned" : undefined}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "6px",
                        fontSize: "13px",
                        fontWeight: 500,
                        fontFamily: "'JetBrains Mono', monospace",
                        border: `1px solid ${isFuture ? "rgba(148,163,184,0.2)" : `${category.color}30`}`,
                        color: isFuture ? "#475569" : "#e2e8f0",
                        background: isFuture ? "rgba(255,255,255,0.02)" : `${category.color}08`,
                        transition: "all 0.2s ease",
                        cursor: "default",
                        opacity: isFuture ? 0.7 : 1,
                      }}
                      onMouseEnter={(e) => {
                        if (!isFuture) {
                          (e.currentTarget as HTMLElement).style.background = `${category.color}20`;
                          (e.currentTarget as HTMLElement).style.borderColor = `${category.color}60`;
                          (e.currentTarget as HTMLElement).style.boxShadow = `0 0 12px ${category.color}30`;
                          (e.currentTarget as HTMLElement).style.color = category.color;
                          (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.background = `${category.color}08`;
                        (e.currentTarget as HTMLElement).style.borderColor = `${category.color}30`;
                        (e.currentTarget as HTMLElement).style.boxShadow = "none";
                        (e.currentTarget as HTMLElement).style.color = "#e2e8f0";
                        (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                      }}
                    >
                      {skillName}
                      {isFuture && (
                        <span
                          style={{
                            marginLeft: "4px",
                            fontSize: "10px",
                            color: "#475569",
                          }}
                        >
                          soon
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p style={{ textAlign: "center", marginTop: "32px", fontSize: "12px", color: "#475569", fontFamily: "'JetBrains Mono', monospace" }}>
          // Skills marked &ldquo;soon&rdquo; are actively being learned or planned for near-future projects
        </p>
      </div>
    </section>
  );
}
