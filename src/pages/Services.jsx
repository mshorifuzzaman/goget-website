import React, { useEffect } from 'react';
import { useState } from "react";

const SERVICES = [
  {
    slug: "bookkeeping",
    icon: "📚",
    title: "Bookkeeping & Reconciliation",
    headline: "Professional Bookkeeping Services in Saskatchewan",
    metaDesc: "Go-Get Inc. offers weekly bookkeeping and bank reconciliation for Saskatchewan businesses. Stay accurate, compliant, and stress-free year-round.",
    keywords: ["bookkeeping Saskatchewan", "small business bookkeeping Regina", "bookkeeping Saskatoon", "weekly bookkeeping service Canada"],
    hero: "Never fall behind on your books again. Go-Get keeps your financials clean, current, and CRA-ready — so you're always prepared, not scrambling.",
    whatIs: "Bookkeeping is the foundation of every healthy business. It means recording every transaction, categorizing income and expenses, and reconciling your bank accounts so your numbers always match reality. Without it, you're flying blind.",
    whyMatters: "CRA audits, GST/PST filings, payroll remittances, and T2 corporate returns all depend on accurate books. Messy bookkeeping leads to penalties, missed deductions, and sleepless nights. Clean books = peace of mind.",
    included: ["Transaction categorization & coding", "Bank & credit card reconciliation", "Expense tracking & reporting", "Month-end financial summaries", "QuickBooks Online management", "CRA-ready records year-round"],
    whoFor: "Saskatchewan small businesses, retail stores, restaurants, contractors, and any business owner who doesn't want to spend weekends doing their own books.",
    faq: [
      { q: "How often do you update my books?", a: "Weekly — so you always have an up-to-date view of your finances." },
      { q: "Do I need QuickBooks?", a: "We include a QBO subscription with our Pro and Enterprise plans. We handle the setup too." },
      { q: "Can you catch up on old books?", a: "Yes. We offer catch-up bookkeeping for businesses that have fallen behind." },
    ],
  },
  {
    slug: "account-reconciliation",
    icon: "🏦",
    title: "Account Reconciliation",
    headline: "Bank & Account Reconciliation Services — Saskatchewan",
    metaDesc: "Go-Get Inc. reconciles your business bank and credit accounts monthly. Catch errors, prevent fraud, and keep your Saskatchewan business finances accurate.",
    keywords: ["account reconciliation Saskatchewan", "bank reconciliation service Canada", "business account reconciliation Regina"],
    hero: "Unmatched numbers cost businesses thousands every year. Our reconciliation service catches every discrepancy — before it becomes a problem.",
    whatIs: "Account reconciliation is the process of comparing your internal financial records against your bank and credit card statements to ensure they match perfectly. Any gaps are investigated and resolved.",
    whyMatters: "Unreconciled accounts hide errors, duplicate charges, unauthorized transactions, and missed income. CRA also expects your records to match your bank statements — discrepancies raise red flags.",
    included: ["All business accounts reconciled monthly", "Bank statement matching", "Credit card reconciliation", "Discrepancy identification & resolution", "Monthly reconciliation reports", "Audit-ready documentation"],
    whoFor: "Businesses with multiple bank accounts, credit cards, or payment processors — restaurants, retailers, contractors, and growing SMEs.",
    faq: [
      { q: "What counts as an 'account'?", a: "Any bank account, credit card, line of credit, or payment processor account (e.g. Square, Stripe)." },
      { q: "What if you find an error?", a: "We flag it immediately and work with you to resolve it — whether it's a bank error or a bookkeeping entry." },
      { q: "How far back can you reconcile?", a: "We can reconcile up to 3 years back as part of a catch-up engagement." },
    ],
  },
  {
    slug: "gst-pst-filing",
    icon: "🧾",
    title: "GST/PST Filing",
    headline: "GST/PST Filing Services for Saskatchewan Businesses",
    metaDesc: "Let Go-Get Inc. handle your GST/PST filings in Saskatchewan. Always accurate, always on time, and fully CRA compliant.",
    keywords: ["GST filing Saskatchewan", "PST filing Regina", "GST PST accountant Saskatoon", "sales tax filing Canada small business"],
    hero: "Missing a GST/PST deadline costs you money. We handle every filing on time — so you never pay a late penalty again.",
    whatIs: "GST (Goods and Services Tax) and PST (Provincial Sales Tax) are collected by most Saskatchewan businesses and must be remitted to CRA and Saskatchewan Finance on a regular schedule — monthly or quarterly depending on your revenue.",
    whyMatters: "Late or incorrect GST/PST filings result in interest charges and penalties. CRA takes sales tax compliance seriously — errors can trigger audits. Getting it right the first time protects your bottom line.",
    included: ["GST returns — all filing frequencies", "Saskatchewan PST filing", "Input tax credit (ITC) optimization", "CRA correspondence handling", "Filing confirmations provided", "Proactive deadline reminders"],
    whoFor: "Any Saskatchewan business registered for GST/PST — from sole proprietors to incorporated companies.",
    faq: [
      { q: "Do I need to be GST registered?", a: "If your revenue exceeds $30,000 in a year, GST registration is mandatory. We can help you register." },
      { q: "What's the difference between GST and PST in Saskatchewan?", a: "GST is federal (5%) and PST is provincial (6%). Saskatchewan has separate PST — unlike provinces with HST." },
      { q: "Can you file for past periods?", a: "Yes — we handle back-filings and work with CRA to minimize penalties." },
    ],
  },
  {
    slug: "t2-corporate-tax",
    icon: "🏛️",
    title: "T2 Corporate Tax Return",
    headline: "T2 Corporate Tax Return Filing — Saskatchewan CPAs",
    metaDesc: "Go-Get Inc. prepares and files T2 corporate tax returns for Saskatchewan businesses. Maximize deductions and stay fully CRA compliant.",
    keywords: ["T2 corporate tax return Saskatchewan", "corporate tax accountant Regina", "T2 filing Saskatoon", "incorporated business tax Canada"],
    hero: "Your T2 is one of the most important filings your corporation makes each year. Our CPAs handle it with precision — and find every deduction you're entitled to.",
    whatIs: "The T2 Corporation Income Tax Return is filed annually by every incorporated Canadian business. It reports corporate income, deductions, and taxes owed to CRA. Deadlines and penalties are strict.",
    whyMatters: "A properly prepared T2 can save your corporation thousands through legitimate deductions, credits, and tax planning strategies. An incorrect T2 invites CRA scrutiny and reassessments.",
    included: ["Full T2 corporate return preparation", "Tax minimization strategies", "Capital cost allowance (CCA) optimization", "Small business deduction application", "CRA e-filing with confirmation", "Year-round CPA support"],
    whoFor: "All incorporated Saskatchewan businesses — from newly incorporated startups to established corporations with complex structures.",
    faq: [
      { q: "When is the T2 due?", a: "6 months after your fiscal year end. But any taxes owed are due within 3 months (2 months for some corporations)." },
      { q: "What if I missed a filing year?", a: "We handle prior year filings and work with CRA to reduce penalties through voluntary disclosure." },
      { q: "Do you handle multi-provincial corporations?", a: "Yes — our CPAs are licensed in both Saskatchewan and Alberta." },
    ],
  },
  {
    slug: "t1-personal-tax",
    icon: "👤",
    title: "Personal T1 Tax Returns",
    headline: "Personal T1 Tax Return Filing in Saskatchewan",
    metaDesc: "Go-Get Inc. files T1 personal tax returns for business owners and their families in Saskatchewan. Maximize every deduction. Minimize stress.",
    keywords: ["T1 personal tax return Saskatchewan", "personal tax accountant Regina", "T1 filing Saskatoon", "income tax return Canada"],
    hero: "Your personal tax return shouldn't be an afterthought. Our CPAs ensure you get every credit and deduction you deserve — from RRSP contributions to home office expenses.",
    whatIs: "The T1 General is Canada's personal income tax return, filed annually by every individual. For business owners, it includes business income, dividends, capital gains, and various personal credits.",
    whyMatters: "Business owners have complex T1s — shareholder dividends, self-employment income, home office deductions, vehicle expenses. A CPA finds deductions a generic tax app misses every time.",
    included: ["T1 returns for business owners & family", "Business income reporting (T2125)", "RRSP & TFSA optimization", "Home office & vehicle deductions", "Rental income reporting", "CRA e-filing with NETFILE confirmation"],
    whoFor: "Business owners, incorporated professionals, and their family members — especially those with multiple income sources.",
    faq: [
      { q: "Can you file for my spouse and kids too?", a: "Yes — up to 5 T1 returns are included in our Pro and Enterprise plans." },
      { q: "What if I have rental income?", a: "We handle rental income, capital gains, and investment income as part of the T1 filing." },
      { q: "When is the T1 due?", a: "April 30 for most individuals. Self-employed individuals have until June 15, but taxes owed are still due April 30." },
    ],
  },
  {
    slug: "t4a-t5-slips",
    icon: "📄",
    title: "T4A & T5 Slip Preparation",
    headline: "T4A & T5 Slip Preparation — Saskatchewan Payroll Experts",
    metaDesc: "Go-Get Inc. prepares and files T4A and T5 slips for Saskatchewan businesses. Accurate, on-time, and fully CRA compliant.",
    keywords: ["T4A slips Saskatchewan", "T5 slips Canada", "payroll slips filing Regina", "contractor payment slips CRA"],
    hero: "T4A and T5 slips must be issued accurately and on time — or CRA penalties follow. We handle your slips so recipients get what they need and you stay fully compliant.",
    whatIs: "T4A slips report payments made to contractors, freelancers, and self-employed individuals. T5 slips report investment income like dividends paid to shareholders. Both must be filed with CRA by the end of February each year.",
    whyMatters: "Failure to issue T4As means CRA may disallow the business deduction. T5s are critical for shareholder dividend reporting. Late or incorrect slips attract penalties per slip.",
    included: ["T4A preparation for contractors & vendors", "T5 preparation for shareholders & investors", "CRA e-filing of all slips", "Recipient copies provided", "Scalable to any business size", "February deadline management"],
    whoFor: "Businesses that pay contractors, freelancers, or sub-trades, and incorporated businesses that pay dividends to shareholders.",
    faq: [
      { q: "What's the deadline for T4A/T5 slips?", a: "The last day of February following the tax year — e.g. February 28, 2025 for 2024 slips." },
      { q: "What if I pay contractors in cash?", a: "Cash payments over $500 still require a T4A. We'll help you get them right." },
      { q: "Do T5 slips affect personal taxes?", a: "Yes — T5 dividends appear on the shareholder's personal T1 return, which we also handle." },
    ],
  },
  {
    slug: "payroll-management",
    icon: "💰",
    title: "Full Payroll Management",
    headline: "Payroll Management Services for Saskatchewan Businesses",
    metaDesc: "Go-Get Inc. manages full payroll for Saskatchewan businesses — including T4s, PD7A remittances, ROE, WCB, and IRCC/SINP compliance.",
    keywords: ["payroll management Saskatchewan", "payroll service Regina", "payroll outsourcing Saskatoon", "small business payroll Canada"],
    hero: "Payroll errors damage employee trust and attract CRA penalties. Our full payroll management service handles every detail — from calculations to remittances to T4s.",
    whatIs: "Payroll management covers calculating employee wages, deducting CPP, EI, and income tax, remitting those deductions to CRA on time, issuing pay stubs, and filing year-end T4s. It's complex, time-sensitive, and non-negotiable.",
    whyMatters: "CRA payroll audits are common and costly. Late remittances attract daily interest. Missing T4s mean penalties per slip. For businesses with newcomer employees, IRCC/SINP compliance adds another layer of complexity.",
    included: ["Full payroll calculation & processing", "CRA remittances (PD7A)", "T4 slip preparation & filing", "Record of Employment (ROE) issuance", "WCB reporting", "IRCC/SINP compliance support", "Pay stub generation"],
    whoFor: "Saskatchewan businesses of any size with employees — especially those with newcomer workers requiring IRCC or SINP documentation support.",
    faq: [
      { q: "How often do you process payroll?", a: "Weekly, bi-weekly, or semi-monthly — whatever matches your pay cycle." },
      { q: "What is PD7A?", a: "It's the CRA payroll deduction remittance form — we handle it every pay period." },
      { q: "Do you handle WCB filings?", a: "Yes — WCB annual returns and premium calculations are included." },
    ],
  },
  {
    slug: "quickbooks-online",
    icon: "💻",
    title: "QuickBooks Online (QBO) Setup & Management",
    headline: "QuickBooks Online Setup & Support — Saskatchewan",
    metaDesc: "Go-Get Inc. includes QBO subscription, setup, and ongoing management for Saskatchewan businesses. Cloud accounting made simple.",
    keywords: ["QuickBooks Online Saskatchewan", "QBO setup Regina", "QuickBooks accountant Saskatoon", "cloud accounting Canada small business"],
    hero: "QuickBooks Online is Canada's #1 accounting software — and we include the subscription, setup, and management as part of your Go-Get plan.",
    whatIs: "QuickBooks Online (QBO) is cloud-based accounting software that lets you track income, expenses, invoices, payroll, and reports in real time — from any device. It's the gold standard for Canadian small business accounting.",
    whyMatters: "Manual spreadsheets lead to errors and eat your time. QBO automates bank feeds, invoice reminders, expense categorization, and reporting — giving you a live view of your business finances at all times.",
    included: ["QBO subscription included", "Full account setup & chart of accounts", "Bank feed integration", "Invoice & expense templates", "Custom financial reports", "Ongoing QBO support & training"],
    whoFor: "Any Saskatchewan business ready to move away from manual bookkeeping or upgrade from basic software to a fully managed cloud accounting solution.",
    faq: [
      { q: "Is QBO really included?", a: "Yes — the QBO subscription is included in our Pro and Enterprise plans at no extra cost." },
      { q: "Can I access my books anytime?", a: "Absolutely. QBO is cloud-based — log in from any device, anywhere." },
      { q: "What if I already have QBO?", a: "We connect to your existing account and clean up the setup if needed." },
    ],
  },
  {
    slug: "vcfo-strategic-planning",
    icon: "📊",
    title: "vCFO-Level Strategic Planning",
    headline: "Virtual CFO Services for Saskatchewan Businesses",
    metaDesc: "Go-Get Inc. offers vCFO-level strategic financial planning for Saskatchewan businesses. Make better decisions with expert financial guidance.",
    keywords: ["virtual CFO Saskatchewan", "vCFO services Regina", "strategic financial planning Canada", "CFO outsourcing small business Saskatchewan"],
    hero: "You don't need a full-time CFO to think like one. Our vCFO service gives you executive-level financial strategy at a fraction of the cost.",
    whatIs: "A virtual CFO (vCFO) provides the strategic financial oversight that growing businesses need — without the $150K+ salary. We analyze your numbers, identify trends, model scenarios, and help you make decisions that grow your business.",
    whyMatters: "Most small business owners are experts in their trade — not financial strategy. A vCFO bridges that gap, turning your accounting data into actionable business intelligence that drives growth and protects margins.",
    included: ["Monthly financial review & analysis", "Cash flow forecasting", "Profitability analysis by service/product", "Budget creation & variance tracking", "Growth scenario modeling", "Strategic recommendations report"],
    whoFor: "Growing Saskatchewan businesses ready to move beyond basic bookkeeping and use their financial data as a competitive advantage.",
    faq: [
      { q: "How is vCFO different from a regular accountant?", a: "An accountant looks backward (what happened). A vCFO looks forward (what should happen) and helps you plan strategically." },
      { q: "How often do we meet?", a: "Monthly strategy sessions are included — plus ad hoc support as needed." },
      { q: "Is this only for large businesses?", a: "No — vCFO services are especially valuable for businesses in the $500K–$5M revenue range looking to scale." },
    ],
  },
  {
    slug: "financial-alerts-analysis",
    icon: "🔔",
    title: "Real-Time Financial Alerts & Analysis",
    headline: "Real-Time Financial Monitoring for Saskatchewan Businesses",
    metaDesc: "Go-Get Inc. provides real-time financial alerts and analysis — so Saskatchewan business owners always know what's happening with their money.",
    keywords: ["financial monitoring Saskatchewan", "real-time accounting alerts Canada", "business financial analysis Regina", "cash flow alerts small business"],
    hero: "Know what's happening with your money the moment it matters. Our real-time alerts keep you ahead of cash flow issues, overspending, and anomalies.",
    whatIs: "Real-time financial alerts are automated notifications triggered by meaningful changes in your business finances — a large expense, low cash balance, overdue invoice, or unusual transaction. Combined with regular analysis, you're always in the know.",
    whyMatters: "Most business owners find out about financial problems weeks or months after they happen. Real-time monitoring flips that — you get early warnings that allow you to act before a small issue becomes a big one.",
    included: ["Custom alert thresholds setup", "Cash flow monitoring", "Unusual transaction flags", "Monthly variance analysis", "Weekly financial snapshot emails", "Immediate escalation protocol"],
    whoFor: "Business owners who want to stay connected to their finances without drowning in numbers — especially those managing multiple locations or revenue streams.",
    faq: [
      { q: "What kind of alerts do I get?", a: "Low cash balance, large transactions, overdue invoices, payroll anomalies, and budget overruns — all customizable." },
      { q: "How are alerts delivered?", a: "Via email and optionally SMS — you choose what matters most to you." },
      { q: "Is this just automated software?", a: "No — our team reviews flagged items and adds context before alerting you." },
    ],
  },
  {
    slug: "government-benefit-updates",
    icon: "🏛️",
    title: "Early Access — Government Benefit Updates",
    headline: "Government Business Benefits & Grants — Saskatchewan",
    metaDesc: "Stay ahead of government grants, subsidies, and tax credits with Go-Get Inc.'s proactive benefit monitoring for Saskatchewan businesses.",
    keywords: ["government grants Saskatchewan business", "business subsidies Canada", "CRA benefit updates Saskatchewan", "CEBA CEWS grants Regina"],
    hero: "Government programs change constantly — and most business owners miss out simply because they didn't know in time. We keep you informed and ready to apply.",
    whatIs: "Federal and provincial governments regularly introduce new grants, subsidies, tax credits, and relief programs for businesses. Early awareness means you can plan ahead and submit applications before funding runs out.",
    whyMatters: "Programs like the Canada Digital Adoption Program, SR&ED credits, Saskatchewan job creation incentives, and Indigenous business grants can be worth thousands — but they have deadlines and eligibility windows that pass quickly.",
    included: ["Monthly government program digest", "Eligibility assessment for new programs", "Application support & documentation", "CRA benefit account monitoring", "SINP & IRCC update tracking", "Priority alerts for new funding"],
    whoFor: "Saskatchewan businesses, Indigenous entrepreneurs, newcomer business owners, and any company looking to leverage available government support.",
    faq: [
      { q: "What programs do you track?", a: "Federal CRA programs, Saskatchewan provincial grants, WCB incentives, SINP employer streams, and Indigenous business funding." },
      { q: "Do you help with applications?", a: "Yes — we assess eligibility and assist with documentation for qualifying programs." },
      { q: "How often do programs change?", a: "Frequently — especially in budget seasons (March/April). Our team monitors weekly." },
    ],
  },
  {
    slug: "tailored-insights-benchmarks",
    icon: "🎯",
    title: "Tailored Insights & Industry Benchmarks",
    headline: "Business Performance Benchmarking — Saskatchewan",
    metaDesc: "Go-Get Inc. delivers tailored financial insights and industry benchmarks to help Saskatchewan businesses understand where they stand and how to grow.",
    keywords: ["business benchmarking Saskatchewan", "industry financial benchmarks Canada", "KPI reporting small business Regina", "business performance insights"],
    hero: "Knowing your numbers is one thing. Knowing how they compare to your industry — and what to do about it — is what separates growing businesses from stagnant ones.",
    whatIs: "Tailored insights use your specific financial data to surface meaningful patterns — your most profitable services, highest-cost months, and growth trends. Benchmarking compares your performance to industry averages so you know where you stand.",
    whyMatters: "Without benchmarks, you don't know if your margins are strong or weak, your overhead is high or normal, or your growth is on track. Data-driven decisions beat gut-feel decisions every time.",
    included: ["Quarterly performance report", "Industry benchmark comparison", "Top revenue & expense drivers", "Profit margin analysis", "Year-over-year trend charts", "Actionable improvement recommendations"],
    whoFor: "Growth-minded Saskatchewan business owners who want to use data — not just instinct — to run their business better.",
    faq: [
      { q: "What industries do you benchmark?", a: "Retail, restaurants, construction, healthcare, professional services, and more — we source Canadian industry data." },
      { q: "How is this different from a regular financial report?", a: "Standard reports show what happened. Benchmarked insights show whether that's good, bad, or average — and what to do next." },
      { q: "How often do I get these insights?", a: "Quarterly deep-dives are included, with monthly snapshots available in the Enterprise plan." },
    ],
  },
  {
    slug: "cpa-access",
    icon: "📞",
    title: "Priority CPA Access",
    headline: "Direct CPA Access for Saskatchewan Business Owners",
    metaDesc: "Get dedicated priority access to a Chartered Professional Accountant at Go-Get Inc. — always available for your Saskatchewan business questions.",
    keywords: ["CPA consultation Saskatchewan", "accountant access Regina", "monthly CPA meeting Saskatoon", "chartered accountant advice Canada"],
    hero: "Tax questions don't wait for tax season. With dedicated CPA access, you get real answers from a licensed professional — exactly when you need them.",
    whatIs: "Priority CPA access means a dedicated one-hour monthly session with a licensed Chartered Professional Accountant — plus priority response for urgent questions between sessions. No waiting rooms, no hourly billing surprises.",
    whyMatters: "Many business decisions have tax implications that most owners don't realize until it's too late — hiring, purchasing equipment, expanding, paying dividends. A monthly CPA touchpoint catches these before they cost you.",
    included: ["Dedicated CPA sessions — your schedule", "Priority email & phone response", "Tax planning advice", "Business structure guidance", "Pre-decision tax impact analysis", "Year-end planning session"],
    whoFor: "Business owners who want a trusted CPA advisor on call — not just at tax time, but throughout the year as decisions arise.",
    faq: [
      { q: "Can I roll over unused CPA time?", a: "Up to 1 unused hour can be carried forward to the following month." },
      { q: "What can I use the CPA time for?", a: "Anything business or tax related — structure advice, CRA questions, investment decisions, succession planning." },
      { q: "Is the CPA time in addition to regular service?", a: "Yes — your bookkeeping, filings, and payroll are handled separately. This is dedicated strategic advisory time." },
    ],
  },
  {
    slug: "cra-audit-representation",
    icon: "🛡️",
    title: "CRA Audit Representation",
    headline: "CRA Audit Representation & Support — Saskatchewan",
    metaDesc: "Facing a CRA audit? Go-Get Inc. provides full audit representation for Saskatchewan businesses — included in your plan at no extra charge.",
    keywords: ["CRA audit representation Saskatchewan", "CRA audit help Regina", "tax audit accountant Saskatoon", "CRA dispute Canada"],
    hero: "A CRA audit letter doesn't have to be terrifying. With Go-Get's audit representation included in your plan, you have a licensed CPA in your corner — at no extra cost.",
    whatIs: "CRA audit representation means a licensed CPA communicates directly with CRA on your behalf during an audit, review, or inquiry. We gather documentation, respond to requests, and negotiate outcomes — you stay focused on your business.",
    whyMatters: "Without professional representation, business owners often inadvertently say or provide things that expand a routine review into a full audit. A CPA knows what to share, what to say, and how to protect your interests.",
    included: ["Full CRA correspondence handling", "Audit response strategy", "Document compilation & submission", "CRA meeting attendance", "Notice of Assessment review", "Objection filing if required"],
    whoFor: "Any Go-Get Enterprise client who receives a CRA audit letter, review notice, or inquiry — representation is included at no extra charge.",
    faq: [
      { q: "Is audit representation really included?", a: "Yes — for Enterprise plan clients. This alone is worth thousands in professional fees if you ever need it." },
      { q: "What triggers a CRA audit?", a: "Large deductions, inconsistent reporting, cash businesses, or random selection. Good records are your best defense." },
      { q: "What if I disagree with CRA's findings?", a: "We file a formal Notice of Objection and represent you through the appeals process." },
    ],
  },
  {
    slug: "cra-mailbox-monitoring",
    icon: "✅",
    title: "CRA Mailbox Monitoring",
    headline: "CRA My Business Account Monitoring — Saskatchewan",
    metaDesc: "Go-Get Inc. monitors your CRA My Business Account regularly — so no deadline, notice, or correspondence ever slips through the cracks.",
    keywords: ["CRA mailbox monitoring Saskatchewan", "CRA My Business Account management", "CRA notice response Regina", "tax deadline monitoring Canada"],
    hero: "CRA sends important notices, refund confirmations, and audit letters to your My Business Account. Most business owners rarely check it. We monitor it continuously — so nothing slips through.",
    whatIs: "CRA My Business Account is the online portal where CRA sends all official correspondence — assessments, refunds, audit notices, balance owing reminders, and program updates. Bi-weekly monitoring means nothing is missed.",
    whyMatters: "CRA deadlines don't care if you forgot to check your account. A missed notice can escalate a small issue into collections, garnishments, or penalties. Regular monitoring is the simplest way to stay ahead.",
    included: ["Regular CRA mailbox review", "Immediate notification of any correspondence", "Deadline tracking & reminders", "Balance owing monitoring", "Refund confirmation tracking", "Annual filing status verification"],
    whoFor: "All Go-Get Pro and Enterprise clients — included automatically as part of your ongoing service.",
    faq: [
      { q: "Do you need access to my CRA account?", a: "Yes — we set up authorized representative access so we can monitor on your behalf." },
      { q: "What if CRA sends something urgent?", a: "We contact you same day for any time-sensitive correspondence." },
      { q: "Can you set up CRA My Business Account for me?", a: "Yes — we handle the registration and representative authorization setup." },
    ],
  },
];

const NAV_COLOR = "#0d2137";
const GOLD = "#F5C842";
const BLUE = "#1a73b5";

function ServiceDetail({ service, onBack }) {
  React.useEffect(() => {
    document.title = "Bookkeeping, Payroll & Tax Services | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Explore our full suite of bookkeeping, payroll management, GST filing, and corporate tax prep services for your Saskatchewan business. One team, every service.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Bookkeeping, Payroll & Tax Services | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Explore our full suite of bookkeeping, payroll management, GST filing, and corporate tax prep services for your Saskatchewan business. One team, every service.";
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "#222" }}>
      {/* $149 Promo Banner */}
      
      <div>
      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg, ${NAV_COLOR}, #1a3a5c)`, padding: "60px 24px 50px", textAlign: "center" }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", padding: "8px 18px", borderRadius: "50px", cursor: "pointer", fontSize: "13px", marginBottom: "24px" }}>← All Services</button>
        <div style={{ fontSize: "56px", marginBottom: "16px" }}>{service.icon}</div>
        <h1 style={{ fontSize: "clamp(22px, 4vw, 40px)", fontWeight: 900, color: "#fff", maxWidth: "760px", margin: "0 auto 16px", lineHeight: 1.2 }}>{service.headline}</h1>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "17px", maxWidth: "640px", margin: "0 auto 28px", lineHeight: 1.6 }}>{service.hero}</p>
        <a href="/book" style={{ display: "inline-block", background: GOLD, color: NAV_COLOR, fontWeight: 900, padding: "14px 32px", borderRadius: "50px", textDecoration: "none", fontSize: "15px" }}>Get a Free Consultation →</a>
      </div>

      {/* Keywords badge row */}
      <div style={{ background: "#F9FAFB", padding: "18px 24px", borderBottom: "1px solid #e0eaf5" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
          {service.keywords.map(k => (
            <span key={k} style={{ background: "#E5E7EB", color: BLUE, padding: "4px 14px", borderRadius: "50px", fontSize: "12px", fontWeight: 600 }}>{k}</span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 24px" }}>
        {/* What is / Why it matters */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "48px" }}>
          <div style={{ background: "#F9FAFB", borderRadius: "16px", padding: "28px", border: "2px solid #E5E7EB" }}>
            <div style={{ fontSize: "28px", marginBottom: "10px" }}>🔍</div>
            <h2 style={{ fontSize: "18px", fontWeight: 800, color: NAV_COLOR, marginBottom: "10px" }}>What Is {service.title.split("(")[0].trim()}?</h2>
            <p style={{ color: "#6B7280", lineHeight: 1.7, fontSize: "14px" }}>{service.whatIs}</p>
          </div>
          <div style={{ background: "#fff8e6", borderRadius: "16px", padding: "28px", border: "2px solid #ffe88a" }}>
            <div style={{ fontSize: "28px", marginBottom: "10px" }}>⚡</div>
            <h2 style={{ fontSize: "18px", fontWeight: 800, color: NAV_COLOR, marginBottom: "10px" }}>Why It Matters</h2>
            <p style={{ color: "#6B7280", lineHeight: 1.7, fontSize: "14px" }}>{service.whyMatters}</p>
          </div>
        </div>

        {/* What's included */}
        <div style={{ background: `linear-gradient(135deg, ${NAV_COLOR}, #1a3a5c)`, borderRadius: "20px", padding: "36px", marginBottom: "48px" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#fff", marginBottom: "24px", textAlign: "center" }}>✅ What's Included</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
            {service.included.map(item => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: "10px", background: "rgba(255,255,255,0.08)", borderRadius: "10px", padding: "12px 16px" }}>
                <span style={{ color: GOLD, fontSize: "16px", flexShrink: 0 }}>✓</span>
                <span style={{ color: "#fff", fontSize: "13px", fontWeight: 600 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Who it's for */}
        <div style={{ background: "#f0fff4", borderRadius: "16px", padding: "28px", border: "2px solid #b2f5c8", marginBottom: "48px" }}>
          <div style={{ fontSize: "28px", marginBottom: "10px" }}>🎯</div>
          <h2 style={{ fontSize: "18px", fontWeight: 800, color: NAV_COLOR, marginBottom: "8px" }}>Who Is This For?</h2>
          <p style={{ color: "#1F2937", lineHeight: 1.7, fontSize: "15px" }}>{service.whoFor}</p>
        </div>

        {/* FAQ */}
        <div style={{ marginBottom: "48px" }}>
          <h2 style={{ fontSize: "22px", fontWeight: 900, color: NAV_COLOR, marginBottom: "24px", textAlign: "center" }}>Frequently Asked Questions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {service.faq.map((item, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "14px", padding: "22px 24px", border: "2px solid #E5E7EB", boxShadow: "0 2px 12px rgba(26,115,181,0.06)" }}>
                <div style={{ fontWeight: 800, color: NAV_COLOR, fontSize: "15px", marginBottom: "8px" }}>Q: {item.q}</div>
                <div style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7 }}>A: {item.a}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ background: `linear-gradient(135deg, ${BLUE}, #0d4f8a)`, borderRadius: "20px", padding: "40px 32px", textAlign: "center" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 900, color: "#fff", marginBottom: "12px" }}>Ready to Get Started?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "15px", marginBottom: "24px" }}>Book a free consultation with a Go-Get CPA today. Serving Regina, Saskatoon, and all of Saskatchewan.</p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/book" style={{ background: GOLD, color: NAV_COLOR, fontWeight: 900, padding: "14px 28px", borderRadius: "50px", textDecoration: "none", fontSize: "15px" }}>Book Free Consultation →</a>
            <a href="tel:+13069558755" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", fontWeight: 700, padding: "14px 28px", borderRadius: "50px", textDecoration: "none", fontSize: "15px", border: "2px solid rgba(255,255,255,0.3)" }}>📞 Call Now</a>
          </div>
              <div style={{ marginTop: "8px" }}>
                <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                  <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
                </a>
              </div>
        </div>
      </div>
      </div>
    </div>
  );
}

export default function Services() {
  // SEO meta
  React.useEffect(() => {
    document.title = "Bookkeeping, Payroll & Tax Services | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Explore our bookkeeping, payroll management, GST filing, and corporate tax prep services for your business.";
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
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${NAV_COLOR}, #1a3a5c)`, padding: "60px 24px 50px", textAlign: "center" }}>
        <span style={{ background: "rgba(245,200,66,0.15)", color: GOLD, padding: "6px 18px", borderRadius: "50px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px" }}>SERVICES</span>
        <h1 style={{ fontSize: "clamp(26px, 4vw, 48px)", fontWeight: 900, color: "#fff", margin: "16px 0 12px", lineHeight: 1.2 }}>Professional Accounting Services<br />in Saskatchewan</h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "17px", maxWidth: "580px", margin: "0 auto" }}>From weekly bookkeeping to CRA audit representation — everything your business needs, under one roof.</p>
      </div>

      {/* Services Grid */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {SERVICES.map(s => (
            <div key={s.slug}
              onClick={() => setSelected(s)}
              style={{ background: "#fff", borderRadius: "18px", padding: "28px 24px", border: "2px solid #E5E7EB", cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s", boxShadow: "0 2px 12px rgba(26,115,181,0.06)" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(26,115,181,0.15)"; e.currentTarget.style.borderColor = BLUE; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(26,115,181,0.06)"; e.currentTarget.style.borderColor = "#E5E7EB"; }}>
              <div style={{ fontSize: "40px", marginBottom: "14px" }}>{s.icon}</div>
              <h2 style={{ fontSize: "17px", fontWeight: 800, color: NAV_COLOR, marginBottom: "8px", lineHeight: 1.3 }}>{s.title}</h2>
              <p style={{ color: "#666", fontSize: "13px", lineHeight: 1.6, marginBottom: "16px" }}>{s.hero.substring(0, 100)}...</p>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" }}>
                {s.keywords.slice(0, 2).map(k => (
                  <span key={k} style={{ background: "#E5E7EB", color: BLUE, padding: "3px 10px", borderRadius: "50px", fontSize: "11px", fontWeight: 600 }}>{k}</span>
                ))}
              </div>
              <div style={{ color: BLUE, fontWeight: 700, fontSize: "13px" }}>Learn more →</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{ background: `linear-gradient(135deg, ${NAV_COLOR}, #1a3a5c)`, padding: "60px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#fff", marginBottom: "12px" }}>Not sure which services you need?</h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "16px", marginBottom: "28px" }}>Book a free 30-minute consultation. Our CPAs will assess your situation and recommend the right plan.</p>
        <a href="/book" style={{ display: "inline-block", background: GOLD, color: NAV_COLOR, fontWeight: 900, padding: "15px 36px", borderRadius: "50px", textDecoration: "none", fontSize: "16px" }}>Book Free Consultation →</a>
      </div>

      {/* ── LEAD CAPTURE ── */}
      <section style={{ padding: "56px 24px", background: "url(https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1400&q=80&fit=crop) center/cover no-repeat" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 38, 0.72)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "36px", marginBottom: "10px" }}>📥</div>
          <h2 style={{ fontSize: "21px", fontWeight: 900, color: "#0d2137", marginBottom: "8px" }}>Free Saskatchewan Business Tax Checklist</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px", lineHeight: 1.6 }}>The top 12 deductions SK business owners miss every year — plus a monthly bookkeeping checklist.</p>
          {!lcDone ? (
            <form onSubmit={e => { e.preventDefault(); setLcDone(true); }} style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
              <input type="text" placeholder="First name" value={lcName} onChange={e => setLcName(e.target.value)} required
                style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", minWidth: "140px", flex: 1 }} />
              <input type="email" placeholder="Email address" value={lcEmail} onChange={e => setLcEmail(e.target.value)} required
                style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", minWidth: "220px", flex: 2 }} />
              <button type="submit" style={{ background: "#0d2137", color: "#f5c842", padding: "13px 22px", borderRadius: "8px", fontWeight: 900, fontSize: "13px", border: "none", cursor: "pointer" }}>Get My Free Checklist →</button>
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
            
            <a href="/pricing" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💰</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing & Plans</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Essential · Pro · Enterprise</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/onetimeservices" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🔧</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>One-Time Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Catch-up, QBO setup, audits</div></div>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Register your SK business</div></div>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Client Reviews</div><div style={{ color: "#6B7280", fontSize: "11px" }}>500+ SK clients</div></div>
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
              <div style={{ fontSize: "48px", marginBottom: "10px" }}>🎉</div>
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