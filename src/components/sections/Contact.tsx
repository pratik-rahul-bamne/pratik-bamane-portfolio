"use client";
import { useState } from "react";
import { Mail, Send, MapPin, Clock } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolioData } from "@/data/portfolio";

export default function Contact() {
  const { personal } = portfolioData;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const socials = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      color: "#00D4FF",
    },
    {
      icon: <FaGithub size={20} />,
      label: "GitHub",
      value: `github.com/${personal.github}`,
      href: `https://github.com/${personal.github}`,
      color: "#8B5CF6",
    },
    {
      icon: <FaLinkedin size={20} />,
      label: "LinkedIn",
      value: `linkedin.com/in/${personal.linkedin}`,
      href: `https://linkedin.com/in/${personal.linkedin}`,
      color: "#06FFA5",
    },
  ];

  return (
    <section
      id="contact"
      style={{
        padding: "100px 0 80px",
        background: "linear-gradient(180deg, #0A0F1E 0%, #080c17 100%)",
      }}
    >
      <div className="section-container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="badge badge-primary" style={{ marginBottom: "16px" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>// contact.init()</span>
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: "16px" }}>
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "16px", maxWidth: "500px", margin: "0 auto" }}>
            Open to internships, collaborations, and interesting AI projects. Let&apos;s build something intelligent together.
          </p>
        </div>

        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "40px" }}
          className="contact-grid"
        >
          {/* Left: Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Availability */}
            <div
              className="glass-card"
              style={{ padding: "24px" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#06FFA5",
                    boxShadow: "0 0 10px #06FFA5",
                    animation: "pulse-glow 2s ease-in-out infinite",
                  }}
                />
                <span style={{ fontSize: "14px", fontWeight: 600, color: "#06FFA5" }}>
                  Available for Opportunities
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "center", fontSize: "13px", color: "#94a3b8" }}>
                  <MapPin size={14} color="#00D4FF" /> {personal.location}
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "center", fontSize: "13px", color: "#94a3b8" }}>
                  <Clock size={14} color="#8B5CF6" /> IST (UTC+5:30)
                </div>
              </div>
            </div>

            {/* Social links */}
            {socials.map(({ icon, label, value, href, color }) => (
              <a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="glass-card"
                style={{
                  padding: "20px 24px",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateX(4px)";
                  (e.currentTarget as HTMLElement).style.borderColor = `${color}40`;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 10px 30px ${color}15`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateX(0)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.15)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "10px",
                    background: `${color}15`,
                    border: `1px solid ${color}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color,
                    flexShrink: 0,
                  }}
                >
                  {icon}
                </div>
                <div>
                  <div style={{ fontSize: "13px", color: "#475569", marginBottom: "2px" }}>{label}</div>
                  <div style={{ fontSize: "14px", fontWeight: 500, color: "#e2e8f0" }}>{value}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Right: Form */}
          <div className="glass-card" style={{ padding: "36px" }}>
            <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "24px" }}>
              Send a Message
            </h3>
            {submitted ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px",
                  color: "#06FFA5",
                }}
              >
                <div style={{ fontSize: "40px", marginBottom: "16px" }}>✓</div>
                <h4 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Message Sent!</h4>
                <p style={{ fontSize: "14px", color: "#94a3b8" }}>Your email client should have opened. I&apos;ll reply soon!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {[
                  { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                  { id: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                ].map(({ id, label, type, placeholder }) => (
                  <div key={id}>
                    <label
                      htmlFor={`contact-${id}`}
                      style={{
                        display: "block",
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#94a3b8",
                        marginBottom: "8px",
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {label} *
                    </label>
                    <input
                      id={`contact-${id}`}
                      type={type}
                      required
                      value={form[id as "name" | "email"]}
                      onChange={(e) => setForm({ ...form, [id]: e.target.value })}
                      placeholder={placeholder}
                      style={{
                        width: "100%",
                        padding: "12px 14px",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(0,212,255,0.2)",
                        borderRadius: "8px",
                        color: "#e2e8f0",
                        fontSize: "14px",
                        outline: "none",
                        transition: "all 0.2s ease",
                        fontFamily: "inherit",
                        boxSizing: "border-box",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "rgba(0,212,255,0.5)";
                        e.target.style.boxShadow = "0 0 15px rgba(0,212,255,0.1)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "rgba(0,212,255,0.2)";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                  </div>
                ))}
                <div>
                  <label
                    htmlFor="contact-message"
                    style={{
                      display: "block",
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#94a3b8",
                      marginBottom: "8px",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project or opportunity..."
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(0,212,255,0.2)",
                      borderRadius: "8px",
                      color: "#e2e8f0",
                      fontSize: "14px",
                      outline: "none",
                      resize: "vertical",
                      fontFamily: "inherit",
                      lineHeight: 1.6,
                      transition: "all 0.2s ease",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = "rgba(0,212,255,0.5)";
                      e.target.style.boxShadow = "0 0 15px rgba(0,212,255,0.1)";
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = "rgba(0,212,255,0.2)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>
                <button
                  type="submit"
                  className="glow-button-primary"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    fontSize: "15px",
                    padding: "14px",
                    border: "none",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            marginTop: "80px",
            paddingTop: "40px",
            borderTop: "1px solid rgba(0,212,255,0.1)",
          }}
        >
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "#475569" }}>
            Built with{" "}
            <span className="gradient-text" style={{ fontSize: "13px" }}>Next.js + Tailwind CSS</span>
            {" "}· Powered by{" "}
            <span style={{ color: "#8B5CF6" }}>Gemini AI</span>
            {" "}· © 2026 {personal.name}
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
