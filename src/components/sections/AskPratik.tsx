"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, RotateCcw } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED = [
  "Tell me about Pratik",
  "What is HarvestSense?",
  "Which technologies does Pratik know?",
  "What is the Agentic RAG project?",
  "What are Pratik's career goals?",
  "Show me Pratik's best projects",
];

export default function AskPratik() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hey! I'm **Ask Pratik AI** 🤖 — your intelligent guide to Pratik's portfolio. Ask me anything about his projects, skills, experience, or career goals!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", content: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.message || "Sorry, I couldn't process that." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Oops! Something went wrong. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const resetChat = () => {
    setMessages([{
      role: "assistant",
      content: "Hey! I'm **Ask Pratik AI** 🤖 — your intelligent guide to Pratik's portfolio. Ask me anything about his projects, skills, experience, or career goals!",
    }]);
  };

  const renderMessage = (content: string) => {
    // Simple markdown-like rendering
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code style="background:rgba(0,212,255,0.1);padding:2px 6px;border-radius:4px;font-family:JetBrains Mono,monospace;font-size:12px;color:#00D4FF">$1</code>')
      .replace(/\n/g, '<br/>');
  };

  return (
    <section
      id="ask-pratik"
      style={{
        padding: "100px 0",
        background: "linear-gradient(180deg, #0A0F1E 0%, #0a0d1a 50%, #0A0F1E 100%)",
      }}
    >
      <div className="section-container">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div
            className="badge"
            style={{
              background: "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(139,92,246,0.15))",
              border: "1px solid rgba(0,212,255,0.3)",
              color: "#00D4FF",
              marginBottom: "16px",
              fontSize: "13px",
            }}
          >
            <Sparkles size={14} /> AI-Powered · Gemini
          </div>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, marginBottom: "16px" }}>
            Ask <span className="gradient-text">Pratik AI</span> ✦
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "16px", maxWidth: "500px", margin: "0 auto" }}>
            An AI chatbot trained on Pratik&apos;s resume, projects, and skills. Ask anything!
          </p>
        </div>

        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {/* Chat window */}
          <div
            className="glass-card"
            style={{
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              height: "560px",
            }}
          >
            {/* Chat header */}
            <div
              style={{
                padding: "16px 20px",
                borderBottom: "1px solid rgba(0,212,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "rgba(0,0,0,0.2)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    background: "linear-gradient(135deg, #00D4FF, #8B5CF6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 0 15px rgba(0,212,255,0.4)",
                  }}
                >
                  <Bot size={18} color="#0A0F1E" />
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 700 }}>Ask Pratik AI</div>
                  <div style={{ fontSize: "11px", color: "#06FFA5", display: "flex", alignItems: "center", gap: "4px" }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#06FFA5", display: "inline-block" }} />
                    Online · Gemini Powered
                  </div>
                </div>
              </div>
              <button
                onClick={resetChat}
                title="Reset conversation"
                style={{
                  background: "none",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#94a3b8",
                  borderRadius: "6px",
                  padding: "6px",
                  cursor: "pointer",
                  display: "flex",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#00D4FF";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.3)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#94a3b8";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                }}
              >
                <RotateCcw size={14} />
              </button>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "10px",
                    justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  {msg.role === "assistant" && (
                    <div
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "8px",
                        background: "linear-gradient(135deg, #00D4FF, #8B5CF6)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: "2px",
                      }}
                    >
                      <Bot size={14} color="#0A0F1E" />
                    </div>
                  )}
                  <div
                    style={{
                      maxWidth: "75%",
                      padding: "12px 16px",
                      borderRadius: msg.role === "user" ? "16px 4px 16px 16px" : "4px 16px 16px 16px",
                      background: msg.role === "user"
                        ? "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(139,92,246,0.2))"
                        : "rgba(255,255,255,0.04)",
                      border: msg.role === "user"
                        ? "1px solid rgba(0,212,255,0.3)"
                        : "1px solid rgba(255,255,255,0.06)",
                      fontSize: "14px",
                      lineHeight: 1.6,
                      color: "#e2e8f0",
                    }}
                    dangerouslySetInnerHTML={{ __html: renderMessage(msg.content) }}
                  />
                  {msg.role === "user" && (
                    <div
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "8px",
                        background: "rgba(255,255,255,0.1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: "2px",
                      }}
                    >
                      <User size={14} color="#94a3b8" />
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div style={{ display: "flex", gap: "10px" }}>
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "8px",
                      background: "linear-gradient(135deg, #00D4FF, #8B5CF6)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Bot size={14} color="#0A0F1E" />
                  </div>
                  <div
                    style={{
                      padding: "12px 16px",
                      borderRadius: "4px 16px 16px 16px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      display: "flex",
                      gap: "4px",
                      alignItems: "center",
                    }}
                  >
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          background: "#00D4FF",
                          animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested questions */}
            {messages.length <= 1 && (
              <div
                style={{
                  padding: "12px 20px",
                  borderTop: "1px solid rgba(0,212,255,0.08)",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px",
                }}
              >
                {SUGGESTED.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    style={{
                      padding: "5px 12px",
                      borderRadius: "100px",
                      fontSize: "12px",
                      background: "rgba(0,212,255,0.06)",
                      border: "1px solid rgba(0,212,255,0.2)",
                      color: "#94a3b8",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#00D4FF";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.5)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#94a3b8";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.2)";
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div
              style={{
                padding: "16px 20px",
                borderTop: "1px solid rgba(0,212,255,0.1)",
                display: "flex",
                gap: "10px",
                alignItems: "flex-end",
                background: "rgba(0,0,0,0.2)",
              }}
            >
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about Pratik's projects, skills, or experience..."
                rows={1}
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(0,212,255,0.2)",
                  borderRadius: "10px",
                  padding: "10px 14px",
                  color: "#e2e8f0",
                  fontSize: "14px",
                  resize: "none",
                  outline: "none",
                  fontFamily: "inherit",
                  lineHeight: 1.5,
                  maxHeight: "100px",
                  overflowY: "auto",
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
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || loading}
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "10px",
                  background: input.trim() && !loading
                    ? "linear-gradient(135deg, #00D4FF, #8B5CF6)"
                    : "rgba(255,255,255,0.05)",
                  border: "none",
                  color: input.trim() && !loading ? "#0A0F1E" : "#475569",
                  cursor: input.trim() && !loading ? "pointer" : "not-allowed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.3s ease",
                }}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.5; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
