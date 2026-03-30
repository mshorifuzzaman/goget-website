import React, { useEffect } from 'react';
import { useState } from "react";
export default function Gyms() {
  React.useEffect(() => {
    document.title = "Bookkeeping for Gyms & Fitness Centres in Saskatchewan | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Accounting, payroll, and tax services for gyms, fitness centres, and personal trainers in Saskatchewan. Let Go-Get handle the numbers while you focus on fitness.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Bookkeeping for Gyms & Fitness Centres in Saskatchewan | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Accounting, payroll, and tax services for gyms, fitness centres, and personal trainers in Saskatchewan. Let Go-Get handle the numbers while you focus on fitness.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Gym & Fitness Center Bookkeeping | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Streamline memberships and payroll with specialized bookkeeping designed for gyms and personal trainers.";
  }, []);

  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [faq, setFaq] = useState(null);
  const [lead, setLead] = useState(""); const [leadDone, setLeadDone] = useState(false);
  const pain = [
    { icon: "🏋️", title: "GST on Memberships — Most Get This Wrong", desc: "Memberships under 1 month are taxable. Over 1 month are GST-exempt. Most gym owners apply GST to everything or nothing — both are wrong and create CRA liability." },
    { icon: "👟", title: "Trainer: Employee or Contractor?", desc: "Personal trainers are one of the most misclassified workers in Canada. CRA scrutinizes gyms specifically for this. We classify correctly and protect you." },
    { icon: "💊", title: "Merchandise PST Missed", desc: "Supplements, branded clothing, water bottles — all subject to Saskatchewan PST. Many gym owners forget to collect and remit, creating a surprise debt at year-end." },
    { icon: "🏗️", title: "Leasehold Improvements", desc: "Renovated your studio? That's a capital expense to amortize, not a full deduction. Done wrong, you lose thousands in available claims every year." },
    { icon: "📅", title: "Deferred Revenue", desc: "Annual memberships paid upfront are not all earned in month one. We record revenue correctly so your books — and your tax return — reflect reality." },
    { icon: "🏢", title: "Multi-Location Complexity", desc: "Running two studios out of one QBO file is a recipe for confusion. We set up clean, separate reporting so you always know which location is profitable." },
  ];
  const services = ["Bookkeeping for gyms and fitness studios", "GST on membership revenue — correctly applied", "Personal trainer payroll and T4A classification", "PST on merchandise and supplement sales", "Fitness equipment CCA (depreciation) optimization", "Leasehold improvement amortization", "Deferred revenue tracking for prepaid memberships", "T2 corporate tax return", "Multi-location financial reporting", "QBO setup for fitness businesses"];
  const faqs = [
    { q: "Do I charge GST on monthly memberships?", a: "Generally no — memberships for periods longer than one month are GST-exempt in Canada. Drop-in classes and short-term passes are taxable. We set up your billing system to apply the right tax automatically." },
    { q: "My trainers are on contract — is that ok?", a: "It depends on the actual working relationship, not just what the contract says. CRA looks at factors like control, equipment, and exclusivity. We assess your specific arrangements and make sure you're properly protected." },
    { q: "Can I deduct all my equipment in year one?", a: "Not necessarily — most fitness equipment must be capitalized and depreciated over time using CRA's Capital Cost Allowance rules. However, the Accelerated Investment Incentive often allows larger first-year claims. We maximize yours." },
    { q: "I sell supplements and protein powder — do I charge PST?", a: "Yes. Retail product sales are subject to Saskatchewan PST. We set up your POS to collect PST on merchandise while keeping service revenue correctly categorized." },
    { q: "Should I separate my two gym locations into different corporations?", a: "Possibly — it depends on liability management and income splitting goals. We'll walk you through the pros and cons during your free consultation." },
  ];
  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif" }}>
      
      {/* $149 Promo Banner */}
      

      <section style={{ background: "url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&q=80&fit=crop) center/cover no-repeat", padding: "80px 24px 70px", textAlign: "center" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 15, 30, 0.72)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginBottom: "16px" }}>Bookkeeping & Tax for Gyms & Fitness Studios in Saskatchewan</h1>
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", marginBottom: "30px" }}>Membership GST, trainer payroll, equipment CCA — we handle the financial side so you focus on the fitness.</p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contact" style={{ background: "#F5C842", color: "#0D2137", padding: "15px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, textDecoration: "none" }}>Book Free Consultation →</a>
            <a href="#lead" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "15px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 700, textDecoration: "none", border: "2px solid rgba(255,255,255,0.4)" }}>Free Fitness Tax Guide ↓</a>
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
          <div style={{ textAlign: "center", marginBottom: "40px" }}><h2 style={{ fontSize: "32px", fontWeight: 900, color: "#0d2137" }}>The Financial Challenges Gym Owners Face</h2></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "18px" }}>
            {pain.map(p => (
              <div key={p.title} style={{ background: "#eaf4fb", borderRadius: "14px", padding: "24px 20px", border: "2px solid #aed6f1" }}>
                <div style={{ fontSize: "30px", marginBottom: "10px" }}>{p.icon}</div>
                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#0d2137", marginBottom: "8px" }}>{p.title}</h3>
                <p style={{ color: "#666", fontSize: "13px", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "55px 24px", background: "#f0f8ff" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137", textAlign: "center", marginBottom: "28px" }}>What We Do for Gyms & Fitness Studios</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "12px" }}>
            {services.map(s => (
              <div key={s} style={{ background: "#fff", borderRadius: "10px", padding: "13px 16px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: "#2980b9", fontWeight: 900 }}>✓</span>
                <span style={{ color: "#1F2937", fontSize: "14px" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "50px 24px", background: "#0d2137", textAlign: "center" }}>
        <h2 style={{ color: "#F5C842", fontSize: "24px", fontWeight: 900, marginBottom: "8px" }}>Most Gyms Start on the Growth Plan</h2>
        <div style={{ color: "#fff", fontSize: "40px", fontWeight: 900, margin: "10px 0 4px" }}>$499/mo</div>
        <div style={{ color: "rgba(255,255,255,0.7)", marginBottom: "20px" }}>+ Payroll $105/mo + GST $75/filing</div>
        <a href="/pricing" style={{ background: "#F5C842", color: "#0D2137", padding: "13px 28px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, textDecoration: "none" }}>View Full Pricing →</a>
      </section>
      <section id="lead" style={{ padding: "55px 24px", background: "linear-gradient(135deg, #F5C842, #f5a623)" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          
          <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#0D2137", marginBottom: "10px" }}>Free: GST on Gym Memberships — The Complete Canadian Guide</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px" }}>Know exactly what's taxable, what's exempt, and how to set up your billing correctly.</p>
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
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137", textAlign: "center", marginBottom: "30px" }}>Gym & Fitness FAQ</h2>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderRadius: "10px", marginBottom: "10px", overflow: "hidden", border: "2px solid #aed6f1" }}>
              <button onClick={() => setFaq(faq === i ? null : i)} style={{ width: "100%", padding: "16px 20px", background: faq === i ? "#2980b9" : "#fff", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, fontSize: "14px", color: faq === i ? "#fff" : "#0d2137", textAlign: "left" }}>{f.q}</span>
                <span style={{ color: faq === i ? "#F5C842" : "#2980b9", fontWeight: 900, flexShrink: 0 }}>{faq === i ? "−" : "+"}</span>
              </button>
              {faq === i && <div style={{ padding: "16px 20px", background: "#eaf4fb" }}><p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>{f.a}</p></div>}
            </div>
          ))}
        </div>
      </section>
      <section id="contact" style={{ padding: "60px 24px", background: "#f0f8ff" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}><h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137" }}>Book Your Free Consultation</h2></div>
          {!sent ? (
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ background: "#fff", borderRadius: "16px", padding: "30px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
              </div>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={3} placeholder="Studio name, locations, what you need..." style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", marginBottom: "16px", boxSizing: "border-box", resize: "vertical" }} />
              <button type="submit" style={{ width: "100%", background: "linear-gradient(135deg, #1a5a7a, #2980b9)", color: "#fff", padding: "14px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, border: "none", cursor: "pointer" }}>Book Free Consultation →</button>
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
            
            <a href="/beautysalons" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💇</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Beauty Salons</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Similar business model</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/retail" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏪</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Retail</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Merchandise & PST</div></div>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Flat-rate pricing</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Incorporate your gym</div></div>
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
