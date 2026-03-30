import React, { useEffect } from 'react';
import { useState } from "react";
export default function CareHomes() {
  React.useEffect(() => {
    document.title = "Bookkeeping for Child Care, Senior Care & Medical Clinics | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Specialized bookkeeping and payroll services for child care centres, senior care homes, and medical clinics in Saskatchewan. Compliant, accurate, and affordable.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Bookkeeping for Child Care, Senior Care & Medical Clinics | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Specialized bookkeeping and payroll services for child care centres, senior care homes, and medical clinics in Saskatchewan. Compliant, accurate, and affordable.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Bookkeeping for Care Homes & Assisted Living";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Secure, compliant bookkeeping and payroll services dedicated to the unique needs of care homes.";
  }, []);

  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [faq, setFaq] = useState(null);
  const [lead, setLead] = useState(""); const [leadDone, setLeadDone] = useState(false);
  const pain = [
    { icon: "⏰", title: "CRA Remittance Deadlines", desc: "Missing a payroll remittance by even one day triggers CRA penalties. With 10–30 staff, your bi-weekly remittances are constant. We never miss a deadline." },
    { icon: "👩‍⚕️", title: "Complex T4 Situations", desc: "RPNs, care aides, part-time support workers — each has different CRA treatment for insurable earnings and pensionable income. One error cascades across all T4s." },
    { icon: "🏛️", title: "Government Funding + Private Pay", desc: "Dual revenue streams from government health authority funding and private resident fees have different GST implications and reporting requirements." },
    { icon: "🦺", title: "WCB Filing Errors", desc: "Workers' Compensation Board filings are mandatory for care homes and frequently miscalculated. Late or incorrect WCB returns trigger audits and surcharges." },
    { icon: "💰", title: "Owner Salary Not Optimized", desc: "Most care home owners are leaving $10,000–$30,000 on the table by not structuring their dividend/salary split correctly. We run the numbers and optimize." },
    { icon: "🏥", title: "Capital Equipment Under-Claimed", desc: "Medical equipment, accessibility renovations, facility upgrades — these are all depreciable capital assets. Most care home owners under-claim by thousands annually." },
  ];
  const services = ["High-volume payroll for 5–50+ employees", "Bi-weekly CRA remittances — never late", "T4 filing for healthcare workers (RPNs, aides, support staff)", "WCB registration, calculation, and filing", "Government health authority revenue + private pay bookkeeping", "GST/PST filing for care facility operations", "Capital equipment and facility improvement CCA claims", "T2 corporate tax return", "Owner dividend vs. salary optimization", "Annual return compliance"];
  const faqs = [
    { q: "How often must I remit payroll taxes to CRA?", a: "For most care homes with 10+ employees, CRA requires bi-weekly payroll remittances. Missing even one triggers a 3–10% penalty on the amount owing. We handle every remittance on time, every time." },
    { q: "Is WCB mandatory for care homes in Saskatchewan?", a: "Yes. Care homes are classified as mandatory WCB coverage employers in Saskatchewan. WCB assessable payroll must be reported annually and premiums paid. We calculate and file your WCB accurately." },
    { q: "Do we charge GST on resident fees?", a: "Long-term residential care fees are generally GST-exempt. However, ancillary services like laundry, meal upgrades, or therapy services may be taxable. We set up your billing to handle the split correctly." },
    { q: "How do I pay myself from a care home corporation?", a: "The optimal mix of salary, dividends, and bonuses depends on your personal income, the corporation's retained earnings, and provincial tax rates. We model multiple scenarios and find your lowest-tax option." },
    { q: "I have 2 care homes — can you handle both?", a: "Yes. We manage multi-location care operations regularly, including consolidated reporting, intercompany transactions, and separate entity compliance." },
  ];
  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif" }}>
      
      {/* $149 Promo Banner */}
      

      <section style={{ background: "url(https://images.unsplash.com/photo-1576765608622-067973a79f53?w=1400&q=80&fit=crop) center/cover no-repeat", padding: "80px 24px 70px", textAlign: "center" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(5, 20, 40, 0.68)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginBottom: "16px" }}>Bookkeeping & Payroll for Saskatchewan Care Homes</h1>
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", marginBottom: "30px" }}>High-volume payroll, WCB compliance, government funding — we handle the financial complexity so you can focus on your residents.</p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contact" style={{ background: "#F5C842", color: "#0D2137", padding: "15px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, textDecoration: "none" }}>Book Free Consultation →</a>
            <a href="#lead" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "15px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 700, textDecoration: "none", border: "2px solid rgba(255,255,255,0.4)" }}>Free Payroll Checklist ↓</a>
          </div>
              <div style={{ marginTop: "8px" }}>
                <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                  <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
                </a>
              </div>
          <div style={{ marginTop: "24px", background: "rgba(0,0,0,0.2)", display: "inline-block", borderRadius: "8px", padding: "10px 18px" }}>
            <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px" }}>⚠️ Missing a single CRA remittance = 3–10% penalty · WCB non-compliance = personal liability · Most care homes leave $15K+ in unclaimed deductions annually</span>
          </div>
        </div>
      
      </div></section>
      <section style={{ padding: "70px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1050px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}><h2 style={{ fontSize: "32px", fontWeight: 900, color: "#0d2137" }}>The Compliance Risks Care Home Owners Face</h2></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "18px" }}>
            {pain.map(p => (
              <div key={p.title} style={{ background: "#e8f6f8", borderRadius: "14px", padding: "24px 20px", border: "2px solid #a8d8ea" }}>
                <div style={{ fontSize: "30px", marginBottom: "10px" }}>{p.icon}</div>
                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#0d2137", marginBottom: "8px" }}>{p.title}</h3>
                <p style={{ color: "#666", fontSize: "13px", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "55px 24px", background: "#f0fdfe" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137", textAlign: "center", marginBottom: "28px" }}>Complete Financial Services for Care Homes</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "12px" }}>
            {services.map(s => (
              <div key={s} style={{ background: "#fff", borderRadius: "10px", padding: "13px 16px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: "#17a2b8", fontWeight: 900 }}>✓</span>
                <span style={{ color: "#1F2937", fontSize: "14px" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "50px 24px", background: "#0d2137", textAlign: "center" }}>
        <h2 style={{ color: "#F5C842", fontSize: "24px", fontWeight: 900, marginBottom: "8px" }}>Care Homes — Our Highest-Value Clients</h2>
        <div style={{ color: "#fff", fontSize: "40px", fontWeight: 900, margin: "10px 0 4px" }}>From $1,800/mo</div>
        <div style={{ color: "rgba(255,255,255,0.7)", marginBottom: "20px" }}>Custom Enterprise plan · payroll for all staff · full compliance management</div>
        <a href="#contact" style={{ background: "#F5C842", color: "#0D2137", padding: "13px 28px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, textDecoration: "none" }}>Get a Custom Quote →</a>
      </section>
      <section id="lead" style={{ padding: "55px 24px", background: "linear-gradient(135deg, #F5C842, #f5a623)" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          
          <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#0D2137", marginBottom: "10px" }}>Free: Payroll Compliance Checklist for Saskatchewan Care Homes</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px" }}>CRA remittance schedule, WCB deadlines, T4 checklist — all in one place.</p>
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
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137", textAlign: "center", marginBottom: "30px" }}>Care Home FAQ</h2>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderRadius: "10px", marginBottom: "10px", overflow: "hidden", border: "2px solid #a8d8ea" }}>
              <button onClick={() => setFaq(faq === i ? null : i)} style={{ width: "100%", padding: "16px 20px", background: faq === i ? "#17a2b8" : "#fff", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, fontSize: "14px", color: faq === i ? "#fff" : "#0d2137", textAlign: "left" }}>{f.q}</span>
                <span style={{ color: faq === i ? "#F5C842" : "#17a2b8", fontWeight: 900, flexShrink: 0 }}>{faq === i ? "−" : "+"}</span>
              </button>
              {faq === i && <div style={{ padding: "16px 20px", background: "#e8f6f8" }}><p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>{f.a}</p></div>}
            </div>
          ))}
        </div>
      </section>
      <section id="contact" style={{ padding: "60px 24px", background: "#f0fdfe" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}><h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137" }}>Get a Custom Care Home Quote</h2><p style={{ color: "#666", marginTop: "8px" }}>We'll assess your staffing, funding model, and compliance needs and give you a fixed monthly price.</p></div>
          {!sent ? (
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ background: "#fff", borderRadius: "16px", padding: "30px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
              </div>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={3} placeholder="Facility name, number of staff, current payroll setup..." style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", marginBottom: "16px", boxSizing: "border-box", resize: "vertical" }} />
              <button type="submit" style={{ width: "100%", background: "linear-gradient(135deg, #1a5a6a, #17a2b8)", color: "#fff", padding: "14px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, border: "none", cursor: "pointer" }}>Book Free Consultation →</button>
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
            
            <a href="/construction" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏗️</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Construction</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Large payroll handling</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/services" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>📋</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>WCB & payroll services</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/addons" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>➕</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Add-Ons</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Payroll add-on</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/pricing" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💰</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Enterprise plan</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Care home corp setup</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/testimonials" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>⭐</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Reviews</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Client stories</div></div>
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
