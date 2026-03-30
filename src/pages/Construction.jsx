import React, { useEffect } from 'react';
import { useState } from "react";

const SECTOR = {
  icon: "🏗️",
  title: "Construction",
  subtitle: "Bookkeeping & Tax for Construction Companies in Saskatchewan",
  tagline: "SK leads Canada in construction growth — is your financial house built as strong as your work?",
  heroColor: "linear-gradient(135deg, #1a3a1a 0%, #2d6a2d 60%, #3a8a3a 100%)",
  accentColor: "#2d6a2d",
  stat: "$8.2B construction industry in SK · 15,000+ businesses · 45% fail due to poor accounting",
  painPoints: [
    { icon: "💸", title: "Cash Flow Nightmares", desc: "You pay workers and buy materials upfront, but the cheque from the client arrives 60–90 days later. We help you track, project, and survive the gap." },
    { icon: "📋", title: "Job Costing Chaos", desc: "Are you actually making money on each project? Most contractors don't know. We set up job-by-job cost tracking so you always know your real margins." },
    { icon: "⚠️", title: "CRA Contractor Risk", desc: "Paying workers 'under the table' or misclassifying employees as contractors is one of the top CRA audit triggers. We classify correctly and protect you." },
    { icon: "🧾", title: "GST on Progress Billings", desc: "When do you charge GST? When do you remit? Most contractors get this wrong. We handle every billing correctly." },
    { icon: "🔧", title: "Missed CCA Deductions", desc: "Your equipment, tools, and vehicles are worth thousands in tax deductions. Most contractors under-claim by $2,000–$8,000/year." },
    { icon: "👷", title: "Subcontractor T4As", desc: "Paid any subcontractors over $500 this year? CRA requires T4As — and they're cracking down hard. We handle all of it." },
  ],
  services: [
    "Job costing & project-based bookkeeping",
    "GST/PST filing on construction services and materials",
    "Subcontractor T4A filing",
    "Equipment CCA optimization",
    "Payroll for seasonal and full-time workers",
    "ROE and EI insurable hours tracking",
    "T2 corporate tax return",
    "CRA contractor vs. employee classification guidance",
    "Incorporation for sole proprietors ready to incorporate",
    "Year-round CRA audit support",
  ],
  pricing: { plan: "Pro", price: "$999/mo", extra: "+ Payroll $150 + GST filing $75" },
  faq: [
    { q: "Do I need to charge GST on all my construction invoices?", a: "Generally yes, if your annual revenue exceeds $30,000. There are specific rules for holdbacks and progress billings. We make sure you're charging correctly and remitting on time." },
    { q: "What's the difference between a T4 and a T4A for my subcontractors?", a: "T4s are for employees on payroll. T4As are for self-employed subcontractors you pay over $500/year. CRA is actively auditing construction companies for missing T4As." },
    { q: "Can I deduct my truck and tools?", a: "Absolutely — and most contractors under-claim these. We maximize your CCA claims on vehicles, equipment, tools, and home office if applicable." },
    { q: "I'm a sole proprietor — should I incorporate?", a: "It depends on your income level. Generally, once you're earning $80K+ in net profit, incorporation saves significant tax. We'll run the numbers for you for free." },
    { q: "I'm behind on 2 years of bookkeeping — can you help?", a: "Yes, catch-up bookkeeping is a specialty. No judgment. We'll get your books current, file any outstanding returns, and set you up properly going forward." },
  ],
  caseStudy: { client: "Sky Motors (Automotive Business)", result: "Disorganized records → organized financial data, centralized accounting system, clear profitability insights. Saved time and improved decision-making." },
};

function SectorPage({ sector }) {
  React.useEffect(() => {
    document.title = "Construction Bookkeeping & Accounting Services | Go-Get Saskatchewan";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Bookkeeping, payroll, and tax services for Saskatchewan construction companies. Job costing, subcontractor payments, and CRA compliance — handled for you.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Construction Bookkeeping & Accounting Services | Go-Get Saskatchewan";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Bookkeeping, payroll, and tax services for Saskatchewan construction companies. Job costing, subcontractor payments, and CRA compliance — handled for you.";
  }, []);

  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [leadEmail, setLeadEmail] = useState("");
  const [leadDone, setLeadDone] = useState(false);

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: "#0D2137" }}>

      {/* TOP BAR */}
      <div style={{ background: "linear-gradient(90deg, #1a73b5, #17a2b8)", padding: "10px 0", textAlign: "center" }}>
        <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>
          📞 +1 (306) 227-5905 &nbsp;|&nbsp;
          <a href="/" style={{ color: "#F5C842", textDecoration: "none", fontWeight: 700 }}>← Back to Home</a>
          &nbsp;|&nbsp;
          <a href="/pricing" style={{ color: "#F5C842", textDecoration: "none", fontWeight: 700 }}>Pricing</a>
        </span>
      </div>
      {/* $149 Promo Banner */}
      


      {/* HERO */}
      <section style={{ background: sector.heroColor, padding: "80px 24px 70px", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ fontSize: "56px", marginBottom: "16px" }}>{sector.icon}</div>
          <div style={{ background: "rgba(255,255,255,0.12)", display: "inline-block", borderRadius: "50px", padding: "6px 18px", marginBottom: "18px" }}>
            <span style={{ color: "#F5C842", fontSize: "12px", fontWeight: 700 }}>📍 SERVING SASKATOON, REGINA & ALL OF SASKATCHEWAN</span>
          </div>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginBottom: "16px", lineHeight: 1.2 }}>{sector.subtitle}</h1>
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", marginBottom: "32px", lineHeight: 1.6 }}>{sector.tagline}</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contact" style={{ background: "#F5C842", color: "#0D2137", padding: "16px 36px", borderRadius: "10px", fontSize: "16px", fontWeight: 800, textDecoration: "none" }}>
              Book Free Consultation →
            </a>
            <a href="#lead" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "16px 36px", borderRadius: "10px", fontSize: "16px", fontWeight: 700, textDecoration: "none", border: "2px solid rgba(255,255,255,0.4)" }}>
              Free Tax Guide ↓
            </a>
          </div>
              <div style={{ marginTop: "8px" }}>
                <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                  <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
                </a>
              </div>
          <div style={{ marginTop: "32px", background: "rgba(0,0,0,0.2)", display: "inline-block", borderRadius: "8px", padding: "10px 20px" }}>
            <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px" }}>📊 {sector.stat}</span>
          </div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section style={{ padding: "80px 24px", background: "url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=80&fit=crop) center/cover no-repeat" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 32, 0.70)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "1050px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <span style={{ background: "#fff3e0", color: "#e65100", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>THE CHALLENGES YOU FACE</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 900, marginTop: "16px", color: "#0d2137" }}>
              We Know {sector.title} Businesses Inside Out
            </h2>
            <p style={{ color: "#666", fontSize: "16px", maxWidth: "560px", margin: "12px auto 0" }}>Sound familiar? You're not alone — and every one of these is fixable.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
            {sector.painPoints.map((p) => (
              <div key={p.title} style={{ background: "#fff9f0", borderRadius: "14px", padding: "26px 22px", border: "2px solid #ffe0b2" }}>
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>{p.icon}</div>
                <h3 style={{ fontSize: "17px", fontWeight: 800, color: "#0d2137", marginBottom: "10px" }}>{p.title}</h3>
                <p style={{ color: "#666", fontSize: "14px", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      
      </div></section>

      {/* SERVICES */}
      <section style={{ padding: "70px 24px", background: "linear-gradient(135deg, #F9FAFB, #EFF6FF)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>WHAT WE DO FOR {sector.title.toUpperCase()}</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 900, marginTop: "16px", color: "#0d2137" }}>
              Complete Financial Services for {sector.title} Businesses
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "14px" }}>
            {sector.services.map((s) => (
              <div key={s} style={{ background: "#fff", borderRadius: "10px", padding: "14px 18px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                <span style={{ color: "#17a2b8", fontWeight: 900, fontSize: "18px" }}>✓</span>
                <span style={{ color: "#1F2937", fontSize: "14px", fontWeight: 500 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING CALLOUT */}
      <section style={{ padding: "60px 24px", background: "#0d2137" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#F5C842", marginBottom: "12px" }}>
            Most {sector.title} Businesses Start on the {sector.pricing.plan} Plan
          </h2>
          <div style={{ fontSize: "48px", fontWeight: 900, color: "#fff", margin: "16px 0 8px" }}>{sector.pricing.price}</div>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "16px", marginBottom: "28px" }}>{sector.pricing.extra}</div>
          <a href="/pricing" style={{ background: "#F5C842", color: "#0D2137", padding: "16px 36px", borderRadius: "10px", fontSize: "16px", fontWeight: 800, textDecoration: "none" }}>
            View Full Pricing →
          </a>
          <div style={{ marginTop: "20px" }}>
            <a href="#contact" style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", textDecoration: "none" }}>Or book a free consultation to get a custom quote</a>
          </div>
        </div>
      </section>

      {/* LEAD MAGNET */}
      <section id="lead" style={{ padding: "60px 24px", background: "linear-gradient(135deg, #F5C842, #f5a623)" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
          
          <h2 style={{ fontSize: "26px", fontWeight: 900, color: "#0D2137", marginBottom: "10px" }}>
            Free: Saskatchewan {sector.title} Tax Deduction Checklist
          </h2>
          <p style={{ color: "#1F2937", fontSize: "15px", marginBottom: "24px", lineHeight: 1.6 }}>
            Every deduction SK {sector.title.toLowerCase()} businesses can claim — equipment, vehicles, subcontractors, home office, and more. Written in plain English.
          </p>
          {!leadDone ? (
            <form onSubmit={e => { e.preventDefault(); setLeadDone(true); }} style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
              <input type="email" placeholder="Your email address" value={leadEmail} onChange={e => setLeadEmail(e.target.value)} required
                style={{ padding: "14px 18px", borderRadius: "10px", border: "none", fontSize: "14px", minWidth: "260px", outline: "none" }} />
              <button type="submit" style={{ background: "#0d2137", color: "#F5C842", padding: "14px 24px", borderRadius: "10px", fontWeight: 800, fontSize: "14px", border: "none", cursor: "pointer" }}>Download Free →</button>
            </form>
          ) : (
            <div style={{ background: "#0d2137", color: "#F5C842", padding: "18px 28px", borderRadius: "12px", fontWeight: 700, fontSize: "16px" }}>✅ Check your email! Your checklist is on its way.</div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "70px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: 900, color: "#0d2137" }}>{sector.title} — Frequently Asked Questions</h2>
          </div>
          {sector.faq.map((f, i) => (
            <div key={i} style={{ borderRadius: "12px", marginBottom: "12px", overflow: "hidden", border: "2px solid #E5E7EB" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ width: "100%", padding: "18px 22px", background: openFaq === i ? "#1a73b5" : "#fff", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: "15px", color: openFaq === i ? "#fff" : "#0d2137", textAlign: "left" }}>{f.q}</span>
                <span style={{ color: openFaq === i ? "#F5C842" : "#1a73b5", fontWeight: 900, fontSize: "20px", flexShrink: 0 }}>{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && (
                <div style={{ padding: "18px 22px", background: "#F9FAFB" }}>
                  <p style={{ color: "#6B7280", fontSize: "15px", lineHeight: 1.7, margin: 0 }}>{f.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "70px 24px", background: "linear-gradient(135deg, #F9FAFB, #EFF6FF)" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: 900, color: "#0d2137" }}>Ready to Sort Your {sector.title} Finances?</h2>
            <p style={{ color: "#666", fontSize: "16px", marginTop: "10px" }}>Free 15-minute consultation. No obligation. Real advice from someone who knows {sector.title.toLowerCase()}.</p>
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
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 700, color: "#374151", marginBottom: "5px" }}>Email *</label>
                  <input required type="email" value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} placeholder="your@email.com"
                    style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", boxSizing: "border-box", outline: "none" }} />
                </div>
              </div>
              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 700, color: "#374151", marginBottom: "5px" }}>Phone</label>
                <input value={contactForm.phone} onChange={e => setContactForm({ ...contactForm, phone: e.target.value })} placeholder="(306) 000-0000"
                  style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", boxSizing: "border-box", outline: "none" }} />
              </div>
              <div style={{ marginBottom: "22px" }}>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 700, color: "#374151", marginBottom: "5px" }}>Tell us about your business</label>
                <textarea value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} rows={4} placeholder="Business type, current challenges, what you need..."
                  style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", boxSizing: "border-box", resize: "vertical", outline: "none" }} />
              </div>
              <button type="submit" style={{ width: "100%", background: "linear-gradient(135deg, #1a73b5, #17a2b8)", color: "#fff", padding: "16px", borderRadius: "10px", fontSize: "16px", fontWeight: 800, border: "none", cursor: "pointer" }}>
                Book My Free Consultation →
              </button>
              <p style={{ textAlign: "center", color: "#999", fontSize: "12px", marginTop: "10px" }}>✅ We respond within 2 business hours.</p>
            </form>
          ) : (
            <div style={{ background: "#fff", borderRadius: "18px", padding: "50px 40px", textAlign: "center", boxShadow: "0 8px 28px rgba(0,0,0,0.09)" }}>
              
              <h3 style={{ fontSize: "24px", fontWeight: 900, color: "#0d2137", marginBottom: "10px" }}>Message Received!</h3>
              <p style={{ color: "#666", fontSize: "15px" }}>A Go-Get advisor will contact you within 2 business hours.</p>
              <p style={{ color: "#1a73b5", fontWeight: 700, marginTop: "14px" }}>📞 Or call us: +1 (306) 227-5905</p>
            </div>
          )}
        </div>
      </section>

      
      {/* ── RELATED PAGES ── */}
      <section style={{ padding: "44px 24px", background: "#EFF6FF" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <h3 style={{ textAlign: "center", fontSize: "18px", fontWeight: 900, color: "#0d2137", marginBottom: "20px" }}>You Might Also Be Looking For</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
            
            <a href="/contractors" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🔧</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Contractors</div><div style={{ color: "#6B7280", fontSize: "11px" }}>T2125 & CRA filing</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/automotive" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🚗</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Automotive</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Equipment CCA tips</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/services" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>📋</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Monthly bookkeeping</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/pricing" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💰</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Pro & Enterprise plans</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Incorporate your company</div></div>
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
        <span style={{ margin: "0 12px" }}>|</span>
        <a href="/" style={{ color: "#F5C842", textDecoration: "none" }}>Home</a>
        <span style={{ margin: "0 8px" }}>·</span>
        <a href="/pricing" style={{ color: "#F5C842", textDecoration: "none" }}>Pricing</a>
      </footer>
    </div>
  );
}

export default function Construction() {
  // SEO meta
  React.useEffect(() => {
    document.title = "Construction Bookkeeping Services | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Expert construction accounting. We handle job costing and contractor payments so you can focus on building.";
  }, []);

  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  return <SectorPage sector={SECTOR} />;
}
