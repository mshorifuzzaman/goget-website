import React from 'react';
import { useState } from "react";
export default function Retail() {
  React.useEffect(() => {
    document.title = "Retail Business Bookkeeping & Accounting | Go-Get Saskatchewan";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Bookkeeping, inventory accounting, and tax services for Saskatchewan retail businesses. Accurate books, PST/GST filing, and payroll managed by Go-Get.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Retail Business Bookkeeping & Accounting | Go-Get Saskatchewan";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Bookkeeping, inventory accounting, and tax services for Saskatchewan retail businesses. Accurate books, PST/GST filing, and payroll managed by Go-Get.";
  }, []);

  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [faq, setFaq] = useState(null);
  const [lead, setLead] = useState(""); const [leadDone, setLeadDone] = useState(false);
  const pain = [
    { icon: "📊", title: "POS Doesn't Match the Bank", desc: "Daily POS totals that don't reconcile to bank deposits are the #1 bookkeeping problem in retail. We find the gaps and keep your records clean." },
    { icon: "🏷️", title: "PST/GST on Mixed Products", desc: "Some items attract PST, some don't. Misapplying tax on thousands of transactions creates massive adjustments at filing time. We set up your POS correctly." },
    { icon: "📦", title: "Inventory is a Mess", desc: "Shrinkage, write-offs, end-of-year counts — inventory is where retail businesses lose money invisibly. We set up COGS tracking that gives you real margin data." },
    { icon: "🛒", title: "E-commerce + In-Store", desc: "Selling on Shopify, Amazon, or your own site? Multi-channel revenue with different tax rules and payment processors makes bookkeeping complex. We handle all of it." },
    { icon: "📅", title: "Seasonal Cash Flow", desc: "Buying inventory for peak season means cash crunches before the sales come in. We help you forecast, plan remittances, and avoid the annual cash surprise." },
    { icon: "🔍", title: "Shrinkage & Theft", desc: "Inventory controls and regular reconciliations catch employee theft and supplier errors early. We build the financial checks that protect your business." },
  ];
  const services = ["Daily/weekly retail bookkeeping", "POS reconciliation to bank deposits", "PST/GST on mixed product categories", "Inventory tracking and COGS accounting", "E-commerce revenue reconciliation (Shopify, Amazon, Square)", "Seasonal cash flow planning", "T2 corporate tax return", "Payroll for retail staff", "Year-end inventory count and write-off guidance", "QBO setup for retail businesses"];
  const faqs = [
    { q: "Which products in my store are subject to Saskatchewan PST?", a: "Most tangible goods are PST-taxable in Saskatchewan. Key exemptions include basic groceries, prescription drugs, and children's clothing. We review your product categories and configure your POS to collect PST correctly on every sale." },
    { q: "My Shopify sales and my bank don't match — why?", a: "Shopify batches payments and deducts processing fees before depositing. Your books need to record gross sales revenue separately from payment processing fees. We reconcile this correctly so your revenue is always accurate." },
    { q: "How do I account for inventory at year-end?", a: "You need a physical count at year-end to establish your closing inventory balance, which directly affects your cost of goods sold and taxable income. We guide you through the count and record everything correctly on your T2." },
    { q: "Can I write off damaged or obsolete inventory?", a: "Yes — inventory that is damaged, expired, or unsaleable can be written down to net realizable value. Proper documentation is required. We handle the write-offs and ensure CRA won't challenge them." },
    { q: "I have 3 retail locations — can you manage all of them?", a: "Yes. We handle multi-location retail accounting with consolidated and per-location reporting so you always know which store is performing best." },
  ];
  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif" }}>
      
      {/* $149 Promo Banner */}
      

      <section style={{ background: "url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80&fit=crop) center/cover no-repeat", padding: "80px 24px 70px", textAlign: "center" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 36, 0.68)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginBottom: "16px" }}>Bookkeeping & Tax for Retail Businesses in Saskatchewan</h1>
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", marginBottom: "30px" }}>POS reconciliation, inventory, PST compliance — we keep your numbers clean so you can focus on sales.</p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contact" style={{ background: "#F5C842", color: "#0D2137", padding: "15px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, textDecoration: "none" }}>Book Free Consultation →</a>
            <a href="#lead" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", padding: "15px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 700, textDecoration: "none", border: "2px solid rgba(255,255,255,0.4)" }}>Free Retail Tax Guide ↓</a>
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
          <div style={{ textAlign: "center", marginBottom: "40px" }}><h2 style={{ fontSize: "32px", fontWeight: 900, color: "#0d2137" }}>The Bookkeeping Challenges Retail Owners Know Too Well</h2></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "18px" }}>
            {pain.map(p => (
              <div key={p.title} style={{ background: "#eef3ff", borderRadius: "14px", padding: "24px 20px", border: "2px solid #b8ccee" }}>
                <div style={{ fontSize: "30px", marginBottom: "10px" }}>{p.icon}</div>
                <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#0d2137", marginBottom: "8px" }}>{p.title}</h3>
                <p style={{ color: "#666", fontSize: "13px", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "55px 24px", background: "#f0f4ff" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137", textAlign: "center", marginBottom: "28px" }}>Complete Services for Retail Businesses</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "12px" }}>
            {services.map(s => (
              <div key={s} style={{ background: "#fff", borderRadius: "10px", padding: "13px 16px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: "#2c5282", fontWeight: 900 }}>✓</span>
                <span style={{ color: "#1F2937", fontSize: "14px" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "50px 24px", background: "#0d2137", textAlign: "center" }}>
        <h2 style={{ color: "#F5C842", fontSize: "24px", fontWeight: 900, marginBottom: "8px" }}>Most Retailers Start on the Growth Plan</h2>
        <div style={{ color: "#fff", fontSize: "40px", fontWeight: 900, margin: "10px 0 4px" }}>$499/mo</div>
        <div style={{ color: "rgba(255,255,255,0.7)", marginBottom: "20px" }}>+ Payroll from $150/mo + GST/PST filing $75/filing</div>
        <a href="/pricing" style={{ background: "#F5C842", color: "#0D2137", padding: "13px 28px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, textDecoration: "none" }}>View Full Pricing →</a>
      </section>
      <section id="lead" style={{ padding: "55px 24px", background: "linear-gradient(135deg, #F5C842, #f5a623)" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          
          <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#0D2137", marginBottom: "10px" }}>Free: SK Retail Bookkeeping & PST Compliance Guide</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px" }}>POS reconciliation tips, PST rules for SK retailers, and inventory best practices.</p>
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
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137", textAlign: "center", marginBottom: "30px" }}>Retail FAQ</h2>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderRadius: "10px", marginBottom: "10px", overflow: "hidden", border: "2px solid #b8ccee" }}>
              <button onClick={() => setFaq(faq === i ? null : i)} style={{ width: "100%", padding: "16px 20px", background: faq === i ? "#2c5282" : "#fff", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, fontSize: "14px", color: faq === i ? "#fff" : "#0d2137", textAlign: "left" }}>{f.q}</span>
                <span style={{ color: faq === i ? "#F5C842" : "#2c5282", fontWeight: 900, flexShrink: 0 }}>{faq === i ? "−" : "+"}</span>
              </button>
              {faq === i && <div style={{ padding: "16px 20px", background: "#eef3ff" }}><p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>{f.a}</p></div>}
            </div>
          ))}
        </div>
      </section>
      <section id="contact" style={{ padding: "60px 24px", background: "#f0f4ff" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}><h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137" }}>Book Your Free Consultation</h2></div>
          {!sent ? (
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ background: "#fff", borderRadius: "16px", padding: "30px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
              </div>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={3} placeholder="Store name, number of locations, what you need..." style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", marginBottom: "16px", boxSizing: "border-box", resize: "vertical" }} />
              <button type="submit" style={{ width: "100%", background: "linear-gradient(135deg, #1a3a6a, #2c5282)", color: "#fff", padding: "14px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, border: "none", cursor: "pointer" }}>Book Free Consultation →</button>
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
            
            <a href="/restaurants" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🍽️</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Restaurants</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Inventory & PST tips</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/beautysalons" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💇</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Beauty Salons</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Product PST</div></div>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Flat-rate plans</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Incorporate your store</div></div>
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
