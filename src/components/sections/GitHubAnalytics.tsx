"use client";
import { useEffect, useState } from "react";
import { Star, GitFork, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { portfolioData } from "@/data/portfolio";

interface GitHubStats {
  publicRepos: number;
  followers: number;
  following: number;
  stars: number;
}

export default function GitHubAnalytics() {
  const { personal } = portfolioData;
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => r.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const statCards = [
    { label: "Public Repos", value: stats?.publicRepos ?? "—", icon: <FaGithub size={20} />, color: "#00D4FF" },
    { label: "Followers", value: stats?.followers ?? "—", icon: <Star size={20} />, color: "#8B5CF6" },
    { label: "Following", value: stats?.following ?? "—", icon: <GitFork size={20} />, color: "#06FFA5" },
    { label: "Total Stars", value: stats?.stars ?? "—", icon: <Star size={20} />, color: "#f59e0b" },
  ];

  const languages = [
    { name: "Python", percent: 65, color: "#3776AB" },
    { name: "JavaScript", percent: 15, color: "#F7DF1E" },
    { name: "TypeScript", percent: 10, color: "#3178C6" },
    { name: "HTML/CSS", percent: 8, color: "#E34F26" },
    { name: "SQL", percent: 2, color: "#336791" },
  ];

  return (
    <section
      id="github"
      style={{ padding: "100px 0", background: "#0A0F1E" }}
    >
      <div className="section-container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="badge badge-primary" style={{ marginBottom: "16px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>// github.analytics</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: "16px" }}>
            GitHub <span className="gradient-text">Analytics</span>
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "16px" }}>
            Building in public — every commit tells a story.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }} className="github-grid">
          {/* Left: Stats */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {/* Stat cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {statCards.map(({ label, value, icon, color }) => (
                <div
                  key={label}
                  className="glass-card"
                  style={{ padding: "20px", textAlign: "center", transition: "all 0.3s ease" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${color}40`;
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 15px 30px ${color}15`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.15)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }}
                >
                  <div style={{ color, marginBottom: "8px", display: "flex", justifyContent: "center" }}>{icon}</div>
                  <div
                    style={{ fontSize: "32px", fontWeight: 800, color, marginBottom: "4px" }}
                    className={loading ? "shimmer-text" : ""}
                  >
                    {loading ? "..." : value}
                  </div>
                  <div style={{ fontSize: "12px", color: "#94a3b8" }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Language distribution */}
            <div className="glass-card" style={{ padding: "24px" }}>
              <h3
                style={{
                  fontSize: "14px",
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "#475569",
                  marginBottom: "20px",
                }}
              >
                // language_distribution
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {languages.map(({ name, percent, color }) => (
                  <div key={name}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "6px",
                        fontSize: "13px",
                      }}
                    >
                      <span style={{ color: "#e2e8f0" }}>{name}</span>
                      <span style={{ color, fontFamily: "'JetBrains Mono', monospace" }}>{percent}%</span>
                    </div>
                    <div
                      style={{
                        height: "6px",
                        borderRadius: "3px",
                        background: "rgba(255,255,255,0.05)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${percent}%`,
                          borderRadius: "3px",
                          background: color,
                          boxShadow: `0 0 8px ${color}60`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: GitHub contribution graph + profile card */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {/* Profile card */}
            <div
              className="glass-card"
              style={{ padding: "28px", textAlign: "center", position: "relative", overflow: "hidden" }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "80px",
                  background: "linear-gradient(135deg, rgba(0,212,255,0.1), rgba(139,92,246,0.1))",
                }}
              />
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #00D4FF, #8B5CF6)",
                    margin: "0 auto 12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    fontWeight: 800,
                    color: "#0A0F1E",
                    boxShadow: "0 0 20px rgba(0,212,255,0.4)",
                  }}
                >
                  {personal.name[0]}
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "4px" }}>@{personal.github}</h3>
                <p style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "20px" }}>
                  Building AI systems in public
                </p>
                <a
                  href={`https://github.com/${personal.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-button-primary"
                  style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "14px" }}
                >
                  <FaGithub size={16} /> View Profile
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* GitHub stats card */}
            <div className="glass-card" style={{ padding: "24px" }}>
              <h3
                style={{
                  fontSize: "14px",
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "#475569",
                  marginBottom: "16px",
                }}
              >
                // github_stats_card
              </h3>
              <img
                src={`https://github-readme-stats.vercel.app/api?username=${personal.github}&show_icons=true&theme=transparent&title_color=00D4FF&icon_color=8B5CF6&text_color=94a3b8&border_color=1e293b&bg_color=00000000&rank_icon=github`}
                alt="GitHub Stats"
                style={{ width: "100%", borderRadius: "8px" }}
              />
            </div>

            {/* Contribution streak */}
            <div className="glass-card" style={{ padding: "24px" }}>
              <img
                src={`https://github-readme-streak-stats.herokuapp.com/?user=${personal.github}&theme=transparent&background=00000000&border=1e293b&stroke=1e293b&ring=00D4FF&fire=8B5CF6&currStreakLabel=00D4FF&sideLabels=94a3b8&dates=475569&sideNums=ffffff&currStreakNum=ffffff`}
                alt="GitHub Streak"
                style={{ width: "100%", borderRadius: "8px" }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .github-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
