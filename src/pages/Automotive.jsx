import React, { useEffect } from 'react';
import { useState } from "react";
export default function Automotive() {
  React.useEffect(() => {
    document.title = "Bookkeeping & Accounting for Auto Shops in Saskatchewan | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Specialized bookkeeping and tax services for automotive businesses in Saskatchewan. Inventory tracking, payroll, and GST filing handled by Go-Get experts.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Bookkeeping & Accounting for Auto Shops in Saskatchewan | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Specialized bookkeeping and tax services for automotive businesses in Saskatchewan. Inventory tracking, payroll, and GST filing handled by Go-Get experts.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Auto Shop Bookkeeping & Accounting | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Keep your auto repair shop running smoothly with our specialized bookkeeping and payroll services.";
  }, []);

  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [faq, setFaq] = useState(null);
  const [lead, setLead] = useState(""); const [leadDone, setLeadDone] = useState(false);
  const pain = [
    { icon: "🔩", title: "PST on Parts is Complex", desc: "Saskatchewan PST on auto parts must be collected from customers and remitted. Many shops over- or under-charge — both create CRA liability at filing time." },
    { icon: "🧾", title: "Mixed Supply Invoices", desc: "Labour is not subject to PST. Parts are. Mixed invoices with both must split tax correctly. Getting this wrong on every invoice adds up to thousands in errors." },
    { icon: "📦", title: "Parts Inventory Not Tracked", desc: "Untracked inventory means your cost of goods sold is wrong, your margins are unknown, and your tax return is inaccurate. We set up proper inventory accounting." },
    { icon: "🚐", title: "Shop Vehicles Under-Claimed", desc: "Your service vehicles, tow trucks, and shop equipment qualify for CCA deductions. Most auto shop owners leave $3,000–$8,000 in deductions on the table every year." },
    { icon: "⚙️", title: "Flat-Rate Technician Pay", desc: "Flat-rate pay is unique and frequently processed incorrectly, creating payroll errors and potential EI/CPP miscalculations. We handle it correctly every time." },
    { icon: "💸", title: "Owner Drawing Cash", desc: "Many shop owners take cash from the business without proper documentation. This creates personal tax exposure and messy corporate books that CRA loves to audit." },
  ];
  const services = ["Bookkeeping for auto repair shops and dealerships", "PST on parts — collection, tracking, and remittance", "Mixed supply invoicing (labour vs. parts) setup", "Parts inventory accounting and COGS tracking", "Flat-rate technician payroll", "Shop vehicle and equipment CCA maximization", "T2 corporate tax return", "GST/PST filing", "Owner salary and dividend optimization", "QBO setup tailored for auto shops"];
  const faqs = [
    { q: "Do I charge PST on labour at my auto shop?", a: "No — labour services are not subject to Saskatchewan PST. However, parts and materials you supply are PST-taxable. Your invoices must clearly separate labour and parts, and only collect PST on the parts portion." },
    { q: "How do I track parts inventory for tax purposes?", a: "You need a proper perpetual inventory system — tracking parts purchased, sold, and on hand at year-end. We set up QBO inventory features or integrate with your shop management software to keep COGS accurate." },
    { q: "My technicians are paid flat-rate — how does that affect payroll?", a: "Flat-rate pay (paid per job/hour of labour sold) must still comply with Saskatchewan employment standards minimums. CPP and EI are based on actual earnings. We calculate and process this correctly every pay period." },
    { q: "Can I deduct my tow truck and service vehicles?", a: "Yes — commercial vehicles used for business qualify for Capital Cost Allowance (CCA). We maximize your annual deduction and track the business-use percentage accurately." },
    { q: "I take cash from my shop regularly — is that a problem?", a: "Only if it's not documented. Random cash draws with no record create personal income issues and make your corporate books inaccurate. We set up a proper owner draw/dividend structure so everything is clean and CRA-compliant." },
  ];
  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif" }}>
      
      {/* $149 Promo Banner */}
      

      <section style={{ background: "url(https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1400&q=80&fit=crop) center/cover no-repeat", padding: "80px 24px 70px", textAlign: "center" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(10, 20, 40, 0.72)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginBottom: "16px" }}>Bookkeeping & Tax for Automotive Service Companies in Saskatchewan</h1>
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", marginBottom: "30px" }}>Parts PST, flat-rate payroll, inventory — we handle it so you can focus on the cars.</p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contact" style={{ background: "#F5C842", color: "#0D2137", padding: "15px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, textDecoration: "none" }}>Book Free Consultation →</a>
            <a href="#lead" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "15px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 700, textDecoration: "none", border: "2px solid rgba(255,255,255,0.4)" }}>Free Auto Shop Tax Guide ↓</a>
          </div>
              <div style={{ marginTop: "8px" }}>
                <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                  <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
                </a>
              </div>
        </div>
      
      </div></section>
      <section style={{ padding: "70px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1050px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}><h2 style={{ fontSize: "32px", fontWeight: 900, color: "#0d2137" }}>The Financial Headaches Auto Shop Owners Face</h2></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "18px" }}>
            {pain.map(p => (
              <div key={p.title} style={{ background: "#fafaf0", borderRadius: "14px", padding: "24px 20px", border: "2px solid #e0e040" }}>
                <div style={{ fontSize: "30px", marginBottom: "10px" }}>{p.icon}</div>
                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#0d2137", marginBottom: "8px" }}>{p.title}</h3>
                <p style={{ color: "#666", fontSize: "13px", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "55px 24px", background: "#f8f8f0" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137", textAlign: "center", marginBottom: "28px" }}>Complete Financial Services for Auto Shops</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "12px" }}>
            {services.map(s => (
              <div key={s} style={{ background: "#fff", borderRadius: "10px", padding: "13px 16px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: "#5a5a2a", fontWeight: 900 }}>✓</span>
                <span style={{ color: "#1F2937", fontSize: "14px" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "50px 24px", background: "#0d2137", textAlign: "center" }}>
        <h2 style={{ color: "#F5C842", fontSize: "24px", fontWeight: 900, marginBottom: "8px" }}>Most Auto Shops Start on the Pro Plan</h2>
        <div style={{ color: "#fff", fontSize: "40px", fontWeight: 900, margin: "10px 0 4px" }}>$999/mo</div>
        <div style={{ color: "rgba(255,255,255,0.7)", marginBottom: "20px" }}>+ Payroll from $135/mo + PST filing included</div>
        <a href="/pricing" style={{ background: "#F5C842", color: "#0D2137", padding: "13px 28px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, textDecoration: "none" }}>View Full Pricing →</a>
      </section>
      <section id="lead" style={{ padding: "55px 24px", background: "linear-gradient(135deg, #F5C842, #f5a623)" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          
          <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#0D2137", marginBottom: "10px" }}>Free: Auto Shop PST & Bookkeeping Guide for Saskatchewan</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px" }}>Parts PST rules, flat-rate payroll, and the top 10 deductions for SK auto shops.</p>
          {!leadDone ? (
            <form onSubmit={e => { e.preventDefault(); setLeadDone(true); }} style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
              <input type="email" placeholder="Your email" value={lead} onChange={e => setLead(e.target.value)} required style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", minWidth: "230px" }} />
              <button type="submit" style={{ background: "#0d2137", color: "#F5C842", padding: "13px 20px", borderRadius: "8px", fontWeight: 800, fontSize: "13px", border: "none", cursor: "pointer" }}>Download →</button>
            </form>
          ) : <div style={{ background: "#0d2137", color: "#F5C842", padding: "14px 22px", borderRadius: "10px", fontWeight: 700 }}>✅ Check your email!</div>}
        </div>
      </section>
      <section style={{ padding: "60px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137", textAlign: "center", marginBottom: "30px" }}>Auto Shop FAQ</h2>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderRadius: "10px", marginBottom: "10px", overflow: "hidden", border: "2px solid #e0e040" }}>
              <button onClick={() => setFaq(faq === i ? null : i)} style={{ width: "100%", padding: "16px 20px", background: faq === i ? "#5a5a2a" : "#fff", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, fontSize: "14px", color: faq === i ? "#fff" : "#0d2137", textAlign: "left" }}>{f.q}</span>
                <span style={{ color: faq === i ? "#F5C842" : "#5a5a2a", fontWeight: 900, flexShrink: 0 }}>{faq === i ? "−" : "+"}</span>
              </button>
              {faq === i && <div style={{ padding: "16px 20px", background: "#fafaf0" }}><p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>{f.a}</p></div>}
            </div>
          ))}
        </div>
      </section>
      <section id="contact" style={{ padding: "60px 24px", background: "#f8f8f0" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}><h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137" }}>Book Your Free Consultation</h2></div>
          {!sent ? (
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ background: "#fff", borderRadius: "16px", padding: "30px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
              </div>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={3} placeholder="Shop name, number of bays/techs, what you need..." style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", marginBottom: "16px", boxSizing: "border-box", resize: "vertical" }} />
              <button type="submit" style={{ width: "100%", background: "linear-gradient(135deg, #3a3a1a, #5a5a2a)", color: "#F5C842", padding: "14px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, border: "none", cursor: "pointer" }}>Book Free Consultation →</button>
            </form>
          ) : (
            <div style={{ background: "#fff", borderRadius: "16px", padding: "40px", textAlign: "center" }}>
              
              <h3 style={{ fontSize: "20px", fontWeight: 900, color: "#0d2137" }}>We'll be in touch within 2 hours!</h3>
              <p style={{ color: "#1a73b5", fontWeight: 700, marginTop: "10px" }}>📞 +1 (306) 227-5905</p>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Contractors</div><div style={{ color: "#6B7280", fontSize: "11px" }}>GST & T2125 help</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/construction" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏗️</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Construction</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Job costing & T4As</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/services" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>📋</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Recurring monthly plans</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/pricing" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💰</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing</div><div style={{ color: "#6B7280", fontSize: "11px" }}>See monthly rates</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Incorporate your shop</div></div>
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
        © 2026 GO-GET Inc. | <a href="/" style={{ color: "#F5C842", textDecoration: "none" }}>Home</a> · <a href="/pricing" style={{ color: "#F5C842", textDecoration: "none" }}>Pricing</a>
      </footer>
    </div>
  );
}
