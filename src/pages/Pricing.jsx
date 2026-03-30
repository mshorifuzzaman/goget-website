import { useState } from "react";
import React, { useEffect } from "react";

// ─── TOOLTIP COMPONENT ───────────────────────────────────────────────────────
// Uses fixed positioning so it never gets clipped by overflow:hidden parents
function Info({ tip }) {
  React.useEffect(() => {
    document.title = "Transparent Bookkeeping & Accounting Pricing | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Clear, flat-rate pricing for bookkeeping, payroll, and tax services in Saskatchewan. No hidden fees. Plans starting from $149/month for eligible businesses.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Transparent Bookkeeping & Accounting Pricing | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Clear, flat-rate pricing for bookkeeping, payroll, and tax services in Saskatchewan. No hidden fees. Plans starting from $149/month for eligible businesses.";
  }, []);

  const [show, setShow] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const btnRef = React.useRef(null);

  const handleEnter = () => {
  // SEO meta
  React.useEffect(() => {
    document.title = "Transparent Bookkeeping Pricing | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "View our flexible, transparent pricing plans for bookkeeping, payroll, and corporate tax services.";
  }, []);

    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setPos({
        top: rect.top + window.scrollY - 8,
        left: rect.left + rect.width / 2,
      });
    }
    setShow(true);
  };

  const handleLeave = () => setShow(false);
  const handleClick = (e) => {
    e.stopPropagation();
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setPos({
        top: rect.top + window.scrollY - 8,
        left: rect.left + rect.width / 2,
      });
    }
    setShow(s => !s);
  };

  return (
    <span style={{ display: "inline-block", marginLeft: "6px", verticalAlign: "middle", flexShrink: 0 }}>
      <span
        ref={btnRef}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        onClick={handleClick}
        style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "17px", height: "17px", borderRadius: "50%", background: "#1a73b5", color: "#fff", fontSize: "10px", fontWeight: 900, cursor: "pointer", userSelect: "none", flexShrink: 0 }}>
        i
      </span>
      {show && (
        <span style={{
          position: "fixed",
          top: `${pos.top}px`,
          left: `${pos.left}px`,
          transform: "translate(-50%, -100%)",
          background: "#0d2137",
          color: "#fff",
          fontSize: "12px",
          lineHeight: 1.6,
          padding: "12px 16px",
          borderRadius: "10px",
          width: "240px",
          zIndex: 99999,
          boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
          pointerEvents: "none",
          marginTop: "-6px",
        }}>
          {tip}
          <span style={{
            position: "absolute",
            bottom: "-7px",
            left: "50%",
            transform: "translateX(-50%)",
            width: 0, height: 0,
            borderLeft: "7px solid transparent",
            borderRight: "7px solid transparent",
            borderTop: "7px solid #0d2137",
          }} />
        </span>
      )}
    </span>
  );
}

// ─── DATA ────────────────────────────────────────────────────────────────────

const PLANS = [
  {
    id: "essential", name: "Essential", emoji: "🌱", price: "$299", period: "/month",
    tagline: "Sole proprietors, new corps & freelancers",
    color1: "#1a5276", color2: "#1a73b5", highlight: false, badge: null,
    promise: "Stop stressing about your books.",
    features: [
      { icon: "📚", label: "Quarterly Bookkeeping", tip: "Includes all journal entries, adjusting entries, accounts payable & receivable, and bank account reconciliation — reviewed quarterly." },
      { icon: "🏦", label: "Up to 2 accounts reconciled", tip: "We reconcile up to 2 bank or credit card accounts monthly so your records always match your actual balances." },
      { icon: "🧾", label: "Quarterly GST/PST filing", tip: "We calculate, adjust, and file your GST/PST every quarter — including payment automation so you never miss a remittance deadline." },
      { icon: "📋", label: "T2 Corporate Tax Return", tip: "Year-end corporate tax return prepared and filed with strategic planning to maximize your tax benefits and minimize what you owe." },
      { icon: "👤", label: "2 Personal T1 Returns", tip: "Includes 2 personal tax returns for shareholders/directors of the corporation." },
      { icon: "📄", label: "T4A & T5 Slips (up to 10)", tip: "Preparation and filing of up to 10 T4A and T5 information slips with CRA." },
      { icon: "💻", label: "QBO Basic subscription", tip: "QuickBooks Online Basic licence included — no extra software cost." },
      { icon: "📊", label: "Semi-annual financial summary", tip: "A summary report of your revenue, expenses, and key financial metrics sent twice a year." },
      { icon: "✉️", label: "Email support", tip: "Dedicated email support from your assigned advisor. Response within 2 business hours." },
      { icon: "📋", label: "ROE submission", tip: "Record of Employment (ROE) filed with Service Canada when an employee leaves or has an interruption in earnings." },
      { icon: "✅", label: "Quarterly CRA mailbox monitoring", tip: "Once you add Go-Get as an Authorized Representative on your CRA My Business Account, we monitor it quarterly and act before you miss any deadline or compliance requirement." },
    ],
    payrollNote: "Payroll available as add-on — contact us for a custom quote",
    bestFor: ["Sole proprietors", "New corporations", "Freelancers", "Independent contractors"],
  },
  {
    id: "pro", name: "Pro", emoji: "🚀", price: "$599", period: "/month",
    tagline: "Growing businesses with employees & complexity",
    color1: "#1a73b5", color2: "#17a2b8", highlight: true, badge: "⭐ MOST POPULAR",
    promise: "Your accountant is always there — guaranteed.",
    features: [
      { icon: "📚", label: "Monthly bookkeeping + reconciliation", tip: "Full bookkeeping including all adjusting entries, payable/receivable management, and reconciliation — up to 350 transactions/month." },
      { icon: "🏦", label: "Up to 4 accounts reconciled", tip: "We reconcile up to 4 bank or credit card accounts monthly." },
      { icon: "🧾", label: "Quarterly GST/PST filing", tip: "Quarterly GST/PST calculation, adjustments, filing, and payment automation." },
      { icon: "📋", label: "T2 Corporate Tax Return", tip: "Year-end corporate tax return with strategic optimization to get the maximum tax benefits available to your business." },
      { icon: "👨‍👩‍👧", label: "3 Personal T1 Returns", tip: "Includes 3 personal tax returns for shareholders/directors." },
      { icon: "📄", label: "T4A & T5 Slips (up to 25)", tip: "Preparation and filing of up to 25 T4A and T5 information slips." },
      { icon: "💰", label: "Payroll add-on available", tip: "Payroll: $10/mo base + $6/employee. Includes paystubs, CRA remittances, T4s, PD7A filing, ROE with Service Canada, WCB compliance, and benefits administration." },
      { icon: "💻", label: "QBO Standard subscription", tip: "QuickBooks Online Standard licence included." },
      { icon: "📊", label: "Quarterly financial review meetings", tip: "A structured quarterly meeting to review your financials, discuss performance, and plan ahead." },
      { icon: "🔔", label: "Financial alerts + benefit updates", tip: "We alert you to important financial changes affecting your business and notify you of new government benefit programs you may qualify for." },
      { icon: "📞", label: "Phone support + 1 hr consult/month", tip: "Direct phone access to your advisor plus 1 dedicated hour of consultation per month for any financial or tax questions." },
      { icon: "✅", label: "Full CRA compliance coverage", tip: "We monitor your CRA mailbox monthly, track all deadlines, and take action before you miss a filing or remittance. Includes Service Canada (ROE), federal/provincial incorporation renewals, WCB, and corporate liability insurance compliance." },
      { icon: "🏛️", label: "Industry-specific insights", tip: "Tailored tips and alerts specific to your industry — sector-relevant tax changes, deduction opportunities, and benchmarks." },
    ],
    payrollNote: "Payroll add-on available — includes T4s, PD7A, ROE, WCB compliance",
    bestFor: ["Restaurants", "Construction companies", "Retail & salons", "Gyms & auto shops"],
  },
  {
    id: "enterprise", name: "Enterprise", emoji: "🏆", price: "$1,499", period: "/month",
    tagline: "Established businesses — total financial control",
    color1: "#0d2137", color2: "#1a4a6a", highlight: false, badge: "🏆 ALL-INCLUSIVE",
    promise: "Complete peace of mind. Nothing left to chance.",
    features: [
      { icon: "📚", label: "Weekly bookkeeping + reconciliation", tip: "Weekly full-service bookkeeping including all adjusting entries, payable/receivable, and reconciliation — up to 1,500 transactions/month." },
      { icon: "🏦", label: "Up to 8 accounts reconciled", tip: "We reconcile up to 8 bank or credit card accounts." },
      { icon: "🧾", label: "Monthly/Quarterly GST/PST filing", tip: "Monthly or quarterly GST/PST calculation, adjustments, filing, and payment automation." },
      { icon: "📋", label: "T2 Corporate Tax Return", tip: "Year-end corporate return with maximum tax strategy, optimization, preparation and CRA filing." },
      { icon: "👨‍👩‍👧‍👦", label: "5 Personal T1 Returns", tip: "Includes 5 personal tax returns for shareholders/directors." },
      { icon: "📄", label: "T4A & T5 Slips (up to 75)", tip: "Preparation and filing of up to 75 T4A and T5 information slips." },
      { icon: "💰", label: "Full payroll management (all staff)", tip: "Complete payroll for all employees: paystubs, CRA remittances, T4s, PD7A, ROE with Service Canada & IRCC/SINP, WCB compliance, corporate liability insurance, and benefits administration." },
      { icon: "💻", label: "QBO subscription included", tip: "QuickBooks Online subscription included at the tier appropriate to your business." },
      { icon: "📊", label: "vCFO-level strategic planning", tip: "Monthly virtual CFO sessions covering financial forecasting, cash flow planning, KPI dashboards, and growth strategy." },
      { icon: "🔔", label: "Real-time financial alerts & analysis", tip: "Immediate alerts when your financials show unusual activity, cash flow risks, or opportunities — plus real-time analysis." },
      { icon: "🏛️", label: "Early access — gov't benefit updates", tip: "We notify you of government programs, grants, and benefit updates before they are widely publicized so you can act first." },
      { icon: "🎯", label: "Tailored insights + benchmarks", tip: "Custom industry benchmarking — we compare your financial performance against similar businesses so you know where you stand." },
      { icon: "📞", label: "Priority + 1 hr CPA access/month", tip: "Priority access to your advisor plus 1 dedicated CPA consultation hour per month for complex planning." },
      { icon: "🛡️", label: "CRA audit representation — INCLUDED", tip: "If CRA audits your business, we represent you fully — correspondence, documentation, and audit defence included at no extra cost." },
      { icon: "✅", label: "Bi-weekly CRA mailbox monitoring", tip: "We check your CRA mailbox bi-weekly and take necessary action on every notice, deadline, and compliance requirement — including Service Canada, IRCC/SINP, WCB, federal/provincial renewals, and benefits administration." },
    ],
    payrollNote: "Full payroll for ALL employees included — T4s, PD7A, ROE, WCB, IRCC/SINP compliance",
    bestFor: ["Multi-location businesses", "Care homes", "High-growth corps", "Complex structures"],
  },
];

const COMPARE_ROWS = [
  { label: "Monthly Transactions", tip: "Max transactions processed per month", e: "150", p: "350", en: "1,500" },
  { label: "Accounts Reconciled", tip: "Bank/credit card accounts reconciled monthly", e: "2", p: "4", en: "8" },
  { label: "Bookkeeping Frequency", tip: "How often your books are updated", e: "Monthly", p: "Monthly + reconciliation", en: "Weekly + reconciliation" },
  { label: "T2 Corporate Tax Return", tip: "Annual corporate return — prepared, optimized, filed", e: "✅", p: "✅", en: "✅" },
  { label: "Personal T1 Returns", tip: "Personal tax returns for shareholders/directors", e: "2 included", p: "3 included", en: "5 included" },
  { label: "GST/PST Filing", tip: "Frequency of GST/PST calculation and filing", e: "Quarterly", p: "Quarterly", en: "Monthly/Quarterly" },
  { label: "T4A & T5 Slips", tip: "Number of information slips prepared and filed", e: "Up to 10", p: "Up to 25", en: "Up to 75" },
  { label: "Payroll", tip: "Payroll processing, CRA remittances, T4s, ROE", e: "Add-on", p: "Add-on", en: "✅ All employees" },
  { label: "QBO Subscription", tip: "QuickBooks Online licence included", e: "✅ Basic", p: "✅ Standard", en: "✅ As required" },
  { label: "Financial Reviews", tip: "Structured review of your financials", e: "Quarterly summary", p: "Quarterly meetings", en: "vCFO monthly" },
  { label: "Financial Alerts", tip: "Proactive alerts on risks and opportunities", e: "—", p: "✅", en: "✅ Real-time" },
  { label: "Gov't Benefit Updates", tip: "Notifications on new grants and benefit programs", e: "—", p: "✅", en: "✅ Early access" },
  { label: "Industry Insights", tip: "Sector-specific tips and benchmarks", e: "—", p: "Basic tips", en: "✅ Tailored" },
  { label: "CPA Consultation", tip: "Dedicated consultation time with a CPA", e: "—", p: "1 hr/month", en: "1 hr/month (priority)" },
  { label: "CRA Audit Representation", tip: "Full representation if CRA audits you", e: "Add-on", p: "Add-on", en: "✅ Included" },
  { label: "CRA Mailbox Monitoring", tip: "We watch your CRA account and act on notices", e: "Monthly", p: "Monthly", en: "Bi-weekly" },
  { label: "Service Canada / ROE", tip: "Record of Employment filing with Service Canada", e: "Add-on", p: "With payroll", en: "✅ Included" },
  { label: "WCB Compliance", tip: "Workers' Compensation Board filings and compliance", e: "—", p: "With payroll", en: "✅ Included" },
  { label: "Support", tip: "How you reach your advisor", e: "Email", p: "Phone + email", en: "Priority — same day" },
  { label: "Response Time", tip: "Guaranteed advisor response time", e: "2 business hrs", p: "2 business hrs", en: "Same business day" },
];

const PAYG_SERVICES = [
  { category: "Tax Filing", items: [
    { name: "Personal Tax Return (T1) — Single", price: "$90", tip: "Basic personal tax return for one individual." },
    { name: "Personal Tax Return (T1) — Couple/Family", price: "$160", tip: "T1 return for a couple or family filing together." },
    { name: "Personal Tax Return (T1) — Self-Employed", price: "From $249", tip: "T1 with T2125 business income schedule, expense review, and GST filing." },
    { name: "Corporate Tax Return (T2) — Basic", price: "$800", tip: "Annual T2 corporate return for simple corporations." },
    { name: "Corporate Tax Return (T2) — Complex", price: "From $1,200", tip: "T2 for corporations with multiple shareholders, holding companies, or higher revenue." },
    { name: "GST/PST Filing (per filing)", price: "$75", tip: "Single GST or PST filing — calculation, preparation, and submission." },
  ]},
  { category: "Payroll (Pay-As-You-Go)", items: [
    { name: "Payroll Base Fee", price: "$10/month", tip: "Base fee for payroll account setup and management — CRA remittances, PD7A preparation and filing." },
    { name: "Per Employee (monthly)", price: "$6/employee", tip: "Per employee charge covers: paystubs, direct deposit, source deductions, ROE, T4 preparation." },
    { name: "Example: 5 employees", price: "$40/month", tip: "$10 base + (5 × $6) = $40/month total. Includes everything listed above." },
    { name: "Year-End T4 & T4 Summary", price: "Included", tip: "T4 slips and T4 Summary filing with CRA included in monthly payroll fee." },
  ]},
  { category: "Bookkeeping (Pay-As-You-Go)", items: [
    { name: "Catch-Up / Backlog Bookkeeping", price: "From $499", tip: "If your books are behind — months or years — we clean them up completely. Price depends on volume and backlog period." },
    { name: "Self-Employed Monthly Bookkeeping", price: "$149/month", tip: "Monthly bookkeeping for sole proprietors + T2/T2125 at year-end. Ideal for freelancers and contractors." },
    { name: "QBO / Xero Software Setup", price: "$550", tip: "Full QuickBooks Online or Xero setup: chart of accounts, tax codes, bank feeds, and initial configuration." },
    { name: "Startup Bookkeeping Training", price: "$150", tip: "1–2 hour in-person or Zoom training session to learn how to manage your own books." },
  ]},
  { category: "CRA & Compliance Support", items: [
    { name: "CRA Audit Support", price: "Custom quote", tip: "Full representation for CRA payroll, GST, or income tax audits — correspondence handling and audit defence." },
    { name: "CPA Tax Consultation", price: "$350/hr", tip: "One-on-one session with a CPA for tax planning, business structure advice, or complex compliance questions." },
    { name: "CRA Account Setup", price: "$150", tip: "Registration of GST/HST and payroll accounts under your Business Number with CRA." },
    { name: "Annual Return Filing", price: "$99 + govt fees", tip: "Filing of your corporation's annual return to keep it in good standing provincially and federally." },
  ]},
];

const ONE_TIME = [
  { name: "Business Incorporation", price: "$950 + govt fees", tip: "Articles of Incorporation, Business Number (BN) registration, CRA account setup. Everything to legally launch your corporation." },
  { name: "Name Registration (Provincial)", price: "$99 + govt fees", tip: "Provincial business name reservation and registration. Required before incorporation or operating under a trade name." },
  { name: "CRA Account Setup", price: "$150", tip: "GST/HST and payroll account registration under your Business Number. Required before you can collect GST or run payroll." },
  { name: "QBO / Xero Software Setup", price: "$550", tip: "Complete QuickBooks Online or Xero setup — chart of accounts, tax codes, bank feed connections, and opening balances." },
  { name: "Startup Bookkeeping Training", price: "$150", tip: "1–2 hours of in-person or Zoom training to learn how to manage your own books using QBO or Xero." },
  { name: "Catch-Up / Backlog Bookkeeping", price: "From $499", tip: "We clean up your books regardless of how far behind they are. Price depends on volume and number of months/years to catch up." },
];

// ─── CUSTOM BUILDER ──────────────────────────────────────────────────────────
const BUILDER_SERVICES = [
  { id: "bk_essential", category: "Bookkeeping", name: "Bookkeeping — Essential (150 tx)", price: 149, tip: "Monthly bookkeeping for up to 150 transactions, 2 accounts reconciled." },
  { id: "bk_standard", category: "Bookkeeping", name: "Bookkeeping — Standard (350 tx)", price: 249, tip: "Monthly bookkeeping for up to 350 transactions, 4 accounts reconciled." },
  { id: "bk_premium", category: "Bookkeeping", name: "Bookkeeping — Premium (1500 tx)", price: 499, tip: "Weekly bookkeeping for up to 1,500 transactions, 8 accounts reconciled." },
  { id: "gst_q", category: "Tax & Filing", name: "GST/PST Filing (Quarterly)", price: 74, tip: "Quarterly GST/PST calculation, filing, and payment automation." },
  { id: "gst_m", category: "Tax & Filing", name: "GST/PST Filing (Monthly)", price: 124, tip: "Monthly GST/PST calculation, filing, and payment automation." },
  { id: "t2", category: "Tax & Filing", name: "T2 Corporate Tax Return (annual)", price: 800, isAnnual: true, tip: "Annual corporate return — prepared, optimized, and filed with CRA." },
  { id: "t1_1", category: "Tax & Filing", name: "Personal T1 Return (1 person)", price: 90, isAnnual: true, tip: "One personal tax return for a shareholder or director." },
  { id: "t1_2", category: "Tax & Filing", name: "Personal T1 Returns (2 people)", price: 160, isAnnual: true, tip: "Two personal tax returns — e.g. for two shareholders or a couple." },
  { id: "payroll_base", category: "Payroll", name: "Payroll Base Fee", price: 11, tip: "Payroll account management, CRA remittances, PD7A filing. Required as a base for each employee added." },
  { id: "payroll_per", category: "Payroll", name: "Payroll — Per Employee (×1)", price: 6, tip: "Add $6 per employee per month. Includes paystubs, T4, ROE." },
  { id: "t4_slips", category: "Payroll", name: "T4A & T5 Slips (up to 10)", price: 74, isAnnual: true, tip: "Preparation and CRA filing of up to 10 T4A/T5 information slips." },
  { id: "cra_monitor", category: "Compliance", name: "CRA Mailbox Monitoring (monthly)", price: 50, tip: "Monthly monitoring of your CRA My Business Account — we act on every notice before you miss a deadline." },
  { id: "qbo", category: "Software", name: "QBO Basic Subscription", price: 35, tip: "QuickBooks Online Basic licence included in your monthly fee." },
  { id: "consult", category: "Advisory", name: "Monthly CPA Consultation (1 hr)", price: 175, tip: "1 hour of dedicated CPA consultation per month for tax planning and strategic questions." },
  { id: "vcfo", category: "Advisory", name: "vCFO Monthly Session", price: 350, tip: "Monthly virtual CFO session — financial forecasting, KPI review, cash flow planning, and growth strategy." },
];

function CustomBuilder() {
  const [selected, setSelected] = useState({});
  const [employees, setEmployees] = useState(1);
  const [showSummary, setShowSummary] = useState(false);

  const toggle = (id) => setSelected(prev => ({ ...prev, [id]: !prev[id] }));

  const categories = [...new Set(BUILDER_SERVICES.map(s => s.category))];

  const monthlyCost = BUILDER_SERVICES.reduce((sum, s) => {
    if (!selected[s.id]) return sum;
    if (s.id === "payroll_per") return sum + s.price * employees;
    if (s.isAnnual) return sum + (s.price / 12);
    return sum + s.price;
  }, 0);

  const annualCost = monthlyCost * 12;
  const selectedItems = BUILDER_SERVICES.filter(s => selected[s.id]);

  // Suggest closest plan
  let suggestion = null;
  if (monthlyCost >= 120 && monthlyCost < 350) suggestion = { name: "Essential", price: "$299/mo", save: Math.round(monthlyCost * 12 - 299 * 12) };
  else if (monthlyCost >= 350 && monthlyCost < 700) suggestion = { name: "Pro", price: "$599/mo", save: Math.round(monthlyCost * 12 - 599 * 12) };
  else if (monthlyCost >= 700) suggestion = { name: "Enterprise", price: "$1,499/mo", save: Math.round(monthlyCost * 12 - 1499 * 12) };

  return (
    <div style={{ background: "#fff", borderRadius: "20px", border: "2px solid #1a73b5", overflow: "hidden", boxShadow: "0 8px 32px rgba(26,115,181,0.15)" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0d2137, #1a73b5)", padding: "28px 32px" }}>
        <div style={{ fontSize: "32px", marginBottom: "8px" }}>🛠️</div>
        <h3 style={{ fontSize: "22px", fontWeight: 900, color: "#fff", marginBottom: "6px" }}>Build Your Own Package</h3>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>Pick only the services your business needs. See your price instantly.</p>
      </div>

      <div style={{ padding: "28px 32px" }}>
        {/* Payroll employee slider */}
        {selected["payroll_base"] || selected["payroll_per"] ? (
          <div style={{ background: "#E5E7EB", borderRadius: "12px", padding: "16px 20px", marginBottom: "20px" }}>
            <label style={{ fontSize: "13px", fontWeight: 700, color: "#1a73b5", display: "block", marginBottom: "8px" }}>
              👥 Number of employees for payroll: <strong style={{ fontSize: "18px", color: "#0d2137" }}>{employees}</strong>
            </label>
            <input type="range" min={1} max={50} value={employees} onChange={e => setEmployees(Number(e.target.value))}
              style={{ width: "100%", accentColor: "#1a73b5" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#666" }}>
              <span>1 employee</span><span>50 employees</span>
            </div>
          </div>
        ) : null}

        {/* Service checkboxes by category */}
        {categories.map(cat => (
          <div key={cat} style={{ marginBottom: "20px" }}>
            <div style={{ fontSize: "12px", fontWeight: 800, color: "#1a73b5", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "10px", paddingBottom: "6px", borderBottom: "2px solid #E5E7EB" }}>{cat}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "8px" }}>
              {BUILDER_SERVICES.filter(s => s.category === cat).map(s => (
                <label key={s.id} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 14px", borderRadius: "10px", border: `2px solid ${selected[s.id] ? "#1a73b5" : "#E5E7EB"}`, background: selected[s.id] ? "#EFF6FF" : "#fff", cursor: "pointer", transition: "all 0.2s" }}>
                  <input type="checkbox" checked={!!selected[s.id]} onChange={() => toggle(s.id)}
                    style={{ width: "16px", height: "16px", accentColor: "#1a73b5", cursor: "pointer", flexShrink: 0 }} />
                  <span style={{ flex: 1, fontSize: "13px", fontWeight: 600, color: selected[s.id] ? "#0d2137" : "#6B7280" }}>
                    {s.name}
                    <Info tip={s.tip} />
                  </span>
                  <span style={{ fontSize: "13px", fontWeight: 900, color: "#1a73b5", whiteSpace: "nowrap" }}>
                    {s.id === "payroll_per" ? `$${s.price * employees}/mo` : s.isAnnual ? `$${(s.price / 12).toFixed(0)}/mo*` : `$${s.price}/mo`}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}

        <p style={{ color: "#999", fontSize: "11px", marginBottom: "20px" }}>* Annual services shown as monthly equivalent (billed once per year)</p>

        {/* Live Price Total */}
        <div style={{ background: monthlyCost > 0 ? "linear-gradient(135deg, #0d2137, #1a73b5)" : "#f0f4f8", borderRadius: "14px", padding: "24px 28px", marginTop: "4px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: monthlyCost > 0 ? "rgba(255,255,255,0.7)" : "#999", marginBottom: "4px" }}>YOUR CUSTOM PACKAGE ESTIMATE</div>
              <div style={{ fontSize: "42px", fontWeight: 900, color: monthlyCost > 0 ? "#F5C842" : "#ccc" }}>
                ${Math.round(monthlyCost)}<span style={{ fontSize: "18px", fontWeight: 600, color: monthlyCost > 0 ? "rgba(255,255,255,0.7)" : "#ccc" }}>/month</span>
              </div>
              {monthlyCost > 0 && <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>≈ ${Math.round(annualCost).toLocaleString()}/year</div>}
            </div>
            {monthlyCost > 0 && (
              <button onClick={() => setShowSummary(!showSummary)}
                style={{ background: "#F5C842", color: "#0D2137", padding: "12px 24px", borderRadius: "10px", fontWeight: 800, fontSize: "14px", border: "none", cursor: "pointer" }}>
                {showSummary ? "Hide Summary" : "View Summary"}
              </button>
            )}
          </div>

          {/* Bundle suggestion */}
          {suggestion && monthlyCost > 0 && (
            <div style={{ background: "rgba(245,200,66,0.15)", borderRadius: "10px", padding: "14px 18px", marginTop: "16px", border: "1px solid rgba(245,200,66,0.3)" }}>
              <div style={{ color: "#F5C842", fontWeight: 800, fontSize: "13px" }}>💡 Peace of Mind Bundle Suggestion</div>
              <div style={{ color: "rgba(255,255,255,0.85)", fontSize: "13px", marginTop: "4px" }}>
                Our <strong style={{ color: "#F5C842" }}>{suggestion.name} Plan at {suggestion.price}</strong> covers everything you selected{suggestion.save > 0 ? ` and saves you ~$${suggestion.save.toLocaleString()}/year` : " at a similar price — plus extras included"}.
              </div>
              <a href="#plans" style={{ display: "inline-block", marginTop: "10px", background: "#F5C842", color: "#0D2137", padding: "8px 18px", borderRadius: "8px", fontSize: "12px", fontWeight: 800, textDecoration: "none" }}>View {suggestion.name} Plan →</a>
            </div>
          )}
        </div>

        {/* Summary breakdown */}
        {showSummary && selectedItems.length > 0 && (
          <div style={{ background: "#F9FAFB", borderRadius: "12px", padding: "20px 24px", marginTop: "16px", border: "2px solid #E5E7EB" }}>
            <div style={{ fontWeight: 800, color: "#0d2137", fontSize: "14px", marginBottom: "14px" }}>📋 Your Selected Services</div>
            {selectedItems.map(s => (
              <div key={s.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #eef0f5", fontSize: "13px" }}>
                <span style={{ color: "#1F2937" }}>{s.name}{s.id === "payroll_per" ? ` × ${employees}` : ""}</span>
                <span style={{ fontWeight: 700, color: "#1a73b5" }}>
                  {s.id === "payroll_per" ? `$${s.price * employees}/mo` : s.isAnnual ? `$${(s.price / 12).toFixed(0)}/mo` : `$${s.price}/mo`}
                </span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0 0", fontWeight: 900, fontSize: "15px" }}>
              <span style={{ color: "#0d2137" }}>Monthly Total</span>
              <span style={{ color: "#1a73b5" }}>${Math.round(monthlyCost)}/month</span>
            </div>
            <a href="/#contact" style={{ display: "block", textAlign: "center", marginTop: "16px", background: "linear-gradient(135deg, #1a73b5, #17a2b8)", color: "#fff", padding: "14px", borderRadius: "10px", textDecoration: "none", fontWeight: 800, fontSize: "14px" }}>
              Book Free Consultation with This Package →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function Pricing() {
  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [showCompare, setShowCompare] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("bundles");

  const faqs = [
    { q: "What does 'all-inclusive' actually mean?", a: "Every Peace of Mind plan covers bookkeeping, your annual T2 corporate tax return, personal T1 returns, and GST filing — all at one flat monthly rate. No surprise invoices at year-end." },
    { q: "Is payroll included in all plans?", a: "Payroll is available as an add-on for Essential and Pro plans at $10/mo base + $6/employee. It's fully included in Enterprise for all employees. The payroll fee covers paystubs, CRA remittances, T4s, PD7A filing, ROE, WCB compliance, and benefits administration." },
    { q: "My books are a mess. Can you still take me on?", a: "Absolutely. Backlog cleanup is one of our most common starting points. We quote a one-time catch-up fee from $499, clean everything up, then onboard you to a monthly plan. No judgment." },
    { q: "What is CRA mailbox monitoring?", a: "Once you add Go-Get as an Authorized Representative on your CRA My Business Account, we can monitor it on your behalf. We check it regularly (quarterly on Essential, monthly on Pro, bi-weekly on Enterprise), review all CRA notices, and take action before you miss a deadline — preventing penalties before they happen." },
    { q: "Can I switch plans as my business grows?", a: "Yes. Upgrade anytime. Downgrades take effect at the start of the next billing cycle. No cancellation fees." },
    { q: "Can I cancel anytime?", a: "Yes — no long-term contracts. Cancel anytime with 30 days' written notice. Any work completed up to the cancellation date is billed as normal. No penalties, no hard feelings." },
    { q: "How do I make payments?", a: "We accept E-transfer, Cash, Bank Draft, Cheque, and Pre-authorized Debit (PAD). E-transfer is the most common — simply send to Info@Go-Get.ca. Pre-authorized debit is available for monthly plans." },
    { q: "What's the difference between the Custom Builder and a bundle?", a: "The Custom Builder lets you pick only what you need — great if you already handle some services yourself. The bundles are better value if you need comprehensive coverage because they include strategic extras (like vCFO sessions, T2 filing, and compliance monitoring) that would cost significantly more if purchased à la carte." },
  ];

  const navItems = [
    { id: "bundles", label: "📦 Peace of Mind Bundles" },
    { id: "builder", label: "🛠️ Build Your Own" },
    { id: "paygo", label: "💳 Pay As You Go" },
    { id: "onetime", label: "🔧 One-Time Services" },
  ];

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: "#0D2137", overflowX: "hidden" }}>

      {/* TOP BAR */}
      

      {/* HERO */}
      <section style={{ background: "url(https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=80&fit=crop) center/cover no-repeat", padding: "64px 24px 52px", textAlign: "center" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 38, 0.72)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "780px", margin: "0 auto" }}>
          <span style={{ background: "rgba(245,200,66,0.15)", color: "#F5C842", padding: "6px 18px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>
            💼 TRANSPARENT · ALL-INCLUSIVE · NO SURPRISES
          </span>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 50px)", fontWeight: 900, color: "#fff", marginTop: "16px", marginBottom: "12px", lineHeight: 1.15 }}>
            Simple Pricing.<br /><span style={{ color: "#F5C842" }}>Built Around Your Business.</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "17px", lineHeight: 1.6, maxWidth: "560px", margin: "0 auto 28px" }}>
            Choose an all-inclusive Peace of Mind bundle, build your own custom package, or pay only for what you need. Hover the <strong style={{ color: "#F5C842" }}>ⓘ</strong> icon on any service to see exactly what's included.
          </p>
            <div style={{ marginTop: "10px" }}>
              <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
              </a>
            </div>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
            {["✅ No hidden fees", "✅ Cancel anytime", "✅ Dedicated advisor", "✅ 2-hr response guarantee"].map(t => (
              <span key={t} style={{ background: "rgba(255,255,255,0.12)", borderRadius: "50px", padding: "8px 16px", color: "#fff", fontSize: "13px", fontWeight: 600 }}>{t}</span>
            ))}
          </div>
        </div>
      
      </div></section>

      {/* Team trust strip */}
      <div style={{ background: "#F9FAFB", padding: "20px 24px", borderBottom: "1px solid #E5E7EB" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", gap: "28px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img
              src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/f8f8c53d9_2FullTeam.jpg"
              alt="GO-GET team"
              style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover", border: "2px solid #1a73b5" }}
            />
            <div style={{ fontSize: "13px", color: "#374151" }}>
              <strong style={{ color: "#0D2137" }}>Managed by real people</strong> — our team handles your books every month
            </div>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "6px 14px" }}>
              <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/d8fa081bf_image.png" alt="Saskatoon West Business Association" style={{ height: "28px", width: "auto" }} />
            </div>
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "6px 14px" }}>
              <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/bf85836ca_image.png" alt="SK Chamber of Commerce" style={{ height: "28px", width: "auto" }} />
            </div>
          </div>
        </div>
      </div>


      {/* SECTION NAV */}
      <div style={{ background: "#fff", borderBottom: "3px solid #E5E7EB", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", overflowX: "auto" }}>
          {navItems.map(n => (
            <button key={n.id} onClick={() => { setActiveSection(n.id); document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth" }); }}
              style={{ padding: "18px 24px", border: "none", background: "none", cursor: "pointer", fontWeight: 700, fontSize: "14px", color: activeSection === n.id ? "#1a73b5" : "#666", borderBottom: `3px solid ${activeSection === n.id ? "#1a73b5" : "transparent"}`, whiteSpace: "nowrap", transition: "all 0.2s" }}>
              {n.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── SECTION I: BUNDLES ─────────────────────────────────────────────── */}
      <section id="bundles" style={{ padding: "70px 24px", background: "#F9FAFB" }}>
        <div style={{ maxWidth: "1150px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 16px", borderRadius: "50px", fontSize: "12px", fontWeight: 700 }}>SECTION I</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 900, color: "#0d2137", marginTop: "12px" }}>
              Exclusive Peace of Mind Flat Monthly Packages
            </h2>
            <p style={{ color: "#666", fontSize: "16px", marginTop: "8px", maxWidth: "580px", margin: "10px auto 0" }}>
              One flat fee. Everything covered. Your dedicated advisor handles it all — bookkeeping, tax, compliance, and more.
            </p>
          </div>

          {/* Pain point strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px", marginBottom: "48px", marginTop: "32px" }}>
            {[
              { icon: "📵", title: "Non-Responsive Accountant?", fix: "Dedicated advisor. 2-hr response. Guaranteed." },
              { icon: "📁", title: "Messed-Up Books & Backlogs?", fix: "We clean it up. Backlog included in onboarding." },
              { icon: "⚠️", title: "CRA Fines & Penalties?", fix: "CRA mailbox monitoring. Every deadline. Every time." },
            ].map(p => (
              <div key={p.title} style={{ background: "#fff", borderRadius: "12px", padding: "18px 20px", border: "2px solid #ffe082", display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <span style={{ fontSize: "28px", flexShrink: 0 }}>{p.icon}</span>
                <div>
                  <div style={{ fontWeight: 800, color: "#1F2937", fontSize: "14px", marginBottom: "4px" }}>{p.title}</div>
                  <div style={{ color: "#2e7d32", fontSize: "13px", fontWeight: 600 }}>✅ {p.fix}</div>
                </div>
              </div>
            ))}
          </div>

          {/* 3 plan cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: "28px", alignItems: "start" }}>
            {PLANS.map(plan => (
              <div key={plan.id} style={{ borderRadius: "22px", overflow: "hidden", border: plan.highlight ? "3px solid #1a73b5" : "2px solid #e0e8f5", boxShadow: plan.highlight ? "0 20px 56px rgba(26,115,181,0.22)" : "0 6px 20px rgba(0,0,0,0.07)", transform: plan.highlight ? "scale(1.03)" : "scale(1)", background: "#fff" }}>
                {plan.badge && (
                  <div style={{ background: plan.highlight ? "#F5C842" : "linear-gradient(135deg, #0d2137, #1a4a6a)", textAlign: "center", padding: "10px", fontSize: "13px", fontWeight: 900, color: plan.highlight ? "#0D2137" : "#F5C842" }}>{plan.badge}</div>
                )}
                <div style={{ background: `linear-gradient(135deg, ${plan.color1}, ${plan.color2})`, padding: "30px 28px 26px" }}>
                  <div style={{ fontSize: "36px", marginBottom: "8px" }}>{plan.emoji}</div>
                  <div style={{ fontSize: "20px", fontWeight: 900, color: "#fff", marginBottom: "2px" }}>{plan.name}</div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", marginBottom: "16px" }}>{plan.tagline}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "4px", marginBottom: "10px" }}>
                    <span style={{ fontSize: "52px", fontWeight: 900, color: "#fff", lineHeight: 1 }}>{plan.price}</span>
                    <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "15px" }}>/month</span>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.13)", borderRadius: "8px", padding: "9px 12px" }}>
                    <span style={{ color: "#F5C842", fontSize: "13px", fontWeight: 700, fontStyle: "italic" }}>"{plan.promise}"</span>
                  </div>
                </div>

                <div style={{ padding: "22px 26px 0" }}>
                  <div style={{ fontSize: "11px", fontWeight: 800, color: "#1a73b5", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "12px" }}>Everything Included:</div>
                  {plan.features.map((f, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px", padding: "7px 0", borderBottom: "1px solid #f0f4f8", fontSize: "13px", color: "#1F2937" }}>
                      <span style={{ fontSize: "14px", flexShrink: 0, marginTop: "1px" }}>{f.icon}</span>
                      <span style={{ flex: 1 }}>{f.label}</span>
                      <Info tip={f.tip} />
                    </div>
                  ))}
                </div>

                {/* Payroll note */}
                <div style={{ margin: "16px 26px", background: "#fff8e1", borderRadius: "8px", padding: "10px 14px", border: "1px solid #ffe082" }}>
                  <span style={{ fontSize: "12px", color: "#856404", fontWeight: 600 }}>➕ {plan.payrollNote}</span>
                  <Info tip="Payroll includes: paystubs, direct deposit, source deductions, CRA remittances (PD7A), T4 & T4 Summary, ROE with Service Canada, WCB compliance, and benefits administration." />
                </div>

                <div style={{ padding: "0 26px" }}>
                  <div style={{ fontSize: "11px", fontWeight: 800, color: "#6B7280", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>Best For:</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "20px" }}>
                    {plan.bestFor.map(b => (
                      <span key={b} style={{ background: "#eef4ff", color: "#1a73b5", borderRadius: "50px", padding: "3px 10px", fontSize: "11px", fontWeight: 600 }}>{b}</span>
                    ))}
                  </div>
                </div>

                <div style={{ padding: "0 26px 26px" }}>
                  <a href="/#contact" style={{ display: "block", textAlign: "center", padding: "14px", borderRadius: "10px", fontSize: "14px", fontWeight: 900, textDecoration: "none", background: plan.highlight ? "linear-gradient(135deg, #1a73b5, #17a2b8)" : plan.id === "enterprise" ? "linear-gradient(135deg, #F5C842, #f5a623)" : "transparent", color: plan.highlight ? "#fff" : plan.id === "enterprise" ? "#0D2137" : "#1a73b5", border: plan.id === "essential" ? "2px solid #1a73b5" : "none", boxShadow: plan.highlight ? "0 4px 16px rgba(26,115,181,0.3)" : "none" }}>
                    {plan.id === "enterprise" ? "Talk to Us About Enterprise" : "Get Started — Free Consult"}
                  </a>
                  <p style={{ textAlign: "center", color: "#aaa", fontSize: "11px", marginTop: "8px" }}>No commitment · Free 15-min call first</p>
                </div>
              </div>
            ))}
          </div>

          {/* Compare toggle */}
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <button onClick={() => setShowCompare(!showCompare)}
              style={{ background: "none", border: "2px solid #1a73b5", color: "#1a73b5", padding: "12px 28px", borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
              {showCompare ? "▲ Hide Comparison Table" : "▼ Full Feature Comparison Table"}
            </button>
          </div>

          {showCompare && (
            <div style={{ marginTop: "28px", background: "#fff", borderRadius: "18px", overflow: "auto", boxShadow: "0 8px 28px rgba(0,0,0,0.09)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "600px" }}>
                <thead>
                  <tr style={{ background: "linear-gradient(135deg, #0d2137, #1a73b5)" }}>
                    <th style={{ padding: "16px 20px", textAlign: "left", color: "rgba(255,255,255,0.7)", fontSize: "12px", fontWeight: 700, width: "32%" }}>
                      Feature <Info tip="Hover any row label for details on what this service includes." />
                    </th>
                    {[{ n: "🌱 Essential", p: "$299/mo" }, { n: "🚀 Pro", p: "$599/mo" }, { n: "🏆 Enterprise", p: "$1,499/mo" }].map((h, i) => (
                      <th key={i} style={{ padding: "16px 14px", textAlign: "center", color: i === 1 ? "#F5C842" : "#fff", fontSize: "13px", fontWeight: 900, background: i === 1 ? "rgba(245,200,66,0.08)" : "transparent" }}>
                        {h.n}<br /><span style={{ color: "#F5C842", fontSize: "14px" }}>{h.p}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row, i) => (
                    <tr key={row.label} style={{ background: i % 2 === 0 ? "#F9FAFB" : "#fff" }}>
                      <td style={{ padding: "12px 20px", fontWeight: 600, color: "#0d2137", fontSize: "13px" }}>
                        {row.label}<Info tip={row.tip} />
                      </td>
                      {[row.e, row.p, row.en].map((val, j) => (
                        <td key={j} style={{ padding: "12px 14px", textAlign: "center", fontSize: "12px", fontWeight: val.startsWith("✅") ? 700 : 400, color: val.startsWith("✅") ? "#2e7d32" : val === "—" ? "#ccc" : j === 1 ? "#1a73b5" : "#6B7280", background: j === 1 ? "rgba(26,115,181,0.03)" : "transparent" }}>{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* ── SECTION II: CUSTOM BUILDER ─────────────────────────────────────── */}
      <section id="builder" style={{ padding: "70px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 16px", borderRadius: "50px", fontSize: "12px", fontWeight: 700 }}>SECTION II</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 900, color: "#0d2137", marginTop: "12px" }}>Build Your Own Custom Package</h2>
            <p style={{ color: "#666", fontSize: "15px", marginTop: "8px" }}>Not ready for a bundle? Pick exactly what you need. Your price updates in real time.</p>
          </div>
          <CustomBuilder />
        </div>
      </section>

      {/* ── SECTION III: PAY AS YOU GO ─────────────────────────────────────── */}
      <section id="paygo" style={{ padding: "70px 24px", background: "#F9FAFB" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 16px", borderRadius: "50px", fontSize: "12px", fontWeight: 700 }}>SECTION III</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 900, color: "#0d2137", marginTop: "12px" }}>Pay As You Go</h2>
            <p style={{ color: "#666", fontSize: "15px", marginTop: "8px" }}>Individual services billed only when you need them. No monthly commitment.</p>
          </div>
          {PAYG_SERVICES.map(cat => (
            <div key={cat.category} style={{ marginBottom: "32px" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 800, color: "#1a73b5", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "12px", paddingBottom: "8px", borderBottom: "2px solid #E5E7EB" }}>{cat.category}</h3>
              <div style={{ background: "#fff", borderRadius: "14px", overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                {cat.items.map((item, i) => (
                  <div key={item.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 22px", background: i % 2 === 0 ? "#F9FAFB" : "#fff", borderBottom: i < cat.items.length - 1 ? "1px solid #eef0f5" : "none" }}>
                    <span style={{ fontWeight: 600, color: "#0d2137", fontSize: "14px", display: "flex", alignItems: "center" }}>
                      {item.name}<Info tip={item.tip} />
                    </span>
                    <span style={{ fontWeight: 900, color: "#1a73b5", fontSize: "15px", textAlign: "right", minWidth: "110px" }}>{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION IV: ONE-TIME ───────────────────────────────────────────── */}
      <section id="onetime" style={{ padding: "70px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 16px", borderRadius: "50px", fontSize: "12px", fontWeight: 700 }}>SECTION IV</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 900, color: "#0d2137", marginTop: "12px" }}>One-Time Setup & Support Services</h2>
            <p style={{ color: "#666", fontSize: "15px", marginTop: "8px" }}>Fixed-fee services you only need once. No subscription required.</p>
          </div>
          <div style={{ background: "#fff", borderRadius: "16px", overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.08)", border: "2px solid #E5E7EB" }}>
            <div style={{ background: "linear-gradient(135deg, #0d2137, #1a73b5)", padding: "16px 24px", display: "grid", gridTemplateColumns: "1fr auto", gap: "12px" }}>
              <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px", fontWeight: 700 }}>Service</span>
              <span style={{ color: "#F5C842", fontSize: "13px", fontWeight: 700, textAlign: "right" }}>Price</span>
            </div>
            {ONE_TIME.map((item, i) => (
              <div key={item.name} style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", padding: "16px 24px", background: i % 2 === 0 ? "#F9FAFB" : "#fff", borderBottom: i < ONE_TIME.length - 1 ? "1px solid #eef0f5" : "none", gap: "16px" }}>
                <div>
                  <span style={{ fontWeight: 700, color: "#0d2137", fontSize: "14px" }}>{item.name}</span>
                  <Info tip={item.tip} />
                </div>
                <span style={{ fontWeight: 900, color: "#1a73b5", fontSize: "15px", textAlign: "right", whiteSpace: "nowrap" }}>{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "60px 24px", background: "#F9FAFB" }}>
        <div style={{ maxWidth: "740px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#0d2137" }}>Pricing Questions Answered</h2>
          </div>
          {faqs.map((f, i) => (
            <div key={i} style={{ borderRadius: "12px", marginBottom: "10px", overflow: "hidden", border: "2px solid #E5E7EB" }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ width: "100%", padding: "16px 20px", background: openFaq === i ? "#1a73b5" : "#fff", border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: "14px", color: openFaq === i ? "#fff" : "#0d2137", textAlign: "left" }}>{f.q}</span>
                <span style={{ color: openFaq === i ? "#F5C842" : "#1a73b5", fontWeight: 900, fontSize: "20px", flexShrink: 0, marginLeft: "10px" }}>{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && <div style={{ padding: "16px 20px", background: "#F9FAFB" }}><p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>{f.a}</p></div>}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: "64px 24px", background: "linear-gradient(135deg, #0d2137, #1a73b5)", textAlign: "center" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <div style={{ fontSize: "44px", marginBottom: "14px" }}>🤝</div>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#fff", marginBottom: "12px" }}>Not Sure What You Need?</h2>
          <p style={{ color: "rgba(255,255,255,0.82)", fontSize: "16px", marginBottom: "28px", lineHeight: 1.6 }}>
            Book a free 15-minute call. We'll assess your situation and give you an honest recommendation — bundle, custom, or pay-as-you-go.
          </p>
          <a href="/#contact" style={{ background: "#F5C842", color: "#0D2137", padding: "16px 44px", borderRadius: "12px", fontSize: "16px", fontWeight: 900, textDecoration: "none", boxShadow: "0 8px 24px rgba(245,200,66,0.35)", display: "inline-block" }}>
            Book My Free Consultation →
          </a>
          <div style={{ marginTop: "18px", display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>📞 +1 (306) 227-5905</span>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>📧 Info@Go-Get.ca</span>
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>🕐 Mon–Fri 10am–6pm</span>
          </div>
        </div>
      </section>

      
      {/* ── LEAD CAPTURE ── */}
      <section style={{ padding: "56px 24px", background: "linear-gradient(135deg, #f5c842 0%, #f5a623 100%)" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "36px", marginBottom: "10px" }}>📥</div>
          <h2 style={{ fontSize: "21px", fontWeight: 900, color: "#0d2137", marginBottom: "8px" }}>Free: Which Plan Is Right for My Business?</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px", lineHeight: 1.6 }}>Tell us your situation — we'll email you a personalised plan recommendation with exact pricing. No sales pressure.</p>
          {!lcDone ? (
            <form onSubmit={e => { e.preventDefault(); setLcDone(true); }} style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
              <input type="text" placeholder="First name" value={lcName} onChange={e => setLcName(e.target.value)} required
                style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", minWidth: "140px", flex: 1 }} />
              <input type="email" placeholder="Email address" value={lcEmail} onChange={e => setLcEmail(e.target.value)} required
                style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", minWidth: "220px", flex: 2 }} />
              <button type="submit" style={{ background: "#0d2137", color: "#f5c842", padding: "13px 22px", borderRadius: "8px", fontWeight: 900, fontSize: "13px", border: "none", cursor: "pointer" }}>Get My Recommendation →</button>
            </form>
          ) : (
            <div style={{ background: "#0d2137", color: "#f5c842", padding: "16px 28px", borderRadius: "12px", fontWeight: 700, fontSize: "15px" }}>✅ On its way — check your inbox!</div>
          )}
          <p style={{ color: "rgba(0,0,0,0.4)", fontSize: "11px", marginTop: "10px" }}>Go-Get CPAs · SK Only · No spam, unsubscribe anytime</p>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>All Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>See everything we offer</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/onetimeservices" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🔧</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>One-Time Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Not ready for monthly?</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/addons" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>➕</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Add-Ons</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Payroll, vCFO, monitoring</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Starting a new business?</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/offer149" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🔥</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>$149 Offer</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Self-employed · SK only</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/testimonials" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>⭐</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Reviews</div><div style={{ color: "#6B7280", fontSize: "11px" }}>See what clients say</div></div>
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
<footer style={{ background: "#0a1628", padding: "20px", textAlign: "center", color: "rgba(255,255,255,0.5)", fontSize: "12px" }}>
        © 2026 GO-GET Inc. | Saskatoon & Regina, Saskatchewan
        <span style={{ margin: "0 10px" }}>|</span>
        <a href="/" style={{ color: "#F5C842", textDecoration: "none" }}>Home</a> ·{" "}
        <a href="/about" style={{ color: "#F5C842", textDecoration: "none" }}>About</a> ·{" "}
        <a href="/testimonials" style={{ color: "#F5C842", textDecoration: "none" }}>Reviews</a>
      </footer>
    </div>
  );
}
