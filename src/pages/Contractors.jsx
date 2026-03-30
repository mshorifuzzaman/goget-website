import React, { useEffect } from 'react';
import { useState } from "react";
export default function Contractors() {
  React.useEffect(() => {
    document.title = "Bookkeeping for Independent Contractors in Saskatchewan | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Accounting and tax services tailored for Saskatchewan independent contractors. T1 returns, GST filing, expense tracking, and CRA compliance made simple.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Bookkeeping for Independent Contractors in Saskatchewan | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Accounting and tax services tailored for Saskatchewan independent contractors. T1 returns, GST filing, expense tracking, and CRA compliance made simple.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Bookkeeping for Independent Contractors";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Tailored financial solutions, tax prep, and expense tracking designed to protect independent contractors.";
  }, []);

  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [faq, setFaq] = useState(null);
  const [lead, setLead] = useState(""); const [leadDone, setLeadDone] = useState(false);
  const pain = [
    { icon: "📝", title: "T2125 vs. T2 — Which One?", desc: "Self-employed contractors file a T2125 (business income schedule) on their personal T1. Incorporated contractors file a T2. Many file the wrong form — or nothing at all." },
    { icon: "🏛️", title: "GST Registration Confusion", desc: "Once you earn $30,000 in a calendar year, you must register for GST. Many contractors don't know this, miss the threshold, and face back-taxes plus interest." },
    { icon: "💸", title: "No Tax Set Aside", desc: "Without an employer withholding tax, the full CRA bill hits in April. We help you calculate quarterly installments so you're never caught off guard." },
    { icon: "🚗", title: "Missing Vehicle & Home Office Claims", desc: "Your truck, tools, phone, home office, and work clothing are all potential deductions. Most contractors claim less than half of what they're entitled to." },
    { icon: "⚠️", title: "Employee vs. Contractor Risk", desc: "If a company treats you like an employee but pays you as a contractor, CRA may reclassify you — and bill back CPP contributions and penalties." },
    { icon: "📅", title: "Installment Payment Stress", desc: "CRA requires quarterly installment payments when you owe more than $3,000 in tax. Miss them and you pay interest. We track this and remind you every quarter." },
  ];
  const services = ["T1 personal tax return + T2125 business income", "GST registration and quarterly/annual filing", "Vehicle, home office, and tool expense tracking", "QBO setup for self-employed income", "Incorporation assessment — when it makes sense", "T2 corporate tax return (if incorporated)", "Quarterly CRA installment planning", "CRA audit support and representation", "Catch-up filing for missed years", "Bookkeeping packages starting at $149/mo"];
  const faqs = [
    { q: "When do I have to register for GST?", a: "You must register for GST as soon as your gross revenue exceeds $30,000 in any single calendar quarter, or over four consecutive quarters. Once registered, you charge GST on your invoices and remit it to CRA. We handle registration and ongoing filing." },
    { q: "What can I deduct as an independent contractor?", a: "Common deductions include: vehicle expenses (business-use percentage), home office (workspace-in-home deduction), tools and equipment, professional development, phone and internet (business portion), marketing and advertising, and professional fees. We maximize every legitimate deduction." },
    { q: "Should I incorporate my contracting business?", a: "Generally, once you're earning $80K+ in net income, incorporation can save $10,000–$20,000 in annual tax through the small business deduction rate. We run a personalized comparison for free during your consultation." },
    { q: "I've been contracting for 3 years and never filed — what happens?", a: "CRA will eventually find you through T4A slips filed by your clients. The sooner you file voluntarily, the better — penalties are significantly reduced under CRA's Voluntary Disclosure Program. We handle catch-up filings regularly." },
    { q: "What are CRA installment payments and do I have to pay them?", a: "If your net tax owing exceeds $3,000 in the current or either of the two previous years, CRA requires quarterly installment payments (March, June, September, December). Missing them triggers interest charges. We calculate your installments and remind you every quarter." },
  ];
  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif" }}>
      
      <section style={{ background: "url(https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80&fit=crop) center/cover no-repeat", padding: "80px 24px 70px", textAlign: "center" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(10, 22, 38, 0.70)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginBottom: "16px" }}>Tax & Bookkeeping for Independent Contractors in Saskatchewan</h1>
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", marginBottom: "30px" }}>T2125, GST registration, quarterly installments, maximum deductions — we handle the CRA side so you can focus on the work.</p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contact" style={{ background: "#F5C842", color: "#0D2137", padding: "15px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, textDecoration: "none" }}>Book Free Consultation →</a>
            <a href="#lead" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "15px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 700, textDecoration: "none", border: "2px solid rgba(255,255,255,0.4)" }}>Free Contractor Tax Guide ↓</a>
          </div>
              <div style={{ marginTop: "8px" }}>
                <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                  <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
                </a>
              </div>
          <div style={{ marginTop: "24px", background: "rgba(0,0,0,0.2)", display: "inline-block", borderRadius: "8px", padding: "10px 18px" }}>
            <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px" }}>📊 ~22,000 independent contractors in SK · GST threshold: $30,000/yr · Most contractors under-claim deductions by 40%</span>
          </div>
        </div>
      
      </div></section>
      <section style={{ padding: "70px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1050px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}><h2 style={{ fontSize: "32px", fontWeight: 900, color: "#0d2137" }}>The Tax Challenges Every Independent Contractor Faces</h2></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "18px" }}>
            {pain.map(p => (
              <div key={p.title} style={{ background: "#f3eeff", borderRadius: "14px", padding: "24px 20px", border: "2px solid #c9b8ee" }}>
                <div style={{ fontSize: "30px", marginBottom: "10px" }}>{p.icon}</div>
                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#0d2137", marginBottom: "8px" }}>{p.title}</h3>
                <p style={{ color: "#666", fontSize: "13px", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "55px 24px", background: "#f3eeff" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137", textAlign: "center", marginBottom: "28px" }}>Complete Services for Independent Contractors</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "12px" }}>
            {services.map(s => (
              <div key={s} style={{ background: "#fff", borderRadius: "10px", padding: "13px 16px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: "#5a3a8a", fontWeight: 900 }}>✓</span>
                <span style={{ color: "#1F2937", fontSize: "14px" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "50px 24px", background: "#0d2137", textAlign: "center" }}>
        <h2 style={{ color: "#F5C842", fontSize: "24px", fontWeight: 900, marginBottom: "8px" }}>Self-Employed Tax Filing from $249</h2>
        <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "16px", margin: "12px 0 20px" }}>T1 + T2125 + expense review + GST filing · Annual bookkeeping from $149/mo</div>
        <a href="/pricing" style={{ background: "#F5C842", color: "#0D2137", padding: "13px 28px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, textDecoration: "none" }}>View Full Pricing →</a>
      </section>
      <section id="lead" style={{ padding: "55px 24px", background: "linear-gradient(135deg, #F5C842, #f5a623)" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          
          <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#0D2137", marginBottom: "10px" }}>Free: Self-Employed in SK? Here's What You Can Write Off</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px" }}>The complete list of deductions for Saskatchewan independent contractors — vehicle, home office, tools, and more.</p>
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
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137", textAlign: "center", marginBottom: "30px" }}>Independent Contractor FAQ</h2>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderRadius: "10px", marginBottom: "10px", overflow: "hidden", border: "2px solid #c9b8ee" }}>
              <button onClick={() => setFaq(faq === i ? null : i)} style={{ width: "100%", padding: "16px 20px", background: faq === i ? "#5a3a8a" : "#fff", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, fontSize: "14px", color: faq === i ? "#fff" : "#0d2137", textAlign: "left" }}>{f.q}</span>
                <span style={{ color: faq === i ? "#F5C842" : "#5a3a8a", fontWeight: 900, flexShrink: 0 }}>{faq === i ? "−" : "+"}</span>
              </button>
              {faq === i && <div style={{ padding: "16px 20px", background: "#f3eeff" }}><p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>{f.a}</p></div>}
            </div>
          ))}
        </div>
      </section>
      <section id="contact" style={{ padding: "60px 24px", background: "#f3eeff" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}><h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137" }}>Book Your Free Consultation</h2><p style={{ color: "#666", marginTop: "8px" }}>15 minutes. We'll tell you exactly what you owe, what you can claim, and what to do next.</p></div>
          {!sent ? (
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ background: "#fff", borderRadius: "16px", padding: "30px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
              </div>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={3} placeholder="Your trade/profession, annual revenue estimate, what you need..." style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", marginBottom: "16px", boxSizing: "border-box", resize: "vertical" }} />
              <button type="submit" style={{ width: "100%", background: "linear-gradient(135deg, #3a1a6a, #5a3a8a)", color: "#fff", padding: "14px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, border: "none", cursor: "pointer" }}>Book Free Consultation →</button>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Construction</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Job costing & T4As</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/automotive" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🚗</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Automotive</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Equipment deductions</div></div>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing</div><div style={{ color: "#6B7280", fontSize: "11px" }}>See all plans</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Sole prop vs. corp</div></div>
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
