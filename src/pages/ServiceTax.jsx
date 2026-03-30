import React, { useEffect } from 'react';
const DARK = "#0d2137";
const BLUE = "#1a73b5";
const GOLD = "#F5C842";

export default function ServiceTax() {
  React.useEffect(() => {
    document.title = "Corporate & Personal Tax Return Services in Saskatchewan | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "CRA-optimized T1 personal and T2 corporate tax returns for Saskatchewan businesses and individuals. Stress-free tax season with Go-Get's expert team.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Corporate & Personal Tax Return Services in Saskatchewan | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "CRA-optimized T1 personal and T2 corporate tax returns for Saskatchewan businesses and individuals. Stress-free tax season with Go-Get's expert team.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Corporate Tax Preparation & Planning | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Maximize returns and minimize liabilities with our professional corporate tax preparation services.";
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: "#0D2137" }}>
      <div style={{ background: "linear-gradient(90deg, #1a73b5, #17a2b8)", padding: "10px 0", textAlign: "center" }}>
        <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>📞 +1 (306) 227-5905 &nbsp;|&nbsp; <a href="/" style={{ color: GOLD, textDecoration: "none", fontWeight: 700 }}>← Back to Home</a></span>
      </div>
      

      <section style={{ background: `linear-gradient(135deg, ${DARK}, ${BLUE})`, padding: "80px 24px 60px", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          
          <span style={{ background: "rgba(245,200,66,0.15)", color: GOLD, padding: "6px 18px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>TAX RETURN SERVICES</span>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginTop: "16px", marginBottom: "18px", lineHeight: 1.2 }}>
            T1 Personal & T2 Corporate<br />Tax Returns — Saskatchewan CPAs
          </h1>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", lineHeight: 1.7, maxWidth: "640px", margin: "0 auto 28px" }}>
            CRA-optimized tax returns prepared by licensed CPAs. Maximize deductions, minimize tax owed, and stay fully compliant — for individuals and corporations.
          </p>
          <a href="/book" style={{ background: GOLD, color: DARK, padding: "14px 28px", borderRadius: "10px", fontWeight: 900, fontSize: "15px", textDecoration: "none" }}>Book Free Consultation →</a>
        </div>
              <div style={{ marginTop: "8px" }}>
                <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                  <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
                </a>
              </div>
      </section>

      <div style={{ background: "#F9FAFB", padding: "18px 24px", borderBottom: "1px solid #e0eaf5" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
          {["T2 corporate tax Saskatchewan", "T1 personal tax Regina", "corporate tax CPA Saskatoon", "tax return accountant SK"].map(k => (
            <span key={k} style={{ background: "#E5E7EB", color: BLUE, padding: "4px 14px", borderRadius: "50px", fontSize: "12px", fontWeight: 600 }}>{k}</span>
          ))}
        </div>
      </div>

      <section style={{ padding: "60px 24px", background: "url(https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1400&q=80&fit=crop) center/cover no-repeat" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 38, 0.72)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
          <div style={{ background: "#F9FAFB", borderRadius: "16px", padding: "28px", border: "2px solid #E5E7EB" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 800, color: DARK, marginBottom: "10px" }}>T2 Corporate Tax Return</h2>
            <p style={{ color: "#6B7280", lineHeight: 1.7, fontSize: "14px" }}>Your T2 is one of the most important filings your corporation makes each year. Our CPAs handle it with precision — finding every deduction you're entitled to while keeping you fully CRA compliant.</p>
          </div>
          <div style={{ background: "#fff8e6", borderRadius: "16px", padding: "28px", border: "2px solid #ffe88a" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 800, color: DARK, marginBottom: "10px" }}>T1 Personal Tax Return</h2>
            <p style={{ color: "#6B7280", lineHeight: 1.7, fontSize: "14px" }}>Business owners have complex T1s — shareholder dividends, self-employment income, home office deductions, vehicle expenses. A CPA finds deductions a generic tax app misses every time.</p>
          </div>
        </div>
      
      </div></section>

      <section style={{ padding: "60px 24px", background: "linear-gradient(135deg, #F9FAFB, #EFF6FF)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ background: `linear-gradient(135deg, ${DARK}, #1a3a5c)`, borderRadius: "20px", padding: "36px", textAlign: "center" }}>
            <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#fff", marginBottom: "24px" }}>✅ What's Included</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
              {["T2 corporate return preparation", "Tax minimization strategies", "Capital cost allowance optimization", "Small business deduction", "Up to 5 personal T1 returns", "RRSP & TFSA optimization", "Home office & vehicle deductions", "CRA e-filing with confirmation"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "10px", background: "rgba(255,255,255,0.08)", borderRadius: "10px", padding: "12px 16px" }}>
                  <span style={{ color: GOLD, fontSize: "16px", flexShrink: 0 }}>✓</span>
                  <span style={{ color: "#fff", fontSize: "13px", fontWeight: 600 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 24px", background: `linear-gradient(135deg, ${BLUE}, #0d4f8a)`, textAlign: "center" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#fff", marginBottom: "12px" }}>Tax Season Starts Here.</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "15px", marginBottom: "24px" }}>T2 from $800. T1 from $90. Or included in your monthly Peace of Mind plan.</p>
          <a href="/book" style={{ background: GOLD, color: DARK, fontWeight: 900, padding: "14px 28px", borderRadius: "50px", textDecoration: "none", fontSize: "15px" }}>Book Free Consultation →</a>
        </div>
      </section>

      <footer style={{ background: "#0a1628", padding: "20px", textAlign: "center", color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>
        © 2026 GO-GET Inc. | Saskatoon & Regina, SK | <a href="/" style={{ color: GOLD, textDecoration: "none" }}>Home</a> · <a href="/services" style={{ color: GOLD, textDecoration: "none" }}>All Services</a>
      </footer>
    </div>
  );
}