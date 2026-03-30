import { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import ReactMarkdown from "react-markdown";

const DARK = "#0d2137";
const BLUE = "#1a73b5";
const GOLD = "#f5c842";

export default function AgentChat() {
  const [conversation, setConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [starting, setStarting] = useState(true);
  const bottomRef = useRef(null);

  useEffect(() => {
    const init = async () => {
      const conv = await base44.agents.createConversation({
        agent_name: "GoGetWebsiteImprover",
        metadata: { name: "GoGet Website Session" }
      });
      setConversation(conv);
      setMessages(conv.messages || []);
      setStarting(false);
    };
    init();
  }, []);

  useEffect(() => {
    if (!conversation?.id) return;
    const unsub = base44.agents.subscribeToConversation(conversation.id, (data) => {
      setMessages(data.messages || []);
      setLoading(false);
    });
    return unsub;
  }, [conversation?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading || !conversation) return;
    const text = input.trim();
    setInput("");
    setLoading(true);
    await base44.agents.addMessage(conversation, { role: "user", content: text });
  };

  if (starting) return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#F9FAFB" }}>
      <div style={{ textAlign: "center", color: "#6B7280" }}>
        <div style={{ fontSize: "40px", marginBottom: "12px" }}>🤖</div>
        <p>Starting GoGet Website Improver...</p>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", display: "flex", flexDirection: "column", height: "100vh", background: "#F9FAFB" }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${DARK}, #1a3a5c)`, padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ background: "linear-gradient(135deg, #1a73b5, #17a2b8)", borderRadius: "10px", width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>🤖</div>
          <div>
            <div style={{ color: "#fff", fontWeight: 900, fontSize: "15px" }}>GoGet Website Improver</div>
            <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "11px" }}>AI Agent · Blog & Content Assistant</div>
          </div>
        </div>
        <a href="/" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none", fontSize: "13px", fontWeight: 600 }}>← Back to site</a>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 16px", display: "flex", flexDirection: "column", gap: "16px", maxWidth: "820px", width: "100%", margin: "0 auto", boxSizing: "border-box" }}>
        {messages.length === 0 && !loading && (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "#6B7280" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>🤖</div>
            <h2 style={{ color: DARK, fontWeight: 900, fontSize: "20px", marginBottom: "8px" }}>GoGet Website Improver</h2>
            <p style={{ fontSize: "14px", lineHeight: 1.6, maxWidth: "480px", margin: "0 auto" }}>I can help you create blog posts, improve existing content, review leads, and optimize your Go-Get website. What would you like to work on?</p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center", marginTop: "20px" }}>
              {["Write a new blog post about GST/PST in Saskatchewan", "Review and improve my existing blog posts", "What blog topics should I cover next?"].map(s => (
                <button key={s} onClick={() => { setInput(s); }}
                  style={{ background: "#fff", border: "2px solid #E5E7EB", borderRadius: "50px", padding: "8px 16px", fontSize: "12px", fontWeight: 600, color: BLUE, cursor: "pointer" }}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, i) => {
          const isUser = msg.role === "user";
          return (
            <div key={i} style={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", gap: "10px", alignItems: "flex-start" }}>
              {!isUser && (
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "linear-gradient(135deg,#1a73b5,#17a2b8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0, marginTop: "2px" }}>🤖</div>
              )}
              <div style={{ maxWidth: "78%", background: isUser ? DARK : "#fff", color: isUser ? "#fff" : "#333", borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px", padding: "12px 16px", fontSize: "14px", lineHeight: 1.65, boxShadow: "0 2px 8px rgba(0,0,0,0.07)", border: isUser ? "none" : "2px solid #E5E7EB" }}>
                {isUser ? msg.content : (
                  <ReactMarkdown
                    components={{
                      p: ({ children }) => <p style={{ margin: "4px 0" }}>{children}</p>,
                      h2: ({ children }) => <h2 style={{ fontSize: "17px", fontWeight: 900, color: DARK, margin: "16px 0 8px" }}>{children}</h2>,
                      h3: ({ children }) => <h3 style={{ fontSize: "15px", fontWeight: 800, color: BLUE, margin: "12px 0 6px" }}>{children}</h3>,
                      ul: ({ children }) => <ul style={{ paddingLeft: "20px", margin: "6px 0" }}>{children}</ul>,
                      li: ({ children }) => <li style={{ marginBottom: "4px" }}>{children}</li>,
                      code: ({ children }) => <code style={{ background: "#f0f4ff", color: BLUE, padding: "2px 6px", borderRadius: "4px", fontSize: "12px" }}>{children}</code>,
                      pre: ({ children }) => <pre style={{ background: "#f0f4ff", borderRadius: "8px", padding: "12px", overflow: "auto", fontSize: "12px" }}>{children}</pre>,
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "linear-gradient(135deg,#1a73b5,#17a2b8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0 }}>🤖</div>
            <div style={{ background: "#fff", border: "2px solid #E5E7EB", borderRadius: "18px 18px 18px 4px", padding: "14px 18px" }}>
              <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
                {[0, 1, 2].map(i => <div key={i} style={{ width: "8px", height: "8px", borderRadius: "50%", background: BLUE, opacity: 0.4, animation: `pulse 1.2s ${i * 0.2}s infinite` }} />)}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ background: "#fff", borderTop: "2px solid #E5E7EB", padding: "16px 20px", flexShrink: 0 }}>
        <form onSubmit={sendMessage} style={{ display: "flex", gap: "10px", maxWidth: "820px", margin: "0 auto" }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask me to write a blog post, review content, or suggest improvements..."
            disabled={loading}
            style={{ flex: 1, padding: "12px 18px", borderRadius: "50px", border: "2px solid #E5E7EB", fontSize: "14px", outline: "none", background: loading ? "#f8f8f8" : "#fff" }}
            onFocus={e => e.target.style.border = `2px solid ${BLUE}`}
            onBlur={e => e.target.style.border = "2px solid #E5E7EB"}
          />
          <button type="submit" disabled={loading || !input.trim()}
            style={{ background: `linear-gradient(135deg, ${BLUE}, #17a2b8)`, color: "#fff", border: "none", borderRadius: "50px", padding: "12px 24px", fontWeight: 800, fontSize: "14px", cursor: loading || !input.trim() ? "not-allowed" : "pointer", opacity: loading || !input.trim() ? 0.5 : 1 }}>
            Send
          </button>
        </form>
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:0.3;transform:scale(0.8)} 50%{opacity:1;transform:scale(1)} }`}</style>
    </div>
  );
}