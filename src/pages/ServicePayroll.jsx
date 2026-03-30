import React, { useEffect } from 'react';
const DARK = "#0d2137";
const BLUE = "#1a73b5";
const GOLD = "#F5C842";

export default function ServicePayroll() {
  React.useEffect(() => {
    document.title = "Payroll Management Services for Saskatchewan Businesses | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Reliable payroll processing, T4 preparation, ROE filing, and CRA remittances for Saskatchewan businesses. Accurate, on-time, every time.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Payroll Management Services for Saskatchewan Businesses | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Reliable payroll processing, T4 preparation, ROE filing, and CRA remittances for Saskatchewan businesses. Accurate, on-time, every time.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Reliable Payroll Management Services | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Ensure employees are paid accurately and on time with our reliable payroll and CRA compliance services.";
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: "#0D2137" }}>
      <div style={{ background: "linear-gradient(90deg, #1a73b5, #17a2b8)", padding: "10px 0", textAlign: "center" }}>
        <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>
          📞 +1 (306) 227-5905 &nbsp;|&nbsp;
          <a href="/" style={{ color: GOLD, textDecoration: "none", fontWeight: 700 }}>← Back to Home</a>
        </span>
      </div>
      

      <section style={{ background: `linear-gradient(135deg, ${DARK}, ${BLUE})`, padding: "80px 24px 60px", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          
          <span style={{ background: "rgba(245,200,66,0.15)", color: GOLD, padding: "6px 18px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>PAYROLL MANAGEMENT</span>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginTop: "16px", marginBottom: "18px", lineHeight: 1.2 }}>
            Full-Service Payroll<br />for Saskatchewan Businesses
          </h1>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", lineHeight: 1.7, maxWidth: "640px", margin: "0 auto 28px" }}>
            On-time, accurate payroll processing. T4 preparation, PD7A CRA remittances, ROE filing, WCB compliance, and IRCC/SINP support — all handled for you.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/book" style={{ background: GOLD, color: DARK, padding: "14px 28px", borderRadius: "10px", fontWeight: 900, fontSize: "15px", textDecoration: "none" }}>Book Free Consultation →</a>
            <a href="/pricing" style={{ background: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.3)", color: "#fff", padding: "14px 28px", borderRadius: "10px", fontWeight: 700, fontSize: "15px", textDecoration: "none" }}>View Pricing →</a>
          </div>
              <div style={{ marginTop: "8px" }}>
                <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                  <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
                </a>
              </div>
        </div>
      </section>

      <div style={{ background: "#F9FAFB", padding: "18px 24px", borderBottom: "1px solid #e0eaf5" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
          {["payroll management Saskatchewan", "payroll service Regina", "payroll outsourcing Saskatoon", "small business payroll Canada", "T4 payroll CRA SK"].map(k => (
            <span key={k} style={{ background: "#E5E7EB", color: BLUE, padding: "4px 14px", borderRadius: "50px", fontSize: "12px", fontWeight: 600 }}>{k}</span>
          ))}
        </div>
      </div>

      <section style={{ padding: "60px 24px", background: "url(https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1400&q=80&fit=crop) center/cover no-repeat" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 38, 0.70)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
          <div style={{ background: "#F9FAFB", borderRadius: "16px", padding: "28px", border: "2px solid #E5E7EB" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 800, color: DARK, marginBottom: "10px" }}>🔍 What Is Full Payroll Management?</h2>
            <p style={{ color: "#6B7280", lineHeight: 1.7, fontSize: "14px" }}>Payroll management covers calculating employee wages, deducting CPP, EI, and income tax, remitting those deductions to CRA on time, issuing pay stubs, and filing year-end T4s. It's complex, time-sensitive, and non-negotiable.</p>
          </div>
          <div style={{ background: "#fff8e6", borderRadius: "16px", padding: "28px", border: "2px solid #ffe88a" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 800, color: DARK, marginBottom: "10px" }}>⚡ Why It Matters</h2>
            <p style={{ color: "#6B7280", lineHeight: 1.7, fontSize: "14px" }}>CRA payroll audits are common and costly. Late remittances attract daily interest. Missing T4s mean penalties per slip. For businesses with newcomer employees, IRCC/SINP compliance adds another layer of complexity.</p>
          </div>
        </div>
      
      </div></section>

      <section style={{ padding: "60px 24px", background: "linear-gradient(135deg, #F9FAFB, #EFF6FF)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ background: `linear-gradient(135deg, ${DARK}, #1a3a5c)`, borderRadius: "20px", padding: "36px", textAlign: "center" }}>
            <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#fff", marginBottom: "24px" }}>✅ What's Included</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
              {["Full payroll calculation & processing", "CRA remittances (PD7A)", "T4 slip preparation & filing", "Record of Employment (ROE)", "WCB reporting & compliance", "IRCC/SINP compliance support", "Pay stub generation", "Direct deposit setup"].map(item => (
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
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#fff", marginBottom: "12px" }}>Ready to Outsource Your Payroll?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "15px", marginBottom: "24px" }}>Payroll add-on starts at $11/mo + $6/employee. Enterprise includes all payroll at no extra cost.</p>
          <a href="/book" style={{ background: GOLD, color: DARK, fontWeight: 900, padding: "14px 28px", borderRadius: "50px", textDecoration: "none", fontSize: "15px" }}>Book Free Consultation →</a>
        </div>
      </section>

      <footer style={{ background: "#0a1628", padding: "20px", textAlign: "center", color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>
        © 2026 GO-GET Inc. | Saskatoon & Regina, SK | <a href="/" style={{ color: GOLD, textDecoration: "none" }}>Home</a> · <a href="/services" style={{ color: GOLD, textDecoration: "none" }}>All Services</a>
      </footer>
    </div>
  );
}