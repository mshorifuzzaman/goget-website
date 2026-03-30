import React, { useEffect } from 'react';
import { useState } from "react";

const NAV = "#0d2137";
const GOLD = "#F5C842";
const BLUE = "#1a73b5";

const ADDONS = [
  {
    slug: "payroll-addon",
    icon: "💰",
    price: "$11/mo base + $6/employee",
    badge: "MOST POPULAR ADD-ON",
    title: "Payroll Management Add-On",
    headline: "Affordable Payroll Services for Saskatchewan Small Business",
    metaDesc: "Add payroll to your Go-Get plan from just $11/mo + $6/employee. Full payroll management including T4s, PD7A, ROE, and WCB for Saskatchewan businesses.",
    keywords: ["payroll service Saskatchewan", "affordable payroll small business Regina", "payroll add-on accounting Saskatoon", "outsource payroll Saskatchewan", "payroll $6 per employee Canada", "small business payroll service Regina"],
    hero: "Canadian payroll compliance is complex — CPP, EI, income tax, PD7A remittances, ROE, WCB. We handle it all from $11/month base plus just $6 per employee.",
    description: "Our payroll add-on turns one of the most time-consuming compliance tasks into a hands-off, automated process. We calculate every pay run, remit deductions to CRA on time, issue T4s in February, and handle ROE when employees leave. For businesses with newcomer employees, we also handle IRCC and SINP compliance documentation.",
    whatIncluded: [
      { icon: "📊", item: "Payroll calculation & processing (any frequency)" },
      { icon: "🏛️", item: "CRA payroll remittances (PD7A) — on time, every time" },
      { icon: "📄", item: "T4 & T4 Summary preparation and e-filing" },
      { icon: "📋", item: "Record of Employment (ROE) issuance" },
      { icon: "🏗️", item: "WCB annual return & premium calculation" },
      { icon: "🌍", item: "IRCC/SINP employer compliance support" },
      { icon: "💵", item: "Pay stub generation for all employees" },
      { icon: "📅", item: "Statutory holiday pay calculations" },
    ],
    pricing: [
      { employees: "1 employee", monthly: "$17/mo", annual: "$204/yr" },
      { employees: "3 employees", monthly: "$29/mo", annual: "$348/yr" },
      { employees: "5 employees", monthly: "$41/mo", annual: "$492/yr" },
      { employees: "10 employees", monthly: "$71/mo", annual: "$852/yr" },
      { employees: "20 employees", monthly: "$131/mo", annual: "$1,572/yr" },
    ],
    faq: [
      { q: "What payroll frequency do you support?", a: "Weekly, bi-weekly, semi-monthly, or monthly — whatever matches your business." },
      { q: "What is PD7A and why does it matter?", a: "PD7A is the CRA payroll remittance form — it must be submitted on time with CPP, EI, and income tax deductions. Late remittances attract daily interest charges." },
      { q: "Do you handle statutory holiday pay in Saskatchewan?", a: "Yes — Saskatchewan has specific stat holiday rules and we calculate and track them correctly." },
      { q: "What's IRCC/SINP compliance?", a: "For employers hiring through IRCC (Immigration, Refugees and Citizenship Canada) or SINP (Saskatchewan Immigrant Nominee Program), there are employer obligations — job offers, wage compliance, and documentation. We handle all of it." },
      { q: "Can I add payroll after signing up for a monthly plan?", a: "Yes — you can add payroll to any Essential, Pro, or Enterprise plan at any time." },
    ],
  },
  {
    slug: "bookkeeping-essential",
    icon: "📚",
    price: "$149/mo",
    badge: null,
    title: "Bookkeeping — Essential (150 transactions)",
    headline: "Essential Bookkeeping Service — Saskatchewan Sole Proprietors",
    metaDesc: "Affordable monthly bookkeeping from $149/mo for Saskatchewan sole proprietors and freelancers. Up to 150 transactions. Go-Get Inc. Regina & Saskatoon.",
    keywords: ["bookkeeping $149 Saskatchewan", "affordable bookkeeping sole proprietor Regina", "monthly bookkeeping service Canada", "freelancer bookkeeping Saskatchewan", "bookkeeping 150 transactions small business"],
    hero: "Clean books for sole proprietors and small businesses — for just $149/month. Up to 150 transactions, fully categorized and CRA-ready.",
    description: "The Essential bookkeeping tier is perfect for sole proprietors, freelancers, and very small businesses with straightforward finances. We handle up to 150 transactions per month — capturing every dollar in and out, reconciled against your bank statements, and organized for year-end tax filing.",
    whatIncluded: [
      { icon: "✅", item: "Up to 150 transactions/month categorized" },
      { icon: "🏦", item: "Bank & credit card reconciliation" },
      { icon: "📊", item: "Monthly income & expense summary" },
      { icon: "💻", item: "QuickBooks Online management" },
      { icon: "📅", item: "CRA-ready records for year-end" },
      { icon: "📧", item: "Email support for bookkeeping questions" },
    ],
    pricing: null,
    faq: [
      { q: "What counts as a 'transaction'?", a: "Every deposit, payment, transfer, or expense entry — each line on your bank statement counts as one transaction." },
      { q: "What if I go over 150 transactions?", a: "We'll notify you and upgrade you to Standard (350 tx at $249/mo) or bill the overage at a flat rate." },
      { q: "Is this for incorporated businesses?", a: "It's available to sole proprietors and small corporations. Corporations with more complexity typically benefit from the Standard or Premium tiers." },
      { q: "Can I upgrade as I grow?", a: "Absolutely — move between tiers anytime with no penalties." },
    ],
  },
  {
    slug: "bookkeeping-standard",
    icon: "📗",
    price: "$249/mo",
    badge: "GREAT VALUE",
    title: "Bookkeeping — Standard (350 transactions)",
    headline: "Standard Monthly Bookkeeping — Saskatchewan Small Business",
    metaDesc: "Professional monthly bookkeeping for Saskatchewan small businesses — $249/mo for up to 350 transactions. Go-Get Inc. serves Regina & Saskatoon.",
    keywords: ["monthly bookkeeping $249 Saskatchewan", "small business bookkeeping Regina", "350 transactions bookkeeping Canada", "bookkeeping service Saskatoon", "affordable accountant Saskatchewan"],
    hero: "The right bookkeeping tier for most Saskatchewan small businesses — 350 transactions/month, full reconciliation, and quarterly financial reviews.",
    description: "The Standard tier serves most small businesses — restaurants, contractors, retailers, and service businesses with moderate transaction volumes. Up to 350 transactions monthly, plus quarterly financial review meetings so you always understand your numbers.",
    whatIncluded: [
      { icon: "✅", item: "Up to 350 transactions/month categorized" },
      { icon: "🏦", item: "Up to 4 accounts reconciled" },
      { icon: "📊", item: "Quarterly financial review meetings" },
      { icon: "💻", item: "QBO Standard subscription included" },
      { icon: "🔔", item: "Financial alerts & benefit updates" },
      { icon: "📞", item: "Phone support + 1hr CPA consult/month" },
    ],
    pricing: null,
    faq: [
      { q: "What industries does Standard suit best?", a: "Restaurants, retail stores, contractors, salons, gyms, and service businesses typically fall in the 150–350 transaction range." },
      { q: "What are the quarterly review meetings?", a: "A 30–45 min video or in-person session to walk through your quarterly P&L, discuss trends, and answer questions." },
      { q: "Is QBO included in this tier?", a: "Yes — QBO Standard subscription is included at no extra cost." },
    ],
  },
  {
    slug: "bookkeeping-premium",
    icon: "📕",
    price: "$499/mo",
    badge: null,
    title: "Bookkeeping — Premium (1,500 transactions)",
    headline: "High-Volume Bookkeeping for Saskatchewan Growing Businesses",
    metaDesc: "High-volume monthly bookkeeping for Saskatchewan businesses — $499/mo for up to 1,500 transactions. Go-Get Inc. serves Regina & Saskatoon.",
    keywords: ["high volume bookkeeping Saskatchewan", "bookkeeping 1500 transactions Canada", "growing business bookkeeping Regina", "multi-location bookkeeping Saskatoon", "premium bookkeeping service Saskatchewan"],
    hero: "High-volume, high-complexity businesses need a bookkeeping service that keeps up. Up to 1,500 transactions, multi-account reconciliation, and vCFO-level oversight.",
    description: "The Premium bookkeeping tier is designed for established businesses, multi-location operations, and high-growth companies with significant transaction volumes. Up to 1,500 transactions monthly — combined with vCFO oversight and real-time financial reporting.",
    whatIncluded: [
      { icon: "✅", item: "Up to 1,500 transactions/month" },
      { icon: "🏦", item: "Up to 8 accounts reconciled" },
      { icon: "📊", item: "vCFO-level monthly financial review" },
      { icon: "💻", item: "QBO Advanced subscription" },
      { icon: "🎯", item: "Industry benchmarks & KPI tracking" },
      { icon: "🛡️", item: "CRA audit representation included" },
    ],
    pricing: null,
    faq: [
      { q: "Who is the Premium tier for?", a: "Multi-location businesses, care homes, high-revenue retail or restaurants, and any business processing $1M+ in annual revenue." },
      { q: "What's included in the vCFO review?", a: "Monthly 1-hour strategy session reviewing P&L, cash flow forecasting, margin analysis, and growth planning." },
      { q: "Is this the same as the Enterprise plan?", a: "The Enterprise plan bundles bookkeeping + tax + payroll + CPA access into one flat fee. Premium bookkeeping is the standalone bookkeeping tier if you want to build a custom package." },
    ],
  },
  {
    slug: "gst-pst-monthly",
    icon: "🧾",
    price: "$125/mo",
    badge: null,
    title: "GST/PST Filing — Monthly",
    headline: "Monthly GST/PST Filing Service — Saskatchewan",
    metaDesc: "Monthly GST/PST filing for Saskatchewan businesses — $125/month. Never miss a CRA deadline again. Go-Get Inc. serves Regina & Saskatoon.",
    keywords: ["monthly GST filing Saskatchewan", "PST filing service Regina", "CRA sales tax monthly filing", "GST HST accountant Saskatchewan", "monthly tax filing service Canada"],
    hero: "High-revenue businesses must file GST/PST monthly — and missing a deadline means immediate interest charges. We handle every monthly filing automatically.",
    description: "If your annual revenue exceeds $1.5M, CRA requires monthly GST/HST filing. Saskatchewan businesses also have monthly PST obligations above certain thresholds. Our monthly filing service ensures every return is accurate, submitted on time, and input tax credits are maximized.",
    whatIncluded: [
      { icon: "✅", item: "Monthly GST/HST return preparation & filing" },
      { icon: "✅", item: "Saskatchewan PST monthly return" },
      { icon: "✅", item: "Input tax credit (ITC) optimization" },
      { icon: "✅", item: "CRA correspondence handling" },
      { icon: "✅", item: "Filing confirmation each month" },
    ],
    pricing: null,
    faq: [
      { q: "When is monthly GST/PST required?", a: "CRA requires monthly GST/HST filing once your annual revenue exceeds $1.5M. Saskatchewan PST thresholds vary. We'll confirm your requirement." },
      { q: "What's the difference between monthly and quarterly?", a: "Monthly filing (at $125/mo) is for higher-revenue businesses with mandatory monthly reporting. Quarterly (at $75/mo) suits most smaller businesses." },
      { q: "Can you file for prior missed periods?", a: "Yes — we handle back-filings and work with CRA to minimize penalties." },
    ],
  },
  {
    slug: "cpa-consultation-monthly",
    icon: "📞",
    price: "$175/mo",
    badge: null,
    title: "Monthly CPA Consultation (1 hr)",
    headline: "Monthly CPA Advisory — Saskatchewan Business Owners",
    metaDesc: "Get 1 hour of dedicated CPA consultation every month — $175/mo. Tax planning, business advice, and expert guidance for Saskatchewan businesses.",
    keywords: ["monthly CPA consultation Saskatchewan", "CPA advisory Regina monthly", "accountant retainer Saskatchewan", "monthly tax advice Saskatoon", "ongoing CPA support Canada"],
    hero: "One hour with a licensed CPA every month. Ask anything — tax strategy, business decisions, CRA questions, growth planning. $175/month.",
    description: "Business decisions have tax consequences — and the best time to discuss them is before you make them, not after. A monthly CPA consultation hour gives you a dedicated expert touchpoint to stay ahead of tax obligations and make smarter financial decisions throughout the year.",
    whatIncluded: [
      { icon: "✅", item: "1 dedicated CPA hour each month" },
      { icon: "✅", item: "Priority response for urgent questions" },
      { icon: "✅", item: "Tax planning & strategy advice" },
      { icon: "✅", item: "Business structure guidance" },
      { icon: "✅", item: "Pre-decision tax impact analysis" },
      { icon: "✅", item: "Written summary after each session" },
    ],
    pricing: null,
    faq: [
      { q: "Can I roll over unused time?", a: "Yes — up to 1 unused hour carries forward to the following month." },
      { q: "Is this included in any monthly plan?", a: "1 hr CPA consultation is included in the Pro plan. For Enterprise clients, it comes with the Priority CPA access feature." },
      { q: "What's the difference between this and the one-time $350/hr consult?", a: "The monthly retainer ($175/mo) gives you predictable ongoing access. The one-time $350/hr is for occasional questions without a recurring commitment." },
    ],
  },
  {
    slug: "vcfo-monthly",
    icon: "📊",
    price: "$350/mo",
    badge: null,
    title: "vCFO Monthly Strategic Session",
    headline: "Virtual CFO Monthly Sessions — Saskatchewan Business Strategy",
    metaDesc: "Monthly vCFO strategic sessions for Saskatchewan businesses — $350/mo. Cash flow forecasting, profitability analysis, and growth planning. Go-Get Inc.",
    keywords: ["virtual CFO Saskatchewan monthly", "vCFO session Regina", "CFO outsourcing small business Saskatchewan", "monthly financial strategy Saskatoon", "business growth CFO Canada"],
    hero: "Executive-level financial strategy without the executive salary. Monthly vCFO sessions bring your numbers to life — turning data into decisions.",
    description: "A monthly virtual CFO session goes beyond standard bookkeeping to provide strategic financial oversight. We analyze your P&L trends, model growth scenarios, review cash flow, benchmark against your industry, and give you clear, actionable recommendations every month.",
    whatIncluded: [
      { icon: "✅", item: "Monthly 1-hour strategy session" },
      { icon: "✅", item: "P&L trend analysis & commentary" },
      { icon: "✅", item: "Cash flow forecasting (3-month)" },
      { icon: "✅", item: "Industry benchmark comparison" },
      { icon: "✅", item: "Growth scenario modeling" },
      { icon: "✅", item: "Action items report each month" },
    ],
    pricing: null,
    faq: [
      { q: "Is this included in any plan?", a: "vCFO-level planning is included in the Enterprise plan. This add-on is for Essential or Pro clients who want strategic oversight without upgrading." },
      { q: "What's the minimum revenue for vCFO to be useful?", a: "Most useful for businesses doing $300K+ in annual revenue — at that stage, strategic planning decisions start to have significant dollar impacts." },
      { q: "Do I need to share my business goals?", a: "Yes — the more context you give us (revenue targets, expansion plans, hiring plans), the more actionable our analysis becomes." },
    ],
  },
];

function ServiceDetail({ service, onBack }) {
  React.useEffect(() => {
    document.title = "Accounting Add-On Services for Saskatchewan Businesses | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Enhance your accounting package with Go-Get's add-on services: vCFO advisory, QBO setup, CRA audit support, and more. Flexible and affordable.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Accounting Add-On Services for Saskatchewan Businesses | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Enhance your accounting package with Go-Get's add-on services: vCFO advisory, QBO setup, CRA audit support, and more. Flexible and affordable.";
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "#222" }}>
      <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "60px 24px 50px", textAlign: "center" }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", padding: "8px 18px", borderRadius: "50px", cursor: "pointer", fontSize: "13px", marginBottom: "24px" }}>← Add-On Services</button>
        <div style={{ fontSize: "48px", marginBottom: "12px" }}>{service.icon}</div>
        {service.badge && <div style={{ background: GOLD, color: NAV, fontWeight: 900, fontSize: "10px", padding: "4px 14px", borderRadius: "50px", display: "inline-block", marginBottom: "10px", letterSpacing: "1px" }}>{service.badge}</div>}
        <h1 style={{ fontSize: "clamp(20px, 4vw, 36px)", fontWeight: 900, color: "#fff", maxWidth: "700px", margin: "0 auto 12px", lineHeight: 1.2 }}>{service.headline}</h1>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "15px", maxWidth: "580px", margin: "0 auto 16px", lineHeight: 1.6 }}>{service.hero}</p>
        <div style={{ background: "rgba(245,200,66,0.15)", border: "2px solid rgba(245,200,66,0.4)", borderRadius: "14px", display: "inline-block", padding: "10px 28px", marginBottom: "24px" }}>
          <span style={{ color: GOLD, fontWeight: 900, fontSize: "22px" }}>{service.price}</span>
        </div>
        <br />
        <a href="/book" style={{ display: "inline-block", background: GOLD, color: NAV, fontWeight: 900, padding: "13px 30px", borderRadius: "50px", textDecoration: "none", fontSize: "14px" }}>Add to My Plan →</a>
      </div>

      <div style={{ background: "#F9FAFB", padding: "12px 24px", borderBottom: "1px solid #e0eaf5" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
          {service.keywords.map(k => <span key={k} style={{ background: "#E5E7EB", color: BLUE, padding: "3px 12px", borderRadius: "50px", fontSize: "11px", fontWeight: 600 }}>{k}</span>)}
        </div>
      </div>

      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ background: "#F9FAFB", borderRadius: "16px", padding: "28px", border: "2px solid #E5E7EB", marginBottom: "32px" }}>
          <p style={{ color: "#374151", fontSize: "15px", lineHeight: 1.8, margin: 0 }}>{service.description}</p>
        </div>

        <h2 style={{ fontSize: "19px", fontWeight: 900, color: NAV, marginBottom: "16px", textAlign: "center" }}>✅ What's Included</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "10px", marginBottom: "36px" }}>
          {service.whatIncluded.map(item => (
            <div key={item.item} style={{ display: "flex", gap: "10px", alignItems: "center", background: "#EFF6FF", borderRadius: "10px", padding: "12px 16px", border: "1px solid #d0e8fa" }}>
              <span style={{ fontSize: "18px" }}>{item.icon}</span>
              <span style={{ color: "#1F2937", fontSize: "13px", fontWeight: 600 }}>{item.item}</span>
            </div>
          ))}
        </div>

        {service.pricing && (
          <>
            <h2 style={{ fontSize: "19px", fontWeight: 900, color: NAV, marginBottom: "16px", textAlign: "center" }}>Pricing Examples</h2>
            <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, borderRadius: "16px", padding: "28px", marginBottom: "36px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "12px" }}>
                {service.pricing.map(p => (
                  <div key={p.employees} style={{ background: "rgba(255,255,255,0.08)", borderRadius: "12px", padding: "16px", textAlign: "center" }}>
                    <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "12px", marginBottom: "6px" }}>{p.employees}</div>
                    <div style={{ color: GOLD, fontWeight: 900, fontSize: "18px" }}>{p.monthly}</div>
                    <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px" }}>{p.annual}/yr</div>
                  </div>
                ))}
              </div>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "11px", textAlign: "center", marginTop: "14px" }}>$11/mo base fee + $6/employee/month</p>
            </div>
          </>
        )}

        <h2 style={{ fontSize: "19px", fontWeight: 900, color: NAV, marginBottom: "16px", textAlign: "center" }}>Frequently Asked Questions</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "36px" }}>
          {service.faq.map((f, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: "12px", padding: "18px 22px", border: "2px solid #E5E7EB" }}>
              <div style={{ fontWeight: 800, color: NAV, fontSize: "14px", marginBottom: "6px" }}>Q: {f.q}</div>
              <div style={{ color: "#6B7280", fontSize: "13px", lineHeight: 1.7 }}>A: {f.a}</div>
            </div>
          ))}
        </div>

        <div style={{ background: `linear-gradient(135deg, ${BLUE}, #0d4f8a)`, borderRadius: "20px", padding: "36px", textAlign: "center" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 900, color: "#fff", marginBottom: "10px" }}>Ready to Add This to Your Plan?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px", marginBottom: "20px" }}>Book a free call and we'll set it up — no commitment, no lock-in.</p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/book" style={{ background: GOLD, color: NAV, fontWeight: 900, padding: "13px 26px", borderRadius: "50px", textDecoration: "none", fontSize: "14px" }}>Add to My Plan →</a>
            <a href="tel:+13062275905" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", fontWeight: 700, padding: "13px 26px", borderRadius: "50px", textDecoration: "none", fontSize: "14px", border: "2px solid rgba(255,255,255,0.3)" }}>📞 (306) 227-5905</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AddOns() {
  // SEO meta
  React.useEffect(() => {
    document.title = "Custom Bookkeeping & Accounting Add-Ons";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Customize your accounting package with flexible add-on services designed for growing businesses.";
  }, []);

    const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [selected, setSelected] = useState(null);
  if (selected) return <ServiceDetail service={selected} onBack={() => setSelected(null)} />;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", minHeight: "100vh", background: "#F9FAFB" }}>
      <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "64px 24px 56px", textAlign: "center" }}>
        <span style={{ background: "rgba(245,200,66,0.15)", color: GOLD, padding: "6px 18px", borderRadius: "50px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px" }}>ADD-ONS & À LA CARTE</span>
        <h1 style={{ fontSize: "clamp(26px, 4vw, 44px)", fontWeight: 900, color: "#fff", margin: "16px 0 12px", lineHeight: 1.2 }}>Build Exactly What<br />Your Business Needs.</h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "16px", maxWidth: "580px", margin: "0 auto 28px" }}>Already have a plan? Layer on exactly what's missing — payroll, vCFO sessions, CPA access, extra bookkeeping capacity, and more.</p>
        <a href="/book" style={{ display: "inline-block", background: GOLD, color: NAV, fontWeight: 900, padding: "14px 32px", borderRadius: "50px", textDecoration: "none", fontSize: "15px" }}>Build My Custom Package →</a>
      </div>

      {/* Value prop bar */}
      <div style={{ background: "#fff", padding: "24px", borderBottom: "1px solid #E5E7EB" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          {["✅ No lock-in contracts", "⚡ Add or remove anytime", "💰 Only pay for what you use", "📞 Dedicated advisor on all plans"].map(t => (
            <div key={t} style={{ color: BLUE, fontWeight: 700, fontSize: "13px" }}>{t}</div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {ADDONS.map(s => (
            <div key={s.slug} onClick={() => setSelected(s)}
              style={{ background: "#fff", borderRadius: "20px", border: "2px solid #E5E7EB", cursor: "pointer", overflow: "hidden", boxShadow: "0 2px 12px rgba(26,115,181,0.06)", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 28px rgba(26,115,181,0.14)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(26,115,181,0.06)"; }}>
              <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "20px", display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{ fontSize: "32px" }}>{s.icon}</div>
                <div>
                  {s.badge && <div style={{ background: GOLD, color: NAV, fontSize: "9px", fontWeight: 900, padding: "2px 10px", borderRadius: "50px", display: "inline-block", marginBottom: "4px" }}>{s.badge}</div>}
                  <div style={{ color: "#fff", fontWeight: 900, fontSize: "13px", lineHeight: 1.3 }}>{s.title}</div>
                </div>
              </div>
              <div style={{ padding: "16px 18px" }}>
                <div style={{ color: BLUE, fontWeight: 900, fontSize: "18px", marginBottom: "8px" }}>{s.price}</div>
                <p style={{ color: "#666", fontSize: "12px", lineHeight: 1.6, marginBottom: "12px" }}>{s.hero.substring(0, 95)}...</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "10px" }}>
                  {s.keywords.slice(0, 2).map(k => <span key={k} style={{ background: "#E5E7EB", color: BLUE, padding: "3px 9px", borderRadius: "50px", fontSize: "10px", fontWeight: 600 }}>{k}</span>)}
                </div>
                <div style={{ color: BLUE, fontWeight: 700, fontSize: "12px" }}>See details →</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "48px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "20px", fontWeight: 900, color: "#fff", marginBottom: "10px" }}>Want help building the perfect package?</h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "14px", marginBottom: "20px" }}>Our CPAs will review your business and recommend exactly what you need — nothing more.</p>
        <a href="/book" style={{ display: "inline-block", background: GOLD, color: NAV, fontWeight: 900, padding: "13px 28px", borderRadius: "50px", textDecoration: "none", fontSize: "14px" }}>Book Free 15-Min Call →</a>
      </div>

      {/* ── LEAD CAPTURE ── */}
      <section style={{ padding: "56px 24px", background: "linear-gradient(135deg, #f5c842 0%, #f5a623 100%)" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "36px", marginBottom: "10px" }}>📥</div>
          <h2 style={{ fontSize: "21px", fontWeight: 900, color: "#0d2137", marginBottom: "8px" }}>Free Payroll Compliance Checklist for SK Businesses</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px", lineHeight: 1.6 }}>CPP, EI, T4, ROE, PD7A — the complete payroll deadline calendar every Saskatchewan employer needs.</p>
          {!lcDone ? (
            <form onSubmit={e => { e.preventDefault(); setLcDone(true); }} style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
              <input type="text" placeholder="First name" value={lcName} onChange={e => setLcName(e.target.value)} required
                style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", minWidth: "140px", flex: 1 }} />
              <input type="email" placeholder="Email address" value={lcEmail} onChange={e => setLcEmail(e.target.value)} required
                style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", minWidth: "220px", flex: 2 }} />
              <button type="submit" style={{ background: "#0d2137", color: "#f5c842", padding: "13px 22px", borderRadius: "8px", fontWeight: 900, fontSize: "13px", border: "none", cursor: "pointer" }}>Get My Payroll Checklist →</button>
            </form>
          ) : (
            <div style={{ background: "#0d2137", color: "#f5c842", padding: "16px 28px", borderRadius: "12px", fontWeight: 700, fontSize: "15px" }}>✅ On its way — check your inbox!</div>
          )}
          <p style={{ color: "rgba(0,0,0,0.4)", fontSize: "11px", marginTop: "10px" }}>Go-Get CPAs · SK Only · No spam, ever</p>
        </div>
      </section>

      {/* ── RELATED PAGES ── */}
      <section style={{ padding: "44px 24px", background: "#EFF6FF" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <h3 style={{ textAlign: "center", fontSize: "18px", fontWeight: 900, color: "#0d2137", marginBottom: "20px" }}>You Might Also Be Looking For</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
            
            <a href="/services" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>📋</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Recurring Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Bookkeeping, payroll, tax</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/onetimeservices" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🔧</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>One-Time Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Catch-up & setup</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/pricing" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💰</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing & Plans</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Monthly subscription plans</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Business Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Set up your SK corporation</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/offer149" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🔥</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>$149/Month Offer</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Self-employed · SK only</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/testimonials" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>⭐</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Client Reviews</div><div style={{ color: "#6B7280", fontSize: "11px" }}>500+ happy SK clients</div></div>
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

    </div>
  );
}
