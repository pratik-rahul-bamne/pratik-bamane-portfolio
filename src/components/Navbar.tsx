"use client";
import { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "AI Lab", href: "#ai-lab" },
  { label: "Skills", href: "#skills" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );
    navItems.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(10, 15, 30, 0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(0, 212, 255, 0.1)"
          : "none",
      }}
    >
      <div
        className="section-container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              background: "linear-gradient(135deg, #00D4FF, #8B5CF6)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Terminal size={16} color="#0A0F1E" />
          </div>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              fontFamily: "'JetBrains Mono', monospace",
            }}
            className="gradient-text"
          >
            pratik.ai
          </span>
        </a>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            alignItems: "center",
          }}
          className="hidden-mobile"
        >
          {navItems.map(({ label, href }) => {
            const id = href.replace("#", "");
            const isActive = active === id;
            return (
              <a
                key={label}
                href={href}
                style={{
                  padding: "6px 14px",
                  borderRadius: "6px",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: isActive ? "#00D4FF" : "#94a3b8",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                  background: isActive
                    ? "rgba(0, 212, 255, 0.1)"
                    : "transparent",
                  border: isActive
                    ? "1px solid rgba(0, 212, 255, 0.3)"
                    : "1px solid transparent",
                }}
              >
                {label}
              </a>
            );
          })}
          <a
            href="#ask-pratik"
            style={{
              padding: "6px 16px",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: 600,
              background: "linear-gradient(135deg, #00D4FF, #8B5CF6)",
              color: "#0A0F1E",
              textDecoration: "none",
              transition: "all 0.3s ease",
            }}
          >
            Ask Pratik AI ✦
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "1px solid rgba(0, 212, 255, 0.3)",
            color: "#00D4FF",
            borderRadius: "6px",
            padding: "6px",
            cursor: "pointer",
            display: "none",
          }}
          className="show-mobile"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(10, 15, 30, 0.98)",
            borderBottom: "1px solid rgba(0, 212, 255, 0.15)",
            padding: "16px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {navItems.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                padding: "10px 14px",
                borderRadius: "8px",
                fontSize: "15px",
                color: "#94a3b8",
                textDecoration: "none",
                border: "1px solid rgba(0, 212, 255, 0.1)",
              }}
            >
              {label}
            </a>
          ))}
          <a
            href="#ask-pratik"
            onClick={() => setMenuOpen(false)}
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: 600,
              background: "linear-gradient(135deg, #00D4FF, #8B5CF6)",
              color: "#0A0F1E",
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            Ask Pratik AI ✦
          </a>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .hidden-mobile { display: flex !important; } .show-mobile { display: none !important; } }
        @media (max-width: 767px) { .hidden-mobile { display: none !important; } .show-mobile { display: flex !important; } }
      `}</style>
    </nav>
  );
}
