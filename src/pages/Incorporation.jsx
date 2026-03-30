import React, { useEffect } from 'react';
import { useState } from "react";

const NAV = "#0d2137";
const GOLD = "#F5C842";
const BLUE = "#1a73b5";

const SERVICES = [
  {
    slug: "business-incorporation",
    icon: "🏢",
    price: "Federal $500 · Combined $900 · + Govt Fees",
    badge: "MOST POPULAR",
    title: "Business Incorporation — Saskatchewan",
    headline: "Incorporate Your Business in Saskatchewan",
    metaDesc: "Go-Get Inc. handles full business incorporation in Saskatchewan — federal or provincial. Federal from $500 + govt fees. Combined from $900 + govt fees. CPAs in Regina & Saskatoon.",
    keywords: ["incorporate business Saskatchewan", "business incorporation Regina", "incorporate company Saskatoon", "how to incorporate Saskatchewan", "corporation setup Saskatchewan CPA", "federal vs provincial incorporation Canada"],
    hero: "Incorporating your business is one of the most important financial decisions you'll make. Our CPAs handle everything — name search, articles, CRA registration — so you're set up right the first time.",
    whatIs: "Incorporation is the legal process of creating a separate corporate entity for your business. A corporation (Inc., Ltd., or Corp.) is legally distinct from you — it can own assets, sign contracts, and is taxed separately from personal income.",
    whyMatters: "Incorporating can save Saskatchewan business owners thousands in taxes through income splitting, the small business deduction, and deferred taxation. It also protects your personal assets from business liabilities — a key reason most growing businesses incorporate.",
    benefits: [
      { icon: "💰", title: "Tax Savings", desc: "Access the 9% small business tax rate (vs. up to 53% personal marginal rate). Keep more of what you earn." },
      { icon: "🛡️", title: "Liability Protection", desc: "Your personal assets (home, car, savings) are protected from business debts and lawsuits." },
      { icon: "📈", title: "Credibility", desc: "\"Inc.\" signals permanence and professionalism. Clients, suppliers, and banks treat corporations differently." },
      { icon: "🔄", title: "Income Splitting", desc: "Pay dividends to family shareholders and reduce your household tax bill legally." },
      { icon: "🏦", title: "Easier Financing", desc: "Banks and investors prefer dealing with corporations — better access to credit and investment." },
      { icon: "🌱", title: "Business Continuity", desc: "A corporation continues to exist even if ownership changes — great for succession planning." },
    ],
    included: [
      "NUANS name search & reservation",
      "Articles of incorporation filing",
      "Federal or provincial incorporation",
      "Initial corporate minute book setup",
      "CRA Business Number registration",
      "Corporate profile & organization",
      "Shareholder & director setup",
      "Post-incorporation CRA registrations",
    ],
    process: [
      { step: "1", title: "Free Consultation", desc: "We assess your situation and recommend federal vs. provincial incorporation, share structure, and optimal setup." },
      { step: "2", title: "Name Search & Reservation", desc: "We conduct a NUANS search to confirm your corporate name is available and reserve it." },
      { step: "3", title: "Articles of Incorporation", desc: "We prepare and file your articles with the appropriate registry — Saskatchewan or Corporations Canada." },
      { step: "4", title: "CRA Setup", desc: "We register your corporation with CRA for a Business Number, HST/GST, payroll, and corporate accounts as needed." },
      { step: "5", title: "You're Incorporated", desc: "You receive your certificate of incorporation and minute book. You're officially in business." },
    ],
    faq: [
      { q: "Federal or provincial incorporation — which is better?", a: "Provincial (Saskatchewan) is cheaper and simpler if you operate only in Saskatchewan. Federal gives you name protection across Canada and is better if you plan to expand nationally." },
      { q: "How long does incorporation take?", a: "Typically 3–7 business days from start to finish. Rush processing is available." },
      { q: "What are the government fees?", a: "Saskatchewan provincial: ~$265. Federal (Corporations Canada): ~$200 online. These are in addition to our service fee." },
      { q: "Do I need a lawyer to incorporate?", a: "No — CPAs can handle the incorporation process. We handle it as part of your accounting relationship so your tax setup is right from day one." },
      { q: "Should I incorporate now or wait?", a: "Generally, if your business earns more than $50,000–$80,000/year, incorporation starts making financial sense. We'll give you an honest assessment during your free consult." },
    ],
  },
  {
    slug: "name-registration",
    icon: "📋",
    price: "$99 + govt fees",
    badge: null,
    title: "Business Name Registration — Saskatchewan",
    headline: "Register Your Business Name in Saskatchewan",
    metaDesc: "Register a trade name or sole proprietorship in Saskatchewan with Go-Get Inc. Fast, accurate, and affordable business name registration in Regina & Saskatoon.",
    keywords: ["business name registration Saskatchewan", "register trade name Saskatchewan", "sole proprietor registration Regina", "business registration Saskatoon", "register business name Canada", "DBA registration Saskatchewan"],
    hero: "Before you open your doors, your business name needs to be legally registered in Saskatchewan. We handle the paperwork so you can focus on what you do best.",
    whatIs: "Business name registration (also called a trade name or DBA — 'doing business as') is the process of officially registering your operating name with ISC (Information Services Corporation) in Saskatchewan. It's required for sole proprietors and partnerships operating under a name other than their own legal name.",
    whyMatters: "Operating under an unregistered name is technically illegal in Saskatchewan and can prevent you from opening a business bank account, signing contracts, or applying for government programs. Registration also gives you legal standing to use the name in your province.",
    benefits: [
      { icon: "✅", title: "Legal Compliance", desc: "Operate your business legally under your chosen trade name in Saskatchewan." },
      { icon: "🏦", title: "Open a Business Account", desc: "Banks require proof of registration before opening a business bank account." },
      { icon: "📜", title: "Sign Contracts", desc: "Use your registered business name on invoices, contracts, and legal documents." },
      { icon: "🔍", title: "Name Search", desc: "We check that your name is available and doesn't conflict with existing registrations." },
      { icon: "⚡", title: "Fast Turnaround", desc: "Most registrations are completed within 1–2 business days." },
      { icon: "🔄", title: "Renewal Included", desc: "We remind you when your 5-year registration renewal is due." },
    ],
    included: [
      "Business name availability search",
      "ISC registration filing",
      "Certificate of registration",
      "Registered name documentation",
      "CRA Business Number guidance",
      "Renewal reminder at year 4",
    ],
    process: [
      { step: "1", title: "Name Search", desc: "We search ISC's registry to confirm your business name is available for registration." },
      { step: "2", title: "Registration Filing", desc: "We prepare and submit your name registration with ISC — Saskatchewan's official corporate registry." },
      { step: "3", title: "Certificate Issued", desc: "You receive your official certificate of registration — your business name is now protected in Saskatchewan." },
      { step: "4", title: "Next Steps", desc: "We advise on CRA registration, GST/HST, and any other compliance requirements for your business type." },
    ],
    faq: [
      { q: "What's the difference between name registration and incorporation?", a: "Name registration protects your trade name as a sole proprietor or partnership. Incorporation creates a separate legal entity (a corporation). Incorporation offers more tax and liability benefits." },
      { q: "How long does registration last?", a: "Saskatchewan business name registrations are valid for 5 years and must be renewed." },
      { q: "What are the government fees?", a: "ISC charges approximately $65 for a new registration. This is in addition to our $100 service fee." },
      { q: "Can I register a name that's already in use?", a: "No — we check availability first. If your preferred name is taken, we'll suggest alternatives." },
    ],
  },
  {
    slug: "cra-account-setup",
    icon: "🏛️",
    price: "$150",
    badge: null,
    title: "CRA Account Setup & Registration",
    headline: "CRA Business Number & Account Setup — Saskatchewan",
    metaDesc: "Go-Get Inc. sets up your CRA Business Number, GST/HST, payroll, and corporate accounts. Proper CRA setup from day one — Regina & Saskatoon.",
    keywords: ["CRA business number registration Saskatchewan", "CRA account setup Canada", "GST registration Saskatchewan", "CRA My Business Account setup", "business number Canada", "payroll account CRA setup Regina"],
    hero: "Getting your CRA accounts set up correctly from the start avoids costly fixes later. We handle your Business Number, GST/HST, payroll, and corporate accounts in one go.",
    whatIs: "A CRA Business Number (BN) is your company's unique 9-digit identifier with the Canada Revenue Agency. It's the foundation for all your CRA accounts — GST/HST, payroll deductions, corporate income tax, and import/export accounts.",
    whyMatters: "Many new businesses set up CRA accounts incorrectly — wrong fiscal year, missing program accounts, or incorrect business structure. Fixing these errors later costs time and money. Getting it right from day one is critical.",
    benefits: [
      { icon: "🔢", title: "Business Number", desc: "Your unique CRA identifier — required for all tax filings, contracts, and government dealings." },
      { icon: "🧾", title: "GST/HST Account", desc: "Required if your revenue exceeds $30,000 — or if you want to claim input tax credits before then." },
      { icon: "💰", title: "Payroll Account", desc: "Required the moment you hire your first employee — for CPP, EI, and income tax remittances." },
      { icon: "🏢", title: "Corporate Tax Account", desc: "For filing T2 corporate returns and managing instalments." },
      { icon: "🖥️", title: "My Business Account", desc: "We set up CRA My Business Account access so you (and we) can manage everything online." },
      { icon: "📅", title: "Correct Fiscal Year", desc: "We set your fiscal year correctly from the start to optimize your tax planning." },
    ],
    included: [
      "CRA Business Number registration",
      "GST/HST account setup",
      "Payroll deduction account (if applicable)",
      "Corporate income tax account",
      "CRA My Business Account access",
      "Authorized representative setup",
      "Fiscal year optimization advice",
      "First-filing deadline calendar",
    ],
    process: [
      { step: "1", title: "Intake & Review", desc: "We review your business structure, revenue, and employee situation to determine which CRA accounts you need." },
      { step: "2", title: "BN Registration", desc: "We register your Business Number with CRA online or by phone — same day in most cases." },
      { step: "3", title: "Program Accounts", desc: "We open the specific program accounts you need: RT (GST), RP (payroll), RC (corporate income tax)." },
      { step: "4", title: "My Business Account", desc: "We set up online access and authorize ourselves as your representative for ongoing monitoring." },
    ],
    faq: [
      { q: "Do I need a BN if I'm a sole proprietor?", a: "Yes, if you earn over $30,000/year (GST registration required) or have employees. We help you determine the right threshold." },
      { q: "Can you do this if I just incorporated?", a: "Absolutely — CRA account setup is typically done immediately after incorporation and is often bundled together." },
      { q: "How long does setup take?", a: "Same day to 2 business days. CRA online registration is fast; phone registration for certain accounts may take longer." },
      { q: "What is an 'authorized representative'?", a: "It means we can call CRA on your behalf, view your account, and respond to notices — without you needing to be on hold for hours." },
    ],
  },
];

function ServiceDetail({ service, onBack }) {
  React.useEffect(() => {
    document.title = "Business Incorporation Services in Saskatchewan | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Register your Saskatchewan business with Go-Get. Articles of incorporation, CRA account setup, minute books, and business name registration. Fast and affordable.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Business Incorporation Services in Saskatchewan | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Register your Saskatchewan business with Go-Get. Articles of incorporation, CRA account setup, minute books, and business name registration. Fast and affordable.";
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "#222" }}>
      <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "60px 24px 50px", textAlign: "center" }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", padding: "8px 18px", borderRadius: "50px", cursor: "pointer", fontSize: "13px", marginBottom: "24px" }}>← Incorporation Services</button>
        <div style={{ fontSize: "52px", marginBottom: "12px" }}>{service.icon}</div>
        {service.badge && <div style={{ background: GOLD, color: NAV, fontWeight: 900, fontSize: "11px", padding: "4px 14px", borderRadius: "50px", display: "inline-block", marginBottom: "12px", letterSpacing: "1px" }}>{service.badge}</div>}
        <h1 style={{ fontSize: "clamp(22px, 4vw, 40px)", fontWeight: 900, color: "#fff", maxWidth: "760px", margin: "0 auto 12px", lineHeight: 1.2 }}>{service.headline}</h1>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "16px", maxWidth: "620px", margin: "0 auto 16px", lineHeight: 1.6 }}>{service.hero}</p>
        <div style={{ background: "rgba(245,200,66,0.15)", border: "2px solid rgba(245,200,66,0.4)", borderRadius: "14px", display: "inline-block", padding: "10px 28px", marginBottom: "24px" }}>
          <span style={{ color: GOLD, fontWeight: 900, fontSize: "22px" }}>{service.price}</span>
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", marginLeft: "8px" }}>flat fee</span>
        </div>
        <br />
        <a href="/book" style={{ display: "inline-block", background: GOLD, color: NAV, fontWeight: 900, padding: "14px 32px", borderRadius: "50px", textDecoration: "none", fontSize: "15px" }}>Book Free Consultation →</a>
      </div>

      {/* SEO keywords */}
      <div style={{ background: "#F9FAFB", padding: "14px 24px", borderBottom: "1px solid #e0eaf5" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
          {service.keywords.map(k => <span key={k} style={{ background: "#E5E7EB", color: BLUE, padding: "3px 12px", borderRadius: "50px", fontSize: "11px", fontWeight: 600 }}>{k}</span>)}
        </div>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 24px" }}>

        {/* What is / Why it matters */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "40px" }}>
          <div style={{ background: "#F9FAFB", borderRadius: "16px", padding: "28px", border: "2px solid #E5E7EB" }}>
            <div style={{ fontSize: "28px", marginBottom: "10px" }}>🔍</div>
            <h2 style={{ fontSize: "17px", fontWeight: 800, color: NAV, marginBottom: "10px" }}>What Is It?</h2>
            <p style={{ color: "#6B7280", lineHeight: 1.7, fontSize: "14px" }}>{service.whatIs}</p>
          </div>
          <div style={{ background: "#fff8e6", borderRadius: "16px", padding: "28px", border: "2px solid #ffe88a" }}>
            <div style={{ fontSize: "28px", marginBottom: "10px" }}>⚡</div>
            <h2 style={{ fontSize: "17px", fontWeight: 800, color: NAV, marginBottom: "10px" }}>Why It Matters</h2>
            <p style={{ color: "#6B7280", lineHeight: 1.7, fontSize: "14px" }}>{service.whyMatters}</p>
          </div>
        </div>

        {/* Benefits */}
        <h2 style={{ fontSize: "22px", fontWeight: 900, color: NAV, marginBottom: "20px", textAlign: "center" }}>Key Benefits</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px", marginBottom: "40px" }}>
          {service.benefits.map(b => (
            <div key={b.title} style={{ background: "#fff", borderRadius: "14px", padding: "20px", border: "2px solid #E5E7EB", boxShadow: "0 2px 10px rgba(26,115,181,0.05)" }}>
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>{b.icon}</div>
              <div style={{ fontWeight: 800, color: NAV, fontSize: "14px", marginBottom: "6px" }}>{b.title}</div>
              <div style={{ color: "#666", fontSize: "13px", lineHeight: 1.6 }}>{b.desc}</div>
            </div>
          ))}
        </div>

        {/* Process */}
        <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, borderRadius: "20px", padding: "36px", marginBottom: "40px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 900, color: "#fff", marginBottom: "24px", textAlign: "center" }}>How It Works</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {service.process.map(p => (
              <div key={p.step} style={{ display: "flex", gap: "16px", alignItems: "flex-start", background: "rgba(255,255,255,0.07)", borderRadius: "12px", padding: "16px 20px" }}>
                <div style={{ background: GOLD, color: NAV, fontWeight: 900, fontSize: "14px", width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{p.step}</div>
                <div>
                  <div style={{ color: "#fff", fontWeight: 800, fontSize: "14px", marginBottom: "4px" }}>{p.title}</div>
                  <div style={{ color: "rgba(255,255,255,0.75)", fontSize: "13px", lineHeight: 1.6 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Included */}
        <h2 style={{ fontSize: "20px", fontWeight: 900, color: NAV, marginBottom: "16px", textAlign: "center" }}>✅ What's Included</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "10px", marginBottom: "40px" }}>
          {service.included.map(item => (
            <div key={item} style={{ display: "flex", gap: "10px", alignItems: "center", background: "#EFF6FF", borderRadius: "10px", padding: "12px 16px", border: "1px solid #d0e8fa" }}>
              <span style={{ color: BLUE, fontWeight: 900 }}>✓</span>
              <span style={{ color: "#1F2937", fontSize: "13px", fontWeight: 600 }}>{item}</span>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <h2 style={{ fontSize: "20px", fontWeight: 900, color: NAV, marginBottom: "20px", textAlign: "center" }}>Frequently Asked Questions</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "40px" }}>
          {service.faq.map((f, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: "14px", padding: "20px 24px", border: "2px solid #E5E7EB" }}>
              <div style={{ fontWeight: 800, color: NAV, fontSize: "14px", marginBottom: "8px" }}>Q: {f.q}</div>
              <div style={{ color: "#6B7280", fontSize: "13px", lineHeight: 1.7 }}>A: {f.a}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ background: `linear-gradient(135deg, ${BLUE}, #0d4f8a)`, borderRadius: "20px", padding: "40px 32px", textAlign: "center" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#fff", marginBottom: "10px" }}>Ready to Get Started?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px", marginBottom: "22px" }}>Book a free 15-minute consultation with a Go-Get CPA. Serving Regina, Saskatoon, and all of Saskatchewan.</p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/book" style={{ background: GOLD, color: NAV, fontWeight: 900, padding: "13px 26px", borderRadius: "50px", textDecoration: "none", fontSize: "14px" }}>Book Free Consultation →</a>
            <a href="tel:+13062275905" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", fontWeight: 700, padding: "13px 26px", borderRadius: "50px", textDecoration: "none", fontSize: "14px", border: "2px solid rgba(255,255,255,0.3)" }}>📞 (306) 227-5905</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Incorporation() {
  // SEO meta
  React.useEffect(() => {
    document.title = "Business Incorporation Services | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Start right. We provide expert guidance, document prep, and processing for seamless business incorporation.";
  }, []);

      const [cfName, setCfName] = useState("");
  const [cfEmail, setCfEmail] = useState("");
  const [cfPhone, setCfPhone] = useState("");
  const [cfBiz, setCfBiz] = useState("");
  const [cfMsg, setCfMsg] = useState("");
  const [cfSent, setCfSent] = useState(false);
  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [selected, setSelected] = useState(null);
  if (selected) return <ServiceDetail service={selected} onBack={() => setSelected(null)} />;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", minHeight: "100vh", background: "#F9FAFB" }}>
      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "64px 24px 56px", textAlign: "center" }}>
        <span style={{ background: "rgba(245,200,66,0.15)", color: GOLD, padding: "6px 18px", borderRadius: "50px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px" }}>INCORPORATION & SETUP</span>
        <h1 style={{ fontSize: "clamp(26px, 4vw, 46px)", fontWeight: 900, color: "#fff", margin: "16px 0 12px", lineHeight: 1.2 }}>Start Your Business Right.<br />Saskatchewan Incorporation Services.</h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "16px", maxWidth: "600px", margin: "0 auto 28px" }}>From business name registration to full incorporation and CRA setup — Go-Get's CPAs handle every step so your business launches on solid legal and tax footing.</p>
        <a href="/book" style={{ display: "inline-block", background: GOLD, color: NAV, fontWeight: 900, padding: "14px 32px", borderRadius: "50px", textDecoration: "none", fontSize: "15px" }}>Book Free Incorporation Consult →</a>
      </div>

      {/* Should I Incorporate? */}
      <div style={{ background: "#fff", padding: "48px 24px", borderBottom: "1px solid #E5E7EB" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 900, color: NAV, marginBottom: "12px" }}>Should You Incorporate?</h2>
          <p style={{ color: "#666", fontSize: "15px", marginBottom: "32px", maxWidth: "640px", margin: "0 auto 32px" }}>Incorporation isn't right for everyone — but for many Saskatchewan business owners, it's a game-changer. Here's a quick guide:</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
            {[
              { icon: "✅", label: "Incorporate if...", color: "#f0fff4", border: "#b2f5c8", items: ["You earn $50,000+ net profit/year", "You want to reduce personal tax", "You have business liability risk", "You plan to grow or hire staff", "You want credibility with banks/clients"] },
              { icon: "⏳", label: "Wait if...", color: "#fff8e6", border: "#ffe88a", items: ["You're just starting out (under $30K revenue)", "You're testing a business idea", "Your business has high personal deductions", "You prefer simplicity over tax optimization"] },
            ].map(col => (
              <div key={col.label} style={{ background: col.color, borderRadius: "16px", padding: "24px", border: `2px solid ${col.border}`, textAlign: "left" }}>
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>{col.icon}</div>
                <div style={{ fontWeight: 900, color: NAV, fontSize: "16px", marginBottom: "14px" }}>{col.label}</div>
                {col.items.map(i => <div key={i} style={{ color: "#374151", fontSize: "13px", marginBottom: "8px", display: "flex", gap: "8px" }}><span>•</span><span>{i}</span></div>)}
              </div>
            ))}
          </div>
          <p style={{ color: "#6B7280", fontSize: "13px", marginTop: "20px" }}>Not sure? <a href="/book" style={{ color: BLUE, fontWeight: 700 }}>Book a free 15-min consult</a> — we'll give you an honest recommendation.</p>
        </div>
      </div>

      {/* Services Grid */}
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "48px 24px" }}>
        <h2 style={{ fontSize: "24px", fontWeight: 900, color: NAV, textAlign: "center", marginBottom: "32px" }}>Incorporation & Setup Services</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
          {SERVICES.map(s => (
            <div key={s.slug} onClick={() => setSelected(s)}
              style={{ background: "#fff", borderRadius: "20px", border: "2px solid #E5E7EB", cursor: "pointer", overflow: "hidden", boxShadow: "0 2px 12px rgba(26,115,181,0.06)", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 28px rgba(26,115,181,0.14)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(26,115,181,0.06)"; }}>
              <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "24px", display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{ fontSize: "36px" }}>{s.icon}</div>
                <div>
                  {s.badge && <div style={{ background: GOLD, color: NAV, fontSize: "10px", fontWeight: 900, padding: "2px 10px", borderRadius: "50px", display: "inline-block", marginBottom: "4px" }}>{s.badge}</div>}
                  <div style={{ color: "#fff", fontWeight: 900, fontSize: "15px", lineHeight: 1.2 }}>{s.title}</div>
                </div>
              </div>
              <div style={{ padding: "20px" }}>
                <div style={{ color: BLUE, fontWeight: 900, fontSize: "20px", marginBottom: "8px" }}>{s.price}</div>
                <p style={{ color: "#666", fontSize: "13px", lineHeight: 1.6, marginBottom: "14px" }}>{s.whatIs.substring(0, 110)}...</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "14px" }}>
                  {s.keywords.slice(0, 2).map(k => <span key={k} style={{ background: "#E5E7EB", color: BLUE, padding: "3px 10px", borderRadius: "50px", fontSize: "10px", fontWeight: 600 }}>{k}</span>)}
                </div>
                <div style={{ color: BLUE, fontWeight: 700, fontSize: "13px" }}>Learn more →</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust bar */}
      <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "48px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#fff", marginBottom: "20px" }}>Why Incorporate with Go-Get?</h2>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", marginBottom: "32px" }}>
          {["🎓 Licensed CPAs in SK & AB", "⚡ 3–7 Day Turnaround", "🌍 Multilingual Service", "📞 Dedicated Advisor", "✅ CRA Setup Included"].map(t => (
            <div key={t} style={{ background: "rgba(255,255,255,0.1)", borderRadius: "50px", padding: "10px 20px", color: "#fff", fontSize: "13px", fontWeight: 700 }}>{t}</div>
          ))}
        </div>
        <a href="/book" style={{ display: "inline-block", background: GOLD, color: NAV, fontWeight: 900, padding: "14px 32px", borderRadius: "50px", textDecoration: "none", fontSize: "15px" }}>Start My Incorporation →</a>
      </div>

      {/* ── LEAD CAPTURE ── */}
      <section style={{ padding: "56px 24px", background: "url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1400&q=80&fit=crop) center/cover no-repeat" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 38, 0.70)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          
          <h2 style={{ fontSize: "21px", fontWeight: 900, color: "#0d2137", marginBottom: "8px" }}>Free: Should You Incorporate? SK Business Guide</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px", lineHeight: 1.6 }}>Sole prop vs. corporation — the tax math and the exact point where incorporating saves you money in Saskatchewan.</p>
            <div style={{ marginTop: "10px" }}>
              <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
              </a>
            </div>
          {!lcDone ? (
            <form onSubmit={e => { e.preventDefault(); setLcDone(true); }} style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
              <input type="text" placeholder="First name" value={lcName} onChange={e => setLcName(e.target.value)} required
                style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", minWidth: "140px", flex: 1 }} />
              <input type="email" placeholder="Email address" value={lcEmail} onChange={e => setLcEmail(e.target.value)} required
                style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", minWidth: "220px", flex: 2 }} />
              <button type="submit" style={{ background: "#0d2137", color: "#f5c842", padding: "13px 22px", borderRadius: "8px", fontWeight: 900, fontSize: "13px", border: "none", cursor: "pointer" }}>Get My Free Guide →</button>
            </form>
          ) : (
            <div style={{ background: "#0d2137", color: "#f5c842", padding: "16px 28px", borderRadius: "12px", fontWeight: 700, fontSize: "15px" }}>✅ On its way — check your inbox!</div>
          )}
          <p style={{ color: "rgba(0,0,0,0.4)", fontSize: "11px", marginTop: "10px" }}>Go-Get CPAs · SK Only · No spam, ever</p>
        </div>
      
      </div></section>

      {/* ── RELATED PAGES ── */}
      <section style={{ padding: "44px 24px", background: "#EFF6FF" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <h3 style={{ textAlign: "center", fontSize: "18px", fontWeight: 900, color: "#0d2137", marginBottom: "20px" }}>You Might Also Be Looking For</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
            
            <a href="/services" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>📋</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Recurring Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Keep your corp books clean</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/onetimeservices" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🔧</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>One-Time Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>CRA setup, annual returns</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/pricing" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💰</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing & Plans</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Post-incorporation packages</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/addons" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>➕</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Add-On Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Payroll, vCFO & monitoring</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/offer149" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🔥</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>$149/Month Offer</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Self-employed · SK only</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/about" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>👥</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Meet the Team</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Our CPAs & advisors</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT FORM ── */}
      <section id="contact" style={{ padding: "60px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "620px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <h2 style={{ fontSize: "26px", fontWeight: 900, color: "#0d2137", marginBottom: "8px" }}>Book Your Free Consultation</h2>
            <p style={{ color: "#666", fontSize: "14px" }}>No obligation. A Go-Get CPA calls you within 2 business hours.</p>
          </div>
          {!cfSent ? (
            <form onSubmit={e => { e.preventDefault(); setCfSent(true); }} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <input type="text" placeholder="Full Name *" value={cfName} required onChange={e => setCfName(e.target.value)}
                  style={{ padding: "13px 16px", borderRadius: "10px", border: "2px solid #E5E7EB", fontSize: "14px", outline: "none" }}
                  onFocus={e => e.target.style.border="2px solid #1a73b5"} onBlur={e => e.target.style.border="2px solid #E5E7EB"} />
                <input type="email" placeholder="Email Address *" value={cfEmail} required onChange={e => setCfEmail(e.target.value)}
                  style={{ padding: "13px 16px", borderRadius: "10px", border: "2px solid #E5E7EB", fontSize: "14px", outline: "none" }}
                  onFocus={e => e.target.style.border="2px solid #1a73b5"} onBlur={e => e.target.style.border="2px solid #E5E7EB"} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <input type="tel" placeholder="Phone Number *" value={cfPhone} required onChange={e => setCfPhone(e.target.value)}
                  style={{ padding: "13px 16px", borderRadius: "10px", border: "2px solid #E5E7EB", fontSize: "14px", outline: "none" }}
                  onFocus={e => e.target.style.border="2px solid #1a73b5"} onBlur={e => e.target.style.border="2px solid #E5E7EB"} />
                <input type="text" placeholder="Business Name" value={cfBiz} onChange={e => setCfBiz(e.target.value)}
                  style={{ padding: "13px 16px", borderRadius: "10px", border: "2px solid #E5E7EB", fontSize: "14px", outline: "none" }}
                  onFocus={e => e.target.style.border="2px solid #1a73b5"} onBlur={e => e.target.style.border="2px solid #E5E7EB"} />
              </div>
              <textarea placeholder="What do you need help with? (optional)" value={cfMsg} onChange={e => setCfMsg(e.target.value)} rows={3}
                style={{ padding: "13px 16px", borderRadius: "10px", border: "2px solid #E5E7EB", fontSize: "14px", outline: "none", resize: "vertical", fontFamily: "inherit" }}
                onFocus={e => e.target.style.border="2px solid #1a73b5"} onBlur={e => e.target.style.border="2px solid #E5E7EB"} />
              <button type="submit" style={{ background: "linear-gradient(135deg, #1a73b5, #17a2b8)", color: "#fff", fontWeight: 900, fontSize: "15px", padding: "15px", borderRadius: "10px", border: "none", cursor: "pointer", boxShadow: "0 4px 16px rgba(26,115,181,0.3)" }}>
                Book Free Consultation →
              </button>
              <p style={{ textAlign: "center", color: "#6B7280", fontSize: "12px" }}>Or call: <a href="tel:+13062275905" style={{ color: "#1a73b5", fontWeight: 700 }}>(306) 227-5905</a> · <a href="mailto:Info@Go-Get.ca" style={{ color: "#1a73b5", fontWeight: 700 }}>Info@Go-Get.ca</a></p>
            </form>
          ) : (
            <div style={{ background: "#f0fff4", border: "2px solid #48bb78", borderRadius: "16px", padding: "36px", textAlign: "center" }}>
              
              <h3 style={{ color: "#22543d", fontWeight: 900, fontSize: "20px" }}>You're Booked!</h3>
              <p style={{ color: "#276749", fontSize: "14px", marginTop: "8px" }}>A Go-Get CPA will call you within 2 business hours. <a href="tel:+13062275905" style={{ color: "#1a73b5", fontWeight: 700 }}>(306) 227-5905</a></p>
            </div>
          )}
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

    </div>
  );
}
