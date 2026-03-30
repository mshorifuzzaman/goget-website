import React, { useEffect } from 'react';
import { useState } from "react";

export default function Indigenous() {
  React.useEffect(() => {
    document.title = "Bookkeeping & Accounting for Indigenous Businesses in Saskatchewan | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Culturally aware bookkeeping, payroll, and tax services for Indigenous-owned businesses and organizations in Saskatchewan. Respectful, accurate, and local.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Bookkeeping & Accounting for Indigenous Businesses in Saskatchewan | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Culturally aware bookkeeping, payroll, and tax services for Indigenous-owned businesses and organizations in Saskatchewan. Respectful, accurate, and local.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Bookkeeping for Indigenous Businesses";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Specialized bookkeeping and tax compliance services for Indigenous-owned businesses and organizations.";
  }, []);

  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [leadEmail, setLeadEmail] = useState("");
  const [leadDone, setLeadDone] = useState(false);

  const painPoints = [
    { icon: "🤝", title: "You Need an Advisor You Can Trust", desc: "Many Indigenous entrepreneurs have been burned by advisors who didn't understand their situation. At Go-Get, you get the same advisor, every single time. We build a real relationship — not a transaction." },
    { icon: "📜", title: "Section 87 Tax Exemptions", desc: "Income earned on reserve may be exempt from federal and provincial tax. But the rules are complex and most accountants don't understand them. We do." },
    { icon: "🏦", title: "Barriers to Financing", desc: "36% of Indigenous businesses have no bank lending relationship. We help you get your books in order — the foundation for any loan application, grant, or credit line." },
    { icon: "📊", title: "Grant & NACCA Loan Tracking", desc: "Managing government grants, NACCA loans, and AFOA reporting requires precise bookkeeping. We track every dollar so you stay compliant and keep your funding." },
    { icon: "📁", title: "Years of Unfiled Returns", desc: "Fear of CRA penalties has kept many Indigenous business owners from filing for years. We handle catch-up filings with compassion — no judgment, no lecture." },
    { icon: "🌎", title: "Remote & Rural Service Gaps", desc: "Many First Nations communities don't have access to local financial professionals. We serve clients across all of Saskatchewan — in person, by phone, or via WhatsApp." },
  ];

  const faqs = [
    { q: "Does Section 87 of the Indian Act exempt my business income?", a: "It depends on where your business income is earned and where you reside. Section 87 exemptions are complex and situation-specific. We assess your exact circumstances and ensure you're only paying tax you legally owe." },
    { q: "I haven't filed taxes in 3–4 years. Is it too late?", a: "Absolutely not. We handle catch-up bookkeeping and tax filing regularly. The sooner you address it, the better — CRA's Voluntary Disclosure Program can significantly reduce penalties for proactive filing." },
    { q: "Can you help with band-governed business accounting?", a: "Yes. We understand the unique structure of band-operated businesses, including band council resolutions, government transfer payments, and community-owned enterprises." },
    { q: "I received a NACCA loan — how do I track and report it?", a: "NACCA loans come with specific reporting obligations. We set up your bookkeeping to track every dollar properly, keeping you in good standing for future funding." },
    { q: "Do I need to incorporate?", a: "Not necessarily. For some Indigenous entrepreneurs, operating as a sole proprietor with Section 87 protection is advantageous. For others, incorporation provides better tax planning. We run the numbers and give you an honest recommendation." },
  ];

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: "#0D2137" }}>
      {/* TOP BAR */}
      <div style={{ background: "linear-gradient(90deg, #1a73b5, #17a2b8)", padding: "10px 0", textAlign: "center" }}>
        <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>
          📞 +1 (306) 227-5905 &nbsp;|&nbsp;
          <a href="/" style={{ color: "#F5C842", textDecoration: "none", fontWeight: 700 }}>← Back to Home</a>
        </span>
      </div>
      {/* $149 Promo Banner */}
      


      {/* HERO */}
      <section style={{ background: "url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&q=80&fit=crop) center/cover no-repeat", padding: "80px 24px 70px", textAlign: "center" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 20, 35, 0.70)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "820px", margin: "0 auto" }}>
          
          <div style={{ background: "rgba(245,200,66,0.15)", display: "inline-block", borderRadius: "50px", padding: "6px 18px", marginBottom: "20px" }}>
            <span style={{ color: "#F5C842", fontSize: "12px", fontWeight: 700 }}>CULTURALLY SAFE · RELATIONSHIP FIRST · YOUR TIMELINE</span>
          </div>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 50px)", fontWeight: 900, color: "#fff", lineHeight: 1.2, marginBottom: "18px" }}>
            Financial Services for First Nations & Métis Business Owners in Saskatchewan
          </h1>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "18px", maxWidth: "680px", margin: "0 auto 32px", lineHeight: 1.7 }}>
            We are here to help you grow — with respect, patience, and real expertise. Same advisor, every time. No judgment. Your story stays with us.
          </p>
              <div style={{ marginTop: "8px" }}>
                <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                  <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
                </a>
              </div>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contact" style={{ background: "#F5C842", color: "#0D2137", padding: "16px 36px", borderRadius: "10px", fontSize: "16px", fontWeight: 800, textDecoration: "none" }}>
              Talk to Our Team →
            </a>
            <a href="tel:+13062275905" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "16px 36px", borderRadius: "10px", fontSize: "16px", fontWeight: 700, textDecoration: "none", border: "2px solid rgba(255,255,255,0.4)" }}>
              📞 Call Now
            </a>
          </div>
          <div style={{ marginTop: "32px", background: "rgba(0,0,0,0.2)", display: "inline-block", borderRadius: "8px", padding: "10px 20px" }}>
            <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "13px" }}>📊 ~7,700 Indigenous-owned businesses in SK · 5th fastest growing segment in Canada · $153.5M in SK Indigenous funding (2025–26)</span>
          </div>
        </div>
      
      </div></section>

      {/* OUR COMMITMENT */}
      <section style={{ padding: "70px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ background: "#e8f5e9", color: "#2d6a1a", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>OUR COMMITMENT TO YOU</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 900, marginTop: "16px", color: "#0d2137" }}>
              Financial Services Built on Relationship, Not Transactions
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px" }}>
            {[
              { icon: "👤", title: "Same Advisor, Always", desc: "No being passed around. Your advisor learns your situation and stays with you." },
              { icon: "🚫", title: "Zero Judgment", desc: "Behind on taxes? Never filed? We start where you are. No lectures, no shame." },
              { icon: "📱", title: "Your Way to Connect", desc: "Phone, WhatsApp, in person, or video call. We meet you where you're comfortable." },
              { icon: "💳", title: "Flexible Payments", desc: "We understand cash flow challenges. Payment plans are available." },
              { icon: "🏘️", title: "Community Presence", desc: "We come to you. Available for community workshops and on-site visits." },
              { icon: "🕐", title: "Your Timeline", desc: "We work at your pace. Financial wellbeing is a journey, not a deadline." },
            ].map((c) => (
              <div key={c.title} style={{ background: "#f1f8e9", borderRadius: "14px", padding: "26px 22px", border: "2px solid #c8e6c9" }}>
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>{c.icon}</div>
                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#0d2137", marginBottom: "8px" }}>{c.title}</h3>
                <p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.6 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section style={{ padding: "70px 24px", background: "#F9FAFB" }}>
        <div style={{ maxWidth: "1050px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ background: "#fff3e0", color: "#e65100", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>WE UNDERSTAND YOUR CHALLENGES</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 900, marginTop: "16px", color: "#0d2137" }}>
              The Real Barriers Indigenous Entrepreneurs Face
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
            {painPoints.map((p) => (
              <div key={p.title} style={{ background: "#fff", borderRadius: "14px", padding: "26px 22px", border: "2px solid #E5E7EB", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>{p.icon}</div>
                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#0d2137", marginBottom: "8px" }}>{p.title}</h3>
                <p style={{ color: "#666", fontSize: "14px", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "70px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: 900, color: "#0d2137" }}>Services for Indigenous Business Owners</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "14px" }}>
            {[
              "T1 personal tax filing (including Section 87 analysis)",
              "T2 corporate tax return for Indigenous businesses",
              "Bookkeeping & payroll",
              "Incorporation & CRA account setup",
              "GST/PST registration and filing",
              "Catch-up bookkeeping (no judgment — we start from where you are)",
              "NACCA loan tracking and reporting",
              "Grant income bookkeeping and compliance",
              "Band-governed enterprise accounting",
              "CRA audit representation",
              "Business startup guidance for new entrepreneurs",
              "Affordable payment plans available",
            ].map((s) => (
              <div key={s} style={{ background: "#f1f8e9", borderRadius: "10px", padding: "14px 18px", display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ color: "#2d6a1a", fontWeight: 900, fontSize: "18px" }}>✓</span>
                <span style={{ color: "#1F2937", fontSize: "14px", fontWeight: 500 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD MAGNET */}
      <section style={{ padding: "60px 24px", background: "linear-gradient(135deg, #F5C842, #f5a623)" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
          
          <h2 style={{ fontSize: "26px", fontWeight: 900, color: "#0D2137", marginBottom: "10px" }}>
            Free Guide: Starting a Business as a First Nations or Métis Entrepreneur in Saskatchewan
          </h2>
          <p style={{ color: "#1F2937", fontSize: "15px", marginBottom: "24px" }}>Covers incorporation vs. sole proprietor, Section 87, NACCA loans, and CRA registration — in plain language.</p>
          {!leadDone ? (
            <form onSubmit={e => { e.preventDefault(); setLeadDone(true); }} style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
              <input type="email" placeholder="Your email address" value={leadEmail} onChange={e => setLeadEmail(e.target.value)} required
                style={{ padding: "14px 18px", borderRadius: "10px", border: "none", fontSize: "14px", minWidth: "260px", outline: "none" }} />
              <button type="submit" style={{ background: "#0d2137", color: "#F5C842", padding: "14px 24px", borderRadius: "10px", fontWeight: 800, fontSize: "14px", border: "none", cursor: "pointer" }}>Download Free →</button>
            </form>
          ) : (
            <div style={{ background: "#0d2137", color: "#F5C842", padding: "18px 28px", borderRadius: "12px", fontWeight: 700, fontSize: "16px" }}>✅ Check your email! Your guide is on its way.</div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "70px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: 900, color: "#0d2137" }}>Your Questions, Answered Honestly</h2>
          </div>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderRadius: "12px", marginBottom: "12px", overflow: "hidden", border: "2px solid #e8f5e9" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ width: "100%", padding: "18px 22px", background: openFaq === i ? "#2d6a1a" : "#fff", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: "15px", color: openFaq === i ? "#fff" : "#0d2137", textAlign: "left" }}>{f.q}</span>
                <span style={{ color: openFaq === i ? "#F5C842" : "#2d6a1a", fontWeight: 900, fontSize: "20px", flexShrink: 0 }}>{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && (
                <div style={{ padding: "18px 22px", background: "#f1f8e9" }}>
                  <p style={{ color: "#6B7280", fontSize: "15px", lineHeight: 1.7, margin: 0 }}>{f.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "70px 24px", background: "linear-gradient(135deg, #f1f8e9, #e8f5e9)" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: 900, color: "#0d2137" }}>Let's Have a Conversation</h2>
            <p style={{ color: "#666", fontSize: "16px", marginTop: "10px" }}>No forms to navigate. No runaround. A real advisor will reach out, listen first, and help second.</p>
          </div>
          {!sent ? (
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ background: "#fff", borderRadius: "18px", padding: "36px 32px", boxShadow: "0 8px 28px rgba(0,0,0,0.09)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 700, color: "#374151", marginBottom: "5px" }}>Name *</label>
                  <input required value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} placeholder="Your name"
                    style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", boxSizing: "border-box", outline: "none" }} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 700, color: "#374151", marginBottom: "5px" }}>Email or Phone *</label>
                  <input required value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} placeholder="email or phone number"
                    style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", boxSizing: "border-box", outline: "none" }} />
                </div>
              </div>
              <div style={{ marginBottom: "22px" }}>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 700, color: "#374151", marginBottom: "5px" }}>How can we help you?</label>
                <textarea value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} rows={4} placeholder="Tell us a bit about your business or what you need help with. We listen first."
                  style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", boxSizing: "border-box", resize: "vertical", outline: "none" }} />
              </div>
              <button type="submit" style={{ width: "100%", background: "linear-gradient(135deg, #2d6a1a, #4a8a30)", color: "#fff", padding: "16px", borderRadius: "10px", fontSize: "16px", fontWeight: 800, border: "none", cursor: "pointer" }}>
                Send Message →
              </button>
              <p style={{ textAlign: "center", color: "#6B7280", fontSize: "12px", marginTop: "10px" }}>📞 Prefer to call? +1 (306) 227-5905 · We also respond on WhatsApp.</p>
            </form>
          ) : (
            <div style={{ background: "#fff", borderRadius: "18px", padding: "50px 40px", textAlign: "center", boxShadow: "0 8px 28px rgba(0,0,0,0.09)" }}>
              
              <h3 style={{ fontSize: "24px", fontWeight: 900, color: "#0d2137", marginBottom: "10px" }}>Thank You</h3>
              <p style={{ color: "#666", fontSize: "15px" }}>A Go-Get advisor will reach out to you within 2 business hours. We look forward to meeting you.</p>
              <p style={{ color: "#2d6a1a", fontWeight: 700, marginTop: "14px" }}>📞 Or call us now: +1 (306) 227-5905</p>
            </div>
          )}
        </div>
      </section>

      
      {/* ── RELATED PAGES ── */}
      <section style={{ padding: "44px 24px", background: "#EFF6FF" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <h3 style={{ textAlign: "center", fontSize: "18px", fontWeight: 900, color: "#0d2137", marginBottom: "20px" }}>You Might Also Be Looking For</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
            
            <a href="/services" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>📋</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Full service list</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Band/corporation setup</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/pricing" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💰</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Transparent pricing</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/addons" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>➕</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Add-Ons</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Payroll & vCFO</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/about" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>👥</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Meet the Team</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Multilingual CPAs</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/offer149" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🔥</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>$149 Offer</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Self-employed · SK only</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <div style={{ background:"#0a1929", padding:"14px 24px", textAlign:"center", borderTop:"1px solid rgba(255,255,255,0.08)" }}>
        <p style={{ color:"rgba(255,255,255,0.4)", fontSize:"11px", margin:"0 0 8px" }}>Follow us:</p>
        <div style={{ display:"flex", justifyContent:"center", gap:"10px", flexWrap:"wrap" }}>
          {[{label:"Facebook",icon:"f",href:"https://www.facebook.com/gogetinc",color:"#1877f2"},{label:"Instagram",icon:"IG",href:"https://www.instagram.com/gogetinc",color:"#e1306c"},{label:"X",icon:"𝕏",href:"https://x.com/gogetinc",color:"#fff"},{label:"LinkedIn",icon:"in",href:"https://www.linkedin.com/company/go-get-inc",color:"#0a66c2"},{label:"TikTok",icon:"♪",href:"https://www.tiktok.com/@gogetinc",color:"#fff"}].map(s=>(
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label}
              style={{ background:"rgba(255,255,255,0.08)", borderRadius:"8px", width:"34px", height:"34px", display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:"12px", fontWeight:900, textDecoration:"none", color:s.color, border:"1px solid rgba(255,255,255,0.12)" }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.18)"}
              onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.08)"}>{s.icon}</a>
          ))}
        </div>
      </div>
<footer style={{ background: "#0a1628", padding: "24px", textAlign: "center", color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>
        © 2026 GO-GET Inc. | Saskatoon & Regina, Saskatchewan | +1 (306) 227-5905 | Info@Go-Get.ca
      </footer>
    </div>
  );
}
