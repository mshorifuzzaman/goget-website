import React, { useEffect } from 'react';
import { useState } from "react";

const painPoints = [
  { icon: "💵", title: "Tip Reporting Nightmares", desc: "Controlled tips vs. direct tips have different CRA treatment. Getting it wrong means underpaid payroll taxes — and CRA is watching the restaurant industry closely." },
  { icon: "🧾", title: "PST on Food — It's Complicated", desc: "Saskatchewan PST applies to some prepared foods but not others. Most restaurant owners over- or under-collect, triggering adjustments at filing time." },
  { icon: "📱", title: "UberEats & SkipTheDishes Chaos", desc: "Delivery app commissions complicate your revenue reconciliation. We separate platform deposits from actual sales so your books are always clean." },
  { icon: "👥", title: "High-Turnover Payroll", desc: "Restaurants go through staff fast. Every hire and termination triggers CRA obligations — TD1s, ROEs, final pay calculations. We handle all of it." },
  { icon: "📦", title: "Inventory & Cost of Goods", desc: "Food waste and untracked inventory drain your margins invisibly. We set up COGS tracking so you know exactly where your money goes." },
  { icon: "📅", title: "Seasonal Cash Flow Swings", desc: "Patio season vs. winter can mean 60% revenue swings. We help you plan for the slow months and set aside the right amounts for quarterly remittances." },
];

const services = [
  "Daily/weekly bookkeeping tailored for restaurant cash flow",
  "Tip reporting — controlled and direct tips handled correctly",
  "High-volume payroll (hourly, part-time, tipped employees)",
  "GST & PST filing — food, alcohol, delivery split correctly",
  "T4 and ROE preparation for all staff",
  "Delivery app revenue reconciliation (UberEats, SkipTheDishes)",
  "Food inventory and COGS tracking setup",
  "T2 corporate tax return for restaurant owners",
  "Catch-up bookkeeping for restaurants behind on filings",
  "CRA audit representation",
];

const faqs = [
  { q: "Do I have to charge GST on all food sales?", a: "Most restaurant meals are taxable for GST. However, certain basic groceries sold for take-home are exempt. Alcohol always attracts GST and PST. We set up your POS/QBO correctly so you collect the right tax on every sale." },
  { q: "How do I handle tips for payroll?", a: "Controlled tips (processed through your POS and paid by you to staff) must be included in payroll calculations. Direct tips (cash left on the table) are the employee's responsibility but should be documented. We set up the right workflow for your restaurant." },
  { q: "My delivery app deposits don't match my sales — why?", a: "Because UberEats and SkipTheDishes net their commission before paying you. We reconcile your gross sales, the commissions charged, and the net deposit so your revenue is recorded correctly." },
  { q: "I own 2 restaurant locations — can you handle both?", a: "Yes. We handle multi-location restaurant accounting regularly, including consolidated reporting and separate P&Ls by location." },
  { q: "I'm behind on 6 months of bookkeeping. Can you catch up?", a: "Yes — catch-up bookkeeping is one of our specialties. No judgment. We'll get you current, file anything outstanding, and put a system in place going forward." },
];

export default function Restaurants() {
  React.useEffect(() => {
    document.title = "Restaurant Bookkeeping & Accounting Services in Saskatchewan | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Bookkeeping, payroll, and tax services for restaurants and food service businesses in Saskatchewan. GST filing, tip management, and CRA compliance handled.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Restaurant Bookkeeping & Accounting Services in Saskatchewan | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Bookkeeping, payroll, and tax services for restaurants and food service businesses in Saskatchewan. GST filing, tip management, and CRA compliance handled.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Restaurant Bookkeeping & Accounting | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Maximize margins with our dedicated restaurant bookkeeping, payroll, and expense tracking services.";
  }, []);

  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [leadEmail, setLeadEmail] = useState("");
  const [leadDone, setLeadDone] = useState(false);

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: "#0D2137" }}>
      
      {/* $149 Promo Banner */}
      


      <section style={{ background: "url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80&fit=crop) center/cover no-repeat", padding: "80px 24px 70px", textAlign: "center" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(10, 18, 30, 0.70)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginBottom: "16px" }}>Bookkeeping & Tax for Saskatchewan Restaurants</h1>
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", marginBottom: "32px" }}>Tips, PST, delivery apps, high-turnover payroll — we handle the financial complexity so you focus on the food.</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contact" style={{ background: "#F5C842", color: "#0D2137", padding: "16px 36px", borderRadius: "10px", fontSize: "16px", fontWeight: 800, textDecoration: "none" }}>Book Free Consultation →</a>
            <a href="#lead" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "16px 36px", borderRadius: "10px", fontSize: "16px", fontWeight: 700, textDecoration: "none", border: "2px solid rgba(255,255,255,0.4)" }}>Free Restaurant Tax Guide ↓</a>
          </div>
              <div style={{ marginTop: "8px" }}>
                <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                  <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
                </a>
              </div>
          <div style={{ marginTop: "28px", background: "rgba(0,0,0,0.25)", display: "inline-block", borderRadius: "8px", padding: "10px 20px" }}>
            <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px" }}>📊 ~6,500 restaurant businesses in SK · CRA actively auditing tip reporting · Delivery app errors = #1 bookkeeping mistake</span>
          </div>
        </div>
      
      </div></section>

      <section style={{ padding: "70px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1050px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ background: "#fce4e4", color: "#c0392b", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>RESTAURANT PAIN POINTS</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 900, marginTop: "16px", color: "#0d2137" }}>The Financial Headaches Every Restaurant Owner Knows</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
            {painPoints.map((p) => (
              <div key={p.title} style={{ background: "#fff5f5", borderRadius: "14px", padding: "26px 22px", border: "2px solid #ffcccc" }}>
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>{p.icon}</div>
                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#0d2137", marginBottom: "8px" }}>{p.title}</h3>
                <p style={{ color: "#666", fontSize: "14px", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 24px", background: "#F9FAFB" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <h2 style={{ fontSize: "30px", fontWeight: 900, color: "#0d2137" }}>What We Do for Restaurant Businesses</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "14px" }}>
            {services.map((s) => (
              <div key={s} style={{ background: "#fff", borderRadius: "10px", padding: "14px 18px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                <span style={{ color: "#c0392b", fontWeight: 900, fontSize: "18px" }}>✓</span>
                <span style={{ color: "#1F2937", fontSize: "14px" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "50px 24px", background: "#0d2137" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "26px", fontWeight: 900, color: "#F5C842", marginBottom: "10px" }}>Most Restaurants Start on the Pro Plan</h2>
          
          <div style={{ color: "rgba(255,255,255,0.7)", marginBottom: "24px" }}>+ Payroll from $195/mo + GST filing $75</div>
          <a href="/pricing" style={{ background: "#F5C842", color: "#0D2137", padding: "14px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, textDecoration: "none" }}>View Full Pricing →</a>
        </div>
      </section>

      <section id="lead" style={{ padding: "60px 24px", background: "linear-gradient(135deg, #F5C842, #f5a623)" }}>
        <div style={{ maxWidth: "660px", margin: "0 auto", textAlign: "center" }}>
          
          <h2 style={{ fontSize: "24px", fontWeight: 900, color: "#0D2137", marginBottom: "10px" }}>Free: Restaurant Owner's Payroll & Tip Compliance Guide</h2>
          <p style={{ color: "#1F2937", fontSize: "15px", marginBottom: "22px" }}>Avoid the CRA mistakes that cost SK restaurant owners thousands each year.</p>
          {!leadDone ? (
            <form onSubmit={e => { e.preventDefault(); setLeadDone(true); }} style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
              <input type="email" placeholder="Your email" value={leadEmail} onChange={e => setLeadEmail(e.target.value)} required style={{ padding: "14px 18px", borderRadius: "10px", border: "none", fontSize: "14px", minWidth: "240px" }} />
              <button type="submit" style={{ background: "#0d2137", color: "#F5C842", padding: "14px 22px", borderRadius: "10px", fontWeight: 800, fontSize: "14px", border: "none", cursor: "pointer" }}>Download →</button>
            </form>
          ) : (
            <div style={{ background: "#0d2137", color: "#F5C842", padding: "16px 24px", borderRadius: "12px", fontWeight: 700 }}>✅ Check your email!</div>
          )}
        </div>
      </section>

      <section style={{ padding: "60px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "740px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137", textAlign: "center", marginBottom: "36px" }}>Restaurant FAQ</h2>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderRadius: "12px", marginBottom: "10px", overflow: "hidden", border: "2px solid #ffe0e0" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", padding: "18px 22px", background: openFaq === i ? "#c0392b" : "#fff", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, fontSize: "14px", color: openFaq === i ? "#fff" : "#0d2137", textAlign: "left" }}>{f.q}</span>
                <span style={{ color: openFaq === i ? "#F5C842" : "#c0392b", fontWeight: 900, flexShrink: 0 }}>{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && <div style={{ padding: "16px 22px", background: "#fff5f5" }}><p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>{f.a}</p></div>}
            </div>
          ))}
        </div>
      </section>

      <section id="contact" style={{ padding: "60px 24px", background: "#F9FAFB" }}>
        <div style={{ maxWidth: "660px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <h2 style={{ fontSize: "30px", fontWeight: 900, color: "#0d2137" }}>Book Your Free Consultation</h2>
            <p style={{ color: "#666", fontSize: "15px", marginTop: "8px" }}>15 minutes. Real advice for restaurant owners.</p>
          </div>
          {!sent ? (
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ background: "#fff", borderRadius: "16px", padding: "32px", boxShadow: "0 6px 24px rgba(0,0,0,0.08)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                <input required value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} placeholder="Your name" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
                <input required type="email" value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} placeholder="Email" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
              </div>
              <input value={contactForm.phone} onChange={e => setContactForm({ ...contactForm, phone: e.target.value })} placeholder="Phone" style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", marginBottom: "12px", boxSizing: "border-box" }} />
              <textarea value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} rows={3} placeholder="Restaurant name, number of staff, what you need..." style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", marginBottom: "18px", boxSizing: "border-box", resize: "vertical" }} />
              <button type="submit" style={{ width: "100%", background: "linear-gradient(135deg, #c0392b, #e74c3c)", color: "#fff", padding: "14px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, border: "none", cursor: "pointer" }}>Book Free Consultation →</button>
            </form>
          ) : (
            <div style={{ background: "#fff", borderRadius: "16px", padding: "48px", textAlign: "center", boxShadow: "0 6px 24px rgba(0,0,0,0.08)" }}>
              
              <h3 style={{ fontSize: "22px", fontWeight: 900, color: "#0d2137" }}>Thanks! We'll be in touch within 2 hours.</h3>
              <p style={{ color: "#1a73b5", fontWeight: 700, marginTop: "12px" }}>📞 Or call now: +1 (306) 227-5905</p>
            </div>
          )}
        </div>
      </section>
      
      {/* ── RELATED PAGES ── */}
      <section style={{ padding: "44px 24px", background: "#EFF6FF" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <h3 style={{ textAlign: "center", fontSize: "18px", fontWeight: 900, color: "#0d2137", marginBottom: "20px" }}>You Might Also Be Looking For</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
            
            <a href="/beautysalons" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💇</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Beauty Salons</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Tips & cash handling</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/retail" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏪</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Retail</div><div style={{ color: "#6B7280", fontSize: "11px" }}>POS reconciliation</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/services" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>📋</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Monthly plans</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/pricing" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💰</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing</div><div style={{ color: "#6B7280", fontSize: "11px" }}>See all rates</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Incorporate your resto</div></div>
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
<footer style={{ background: "#0a1628", padding: "20px", textAlign: "center", color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>
        © 2026 GO-GET Inc. | Saskatoon & Regina, SK | +1 (306) 227-5905 | <a href="/" style={{ color: "#F5C842", textDecoration: "none" }}>Home</a>
      </footer>
    </div>
  );
}
