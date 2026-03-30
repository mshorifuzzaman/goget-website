import React, { useEffect } from 'react';
import { useState } from "react";
import { Lead } from "@/api/entities";

const DARK = "#0d2137";
const BLUE = "#1a73b5";
const GOLD = "#F5C842";

export default function ServiceBookkeeping() {
  React.useEffect(() => {
    document.title = "Small Business Bookkeeping Services in Saskatchewan | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Professional bookkeeping for Saskatchewan small businesses. Accurate records, bank reconciliations, financial statements, and CRA-ready books. Flat monthly rate.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Small Business Bookkeeping Services in Saskatchewan | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Professional bookkeeping for Saskatchewan small businesses. Accurate records, bank reconciliations, financial statements, and CRA-ready books. Flat monthly rate.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Small Business Bookkeeping Services | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Keep your business finances accurate with our expert monthly bookkeeping services for small businesses.";
  }, []);

  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await Lead.create({ ...form, lead_type: "Contact Form", status: "New", source_page: "ServiceBookkeeping", business_type: "Bookkeeping" });
    } catch (err) { console.log(err); }
    setSent(true);
  };

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: "#0D2137" }}>
      <div style={{ background: "linear-gradient(90deg, #1a73b5, #17a2b8)", padding: "10px 0", textAlign: "center" }}>
        <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>
          📞 +1 (306) 227-5905 &nbsp;|&nbsp;
          <a href="/" style={{ color: GOLD, textDecoration: "none", fontWeight: 700 }}>← Back to Home</a>
        </span>
      </div>
      

      {/* HERO */}
      <section style={{ background: `linear-gradient(135deg, ${DARK} 0%, ${BLUE} 100%)`, padding: "80px 24px 60px", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          
          <span style={{ background: "rgba(245,200,66,0.15)", color: GOLD, padding: "6px 18px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>PROFESSIONAL BOOKKEEPING</span>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginTop: "16px", marginBottom: "18px", lineHeight: 1.2 }}>
            Saskatchewan's Most Trusted<br />Bookkeeping Service
          </h1>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "18px", lineHeight: 1.7, maxWidth: "640px", margin: "0 auto 28px" }}>
            Accurate, up-to-date books — reconciled weekly. Transaction categorization, AP/AR, financial statements, and QuickBooks Online management. CRA-ready, always.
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

      {/* SEO Keywords */}
      <div style={{ background: "#F9FAFB", padding: "18px 24px", borderBottom: "1px solid #e0eaf5" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
          {["bookkeeping Saskatchewan", "small business bookkeeping Saskatoon", "bookkeeping service Regina", "monthly bookkeeping Canada", "QuickBooks bookkeeper SK"].map(k => (
            <span key={k} style={{ background: "#E5E7EB", color: BLUE, padding: "4px 14px", borderRadius: "50px", fontSize: "12px", fontWeight: 600 }}>{k}</span>
          ))}
        </div>
      </div>

      {/* What & Why */}
      <section style={{ padding: "60px 24px", background: "url(https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1400&q=80&fit=crop) center/cover no-repeat" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 38, 0.72)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
          <div style={{ background: "#F9FAFB", borderRadius: "16px", padding: "28px", border: "2px solid #E5E7EB" }}>
            <div style={{ fontSize: "28px", marginBottom: "10px" }}>🔍</div>
            <h2 style={{ fontSize: "18px", fontWeight: 800, color: DARK, marginBottom: "10px" }}>What Is Professional Bookkeeping?</h2>
            <p style={{ color: "#6B7280", lineHeight: 1.7, fontSize: "14px" }}>Bookkeeping is the foundation of every healthy business. It means recording every transaction, categorizing income and expenses, and reconciling your bank accounts so your numbers always match reality. Without it, you're flying blind.</p>
          </div>
          <div style={{ background: "#fff8e6", borderRadius: "16px", padding: "28px", border: "2px solid #ffe88a" }}>
            <div style={{ fontSize: "28px", marginBottom: "10px" }}>⚡</div>
            <h2 style={{ fontSize: "18px", fontWeight: 800, color: DARK, marginBottom: "10px" }}>Why It Matters</h2>
            <p style={{ color: "#6B7280", lineHeight: 1.7, fontSize: "14px" }}>CRA audits, GST/PST filings, payroll remittances, and T2 corporate returns all depend on accurate books. Messy bookkeeping leads to penalties, missed deductions, and sleepless nights. Clean books = peace of mind.</p>
          </div>
        </div>
      
      </div></section>

      {/* What's Included */}
      <section style={{ padding: "60px 24px", background: "linear-gradient(135deg, #F9FAFB, #EFF6FF)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ background: `linear-gradient(135deg, ${DARK}, #1a3a5c)`, borderRadius: "20px", padding: "36px", textAlign: "center" }}>
            <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#fff", marginBottom: "24px" }}>✅ What's Included</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
              {["Weekly transaction categorization", "Bank & credit card reconciliation", "Expense tracking & reporting", "Month-end financial summaries", "QuickBooks Online management", "CRA-ready records year-round", "Accounts payable & receivable", "Custom chart of accounts setup"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "10px", background: "rgba(255,255,255,0.08)", borderRadius: "10px", padding: "12px 16px" }}>
                  <span style={{ color: GOLD, fontSize: "16px", flexShrink: 0 }}>✓</span>
                  <span style={{ color: "#fff", fontSize: "13px", fontWeight: 600 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section style={{ padding: "60px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ background: "#f0fff4", borderRadius: "16px", padding: "28px", border: "2px solid #b2f5c8" }}>
            <div style={{ fontSize: "28px", marginBottom: "10px" }}>🎯</div>
            <h2 style={{ fontSize: "18px", fontWeight: 800, color: DARK, marginBottom: "8px" }}>Who Is This For?</h2>
            <p style={{ color: "#1F2937", lineHeight: 1.7, fontSize: "15px" }}>Saskatchewan small businesses, retail stores, restaurants, contractors, care homes, gyms, automotive shops — any business owner who wants professional, CRA-compliant books without the stress of doing it themselves.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "60px 24px", background: "#F9FAFB" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 900, color: DARK, marginBottom: "24px", textAlign: "center" }}>Frequently Asked Questions</h2>
          {[
            { q: "How often do you update my books?", a: "Weekly — so you always have an up-to-date view of your finances." },
            { q: "Do I need QuickBooks?", a: "We include a QBO subscription with our Pro and Enterprise plans. We handle the setup too." },
            { q: "Can you catch up on old books?", a: "Yes. We offer catch-up bookkeeping for businesses that have fallen behind — from $499." },
          ].map((f, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: "14px", padding: "22px 24px", border: "2px solid #E5E7EB", marginBottom: "12px" }}>
              <div style={{ fontWeight: 800, color: DARK, fontSize: "15px", marginBottom: "8px" }}>Q: {f.q}</div>
              <div style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7 }}>A: {f.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "60px 24px", background: `linear-gradient(135deg, ${BLUE}, #0d4f8a)`, textAlign: "center" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#fff", marginBottom: "12px" }}>Ready to Get Your Books in Order?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "15px", marginBottom: "24px" }}>Book a free consultation with a Go-Get CPA today. Serving Regina, Saskatoon, and all of Saskatchewan.</p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/book" style={{ background: GOLD, color: DARK, fontWeight: 900, padding: "14px 28px", borderRadius: "50px", textDecoration: "none", fontSize: "15px" }}>Book Free Consultation →</a>
            <a href="tel:+13062275905" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", fontWeight: 700, padding: "14px 28px", borderRadius: "50px", textDecoration: "none", fontSize: "15px", border: "2px solid rgba(255,255,255,0.3)" }}>📞 Call Now</a>
          </div>
        </div>
      </section>

      {/* Related Pages */}
      <section style={{ padding: "44px 24px", background: "#EFF6FF" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <h3 style={{ textAlign: "center", fontSize: "18px", fontWeight: 900, color: DARK, marginBottom: "20px" }}>Related Services</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
            {[
              { icon: "💼", label: "Payroll Management", href: "/servicepayroll", sub: "T4s, CRA remittances, ROE" },
              { icon: "📋", label: "Tax Returns", href: "/services", sub: "T1 & T2 corporate returns" },
              { icon: "📊", label: "GST/PST Filing", href: "/services", sub: "Monthly & quarterly" },
              { icon: "💰", label: "Pricing & Plans", href: "/pricing", sub: "Flat-rate packages" },
            ].map(l => (
              <a key={l.label} href={l.href} style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
                <span style={{ fontSize: "20px" }}>{l.icon}</span>
                <div><div style={{ fontWeight: 700, color: DARK, fontSize: "13px" }}>{l.label}</div><div style={{ color: "#6B7280", fontSize: "11px" }}>{l.sub}</div></div>
                <span style={{ marginLeft: "auto", color: BLUE, fontWeight: 900 }}>→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer style={{ background: "#0a1628", padding: "20px", textAlign: "center", color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>
        © 2026 GO-GET Inc. | Saskatoon & Regina, Saskatchewan | +1 (306) 227-5905 | Info@Go-Get.ca
        <span style={{ margin: "0 10px" }}>|</span>
        <a href="/" style={{ color: GOLD, textDecoration: "none" }}>Home</a>
        <span style={{ margin: "0 8px" }}>·</span>
        <a href="/services" style={{ color: GOLD, textDecoration: "none" }}>All Services</a>
      </footer>
    </div>
  );
}