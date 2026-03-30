import React, { useEffect } from 'react';
import { useState } from "react";

const NAV = "#0d2137";
const GOLD = "#F5C842";
const BLUE = "#1a73b5";

const SERVICES = [
  {
    slug: "catchup-bookkeeping",
    icon: "📚",
    price: "From $499",
    title: "Catch-Up & Backlog Bookkeeping",
    headline: "Catch-Up Bookkeeping Services — Saskatchewan",
    metaDesc: "Behind on your books? Go-Get Inc. provides catch-up and backlog bookkeeping in Saskatchewan. Get CRA-ready fast. Regina & Saskatoon CPAs.",
    keywords: ["catch-up bookkeeping Saskatchewan", "backlog bookkeeping Regina", "behind on books accountant Canada", "bookkeeping cleanup service Saskatoon", "overdue bookkeeping CRA Saskatchewan", "small business books catch up Canada"],
    hero: "Months (or years) behind on your books? You're not alone — and it's fixable. We'll clean up your backlog fast, get you CRA-compliant, and set you up for stress-free bookkeeping going forward.",
    whatIs: "Catch-up bookkeeping means bringing your financial records up to date from whenever they were last maintained — whether that's 3 months or 3 years ago. It involves reconstructing transactions, reconciling accounts, and organizing everything into a clean, accurate set of books.",
    whyMatters: "CRA can request records going back 6 years. If you're behind, you risk penalties on unfiled GST returns, missed payroll remittances, and late T2 filings. More practically — you can't make smart business decisions without knowing where your money actually went.",
    included: [
      "Full transaction categorization",
      "Bank & credit card reconciliation",
      "Missing receipt identification",
      "GST/PST filing reconstruction",
      "Year-end financial summaries",
      "QuickBooks Online cleanup",
      "CRA-ready records delivery",
      "Handoff to monthly bookkeeping",
    ],
    process: [
      { step: "1", title: "Free Assessment", desc: "We review the state of your books, identify the backlog period, and provide a fixed-price quote." },
      { step: "2", title: "Document Collection", desc: "We give you a simple checklist of what we need — bank statements, receipts, invoices, payroll records." },
      { step: "3", title: "Reconstruction", desc: "Our team enters and categorizes every transaction, reconciles accounts, and rebuilds your financial records month by month." },
      { step: "4", title: "Review & Handoff", desc: "We walk you through the cleaned-up books, flag any CRA obligations, and transition you to ongoing monthly bookkeeping." },
    ],
    faq: [
      { q: "How far back can you go?", a: "We regularly handle backlogs of 1–3 years. For older records, we assess feasibility during the free consultation." },
      { q: "What if I've lost receipts?", a: "We work with what you have — bank statements, credit card records, and email receipts often cover most gaps." },
      { q: "How long does catch-up take?", a: "Typically 1–3 weeks depending on the backlog length and completeness of your records." },
      { q: "Will CRA penalize me for being late?", a: "Possibly for unfiled returns — we'll identify what's outstanding and minimize penalties through voluntary disclosure where appropriate." },
    ],
    whoFor: "Business owners who've let their books slide, recently took over an existing business with messy records, or are preparing for a CRA audit or business sale.",
  },
  {
    slug: "qbo-xero-setup",
    icon: "💻",
    price: "$550",
    title: "QuickBooks Online / Xero Software Setup",
    headline: "QuickBooks Online & Xero Setup — Saskatchewan",
    metaDesc: "Professional QBO and Xero setup for Saskatchewan businesses. Go-Get Inc. configures your accounting software correctly from day one. Regina & Saskatoon.",
    keywords: ["QuickBooks Online setup Saskatchewan", "QBO setup Regina", "Xero accounting setup Saskatoon", "QuickBooks small business setup Canada", "accounting software setup Saskatchewan", "QBO chart of accounts setup"],
    hero: "Accounting software set up wrong creates more problems than it solves. Our CPAs configure QBO or Xero correctly from day one — so your numbers are right and your CRA filings are clean.",
    whatIs: "QuickBooks Online (QBO) and Xero are cloud-based accounting platforms used by hundreds of thousands of Canadian small businesses. Setting them up correctly involves configuring your chart of accounts, bank feeds, GST/PST tax codes, invoice templates, and payroll settings specific to your business type.",
    whyMatters: "A poorly configured QBO file produces wrong financial reports, incorrect GST calculations, and errors on your T2. Many businesses have years of bad data because nobody set up their software properly at the start. We fix that.",
    included: [
      "Company setup & configuration",
      "Industry-specific chart of accounts",
      "Bank feed connections",
      "GST/PST tax code configuration",
      "Invoice & expense templates",
      "Opening balances entry",
      "Payroll module setup (if applicable)",
      "1-hour training session",
    ],
    process: [
      { step: "1", title: "Discovery Call", desc: "We learn about your business type, industry, number of accounts, and reporting needs." },
      { step: "2", title: "Configuration", desc: "We build your QBO or Xero file with the right chart of accounts, tax codes, and integrations for your specific business." },
      { step: "3", title: "Bank Connections", desc: "We connect your bank accounts and credit cards for automatic transaction imports." },
      { step: "4", title: "Training", desc: "A 1-hour training session ensures you (or your staff) can use the software confidently from day one." },
    ],
    faq: [
      { q: "QBO or Xero — which is better?", a: "QBO is generally better for most Canadian small businesses due to CRA integration and local support. Xero is excellent for businesses with complex inventory or multi-currency needs. We'll recommend the right one for you." },
      { q: "Can you migrate from spreadsheets or another software?", a: "Yes — we handle data migration from Excel, Wave, Sage, Simply Accounting, and other platforms." },
      { q: "What if I already have QBO but it's a mess?", a: "We offer a QBO cleanup service as part of our catch-up bookkeeping — or as a standalone cleanup engagement." },
      { q: "Is the QBO subscription included?", a: "The $550 is for setup and configuration. QBO subscriptions start at ~$35/month from Intuit — or are included in our Pro/Enterprise monthly plans." },
    ],
    whoFor: "New businesses setting up accounting for the first time, businesses switching from spreadsheets or another platform, or existing businesses whose QBO setup is incorrect.",
  },
  {
    slug: "startup-bookkeeping-training",
    icon: "🎓",
    price: "$150",
    title: "Startup Bookkeeping Training",
    headline: "Bookkeeping Training for New Business Owners — Saskatchewan",
    metaDesc: "Learn the basics of bookkeeping from a CPA. Go-Get Inc. offers 1-on-1 bookkeeping training for Saskatchewan new business owners. Regina & Saskatoon.",
    keywords: ["bookkeeping training Saskatchewan", "learn bookkeeping Regina", "small business bookkeeping course Canada", "accounting basics for entrepreneurs Saskatoon", "bookkeeping for new business owners", "how to do bookkeeping Canada"],
    hero: "You don't need a degree to understand your own numbers. Our 1-on-1 training session gives new business owners the fundamentals they need to stay on top of their books — and know when to call us.",
    whatIs: "Startup bookkeeping training is a focused 1-on-1 session with a Go-Get CPA covering the fundamentals every new Saskatchewan business owner needs: income vs. expenses, HST/GST basics, what records to keep, how to use QBO, and when to call your accountant.",
    whyMatters: "Most new business owners make the same costly mistakes — mixing personal and business finances, missing tax deadlines, not keeping receipts. One training session prevents years of headaches and potentially thousands in penalties.",
    included: [
      "1.5-hour 1-on-1 training session",
      "Income & expense fundamentals",
      "GST/PST basics for your business type",
      "Record-keeping best practices",
      "QBO walkthrough (if applicable)",
      "CRA deadline calendar",
      "List of deductible expenses for your industry",
      "Follow-up Q&A by email (30 days)",
    ],
    process: [
      { step: "1", title: "Book Your Session", desc: "Schedule a 1.5-hour session with one of our CPAs — in person (Regina or Saskatoon) or via video call." },
      { step: "2", title: "Tailored Curriculum", desc: "We customize the session to your industry, business structure, and specific questions." },
      { step: "3", title: "Hands-On Training", desc: "We walk through your actual numbers — not hypotheticals — so everything is immediately applicable." },
      { step: "4", title: "Resources & Follow-Up", desc: "You leave with a deadline calendar, expense checklist, and 30 days of follow-up email support." },
    ],
    faq: [
      { q: "Do I need any accounting knowledge beforehand?", a: "None at all — this session is designed specifically for people who are new to business finances." },
      { q: "Can I bring my business partner or spouse?", a: "Absolutely — the session fee covers your household or business partnership." },
      { q: "Is this available online?", a: "Yes — we offer sessions via Zoom or Google Meet for clients across Saskatchewan." },
      { q: "What if I want more sessions?", a: "Additional sessions are billed at our standard hourly CPA rate. Most clients only need one session to get started." },
    ],
    whoFor: "New business owners, entrepreneurs just getting started, or anyone who wants to understand their own finances before handing everything to an accountant.",
  },
  {
    slug: "annual-return-filing",
    icon: "📅",
    price: "$100 + govt fees",
    title: "Annual Return Filing",
    headline: "Annual Corporate Return Filing — Saskatchewan",
    metaDesc: "Keep your Saskatchewan corporation in good standing with annual return filing. Go-Get Inc. handles ISC and Corporations Canada annual returns. Regina & Saskatoon.",
    keywords: ["annual return filing Saskatchewan", "corporate annual return Canada", "ISC annual return Saskatchewan", "keep corporation active Saskatchewan", "annual corporate filing Regina", "Corporations Canada annual return"],
    hero: "Forget to file your annual return and your corporation could be struck off the registry. We make sure it never happens — on time, every year.",
    whatIs: "An annual return is a mandatory filing that keeps your Saskatchewan corporation in good standing with the corporate registry (ISC for provincial corporations, Corporations Canada for federal). It confirms your corporation is still active and updates any changes in directors or addresses.",
    whyMatters: "Failing to file annual returns for 2+ years results in your corporation being dissolved. Reinstating a dissolved corporation is expensive and complicated. A $100 annual filing is the simplest insurance against losing your corporate status.",
    included: [
      "Annual return preparation & filing",
      "ISC or Corporations Canada submission",
      "Director & address confirmation",
      "Government fee payment coordination",
      "Filing confirmation documentation",
      "Next year's deadline reminder",
    ],
    process: [
      { step: "1", title: "Annual Reminder", desc: "We proactively remind you when your annual return is due — you don't need to track it." },
      { step: "2", title: "Confirmation", desc: "We confirm your director information and registered address are current." },
      { step: "3", title: "Filing", desc: "We prepare and submit your annual return to the appropriate registry." },
      { step: "4", title: "Confirmation", desc: "You receive the filing confirmation and we set a reminder for next year." },
    ],
    faq: [
      { q: "When is the annual return due?", a: "For Saskatchewan provincial corporations, it's due on the anniversary of your incorporation date. Federal corporations have a specific anniversary month." },
      { q: "What are the government fees?", a: "ISC charges approximately $75 for Saskatchewan corporations. Corporations Canada charges ~$20 online. These are in addition to our $100 service fee." },
      { q: "What if I'm behind on annual returns?", a: "We can file overdue annual returns and reinstatement applications if your corporation has been dissolved." },
      { q: "Is this the same as my T2 tax return?", a: "No — they're completely separate. The annual return goes to the corporate registry (ISC); the T2 goes to CRA. Both are required." },
    ],
    whoFor: "All incorporated Saskatchewan and federal corporations — this is a mandatory annual obligation for every corporation.",
  },
  {
    slug: "cra-audit-support",
    icon: "🛡️",
    price: "Custom Quote",
    title: "CRA Audit Support",
    headline: "CRA Audit Support & Representation — Saskatchewan",
    metaDesc: "Facing a CRA audit in Saskatchewan? Go-Get Inc. provides professional audit support and CRA representation. Protect your business — Regina & Saskatoon CPAs.",
    keywords: ["CRA audit support Saskatchewan", "CRA audit representation Regina", "tax audit accountant Saskatoon", "CRA review response Canada", "CRA audit help small business", "respond to CRA audit letter Saskatchewan"],
    hero: "A CRA audit letter is stressful — but with the right representation, most audits are resolved without significant issues. Our CPAs take the CRA off your plate entirely.",
    whatIs: "CRA audit support means a licensed CPA manages your entire interaction with CRA during a business audit, review, or inquiry. We gather documentation, draft responses, attend meetings, and negotiate on your behalf — protecting your interests throughout.",
    whyMatters: "CRA auditors are trained professionals. Responding to an audit without professional help is like going to court without a lawyer — you may inadvertently expand the scope of the audit, miss important defenses, or provide information that hurts your case.",
    included: [
      "Initial audit letter review & strategy",
      "CRA correspondence management",
      "Document compilation & organization",
      "Written response preparation",
      "CRA meeting representation",
      "Notice of Assessment review",
      "Objection filing (if required)",
      "Appeals process support",
    ],
    process: [
      { step: "1", title: "Free Audit Review", desc: "We review your CRA letter, assess the scope of the audit, and give you an honest assessment of your situation." },
      { step: "2", title: "Strategy Session", desc: "We develop a response strategy — what to provide, what to say, and how to minimize risk." },
      { step: "3", title: "CRA Liaison", desc: "We handle all communication with CRA directly — no more stressful phone calls or confusing letters." },
      { step: "4", title: "Resolution", desc: "We work toward the best possible outcome — whether that's full acceptance, a negotiated settlement, or a formal objection." },
    ],
    faq: [
      { q: "What types of CRA audits do you handle?", a: "All types — T2 corporate audits, GST/HST audits, payroll audits, T1 personal reviews, and net worth audits." },
      { q: "How much does audit support cost?", a: "It depends on the scope and complexity. We provide a transparent quote after reviewing your CRA letter — no surprise billing." },
      { q: "What if I disagree with CRA's findings?", a: "We file a Notice of Objection and represent you through the full appeals process, including Tax Court if necessary." },
      { q: "Is CRA audit representation included in my monthly plan?", a: "Yes — Enterprise plan clients receive CRA audit representation at no extra charge. Essential and Pro clients receive discounted rates." },
    ],
    whoFor: "Any Saskatchewan business or individual who has received a CRA audit letter, review notice, arbitrary assessment, or collections contact.",
  },
  {
    slug: "cpa-tax-consultation",
    icon: "📞",
    price: "$350/hr",
    title: "CPA Tax Consultation",
    headline: "CPA Tax Consultation — Saskatchewan Business Owners",
    metaDesc: "Book a 1-on-1 CPA tax consultation with Go-Get Inc. Get expert tax advice for your Saskatchewan business. Regina & Saskatoon. $350/hr.",
    keywords: ["CPA consultation Saskatchewan", "tax advice Regina", "accountant consultation Saskatoon", "small business tax advice Canada", "one-time CPA meeting Saskatchewan", "tax planning consultation"],
    hero: "Sometimes you just need an expert answer to a specific tax question. Our one-time CPA consultation gives you direct access to a licensed CPA — no fluff, no upsell, just answers.",
    whatIs: "A CPA tax consultation is a focused, one-on-one session with a licensed Chartered Professional Accountant to address specific tax questions, planning opportunities, or financial decisions. You bring the question — we bring the expertise.",
    whyMatters: "The right tax advice at the right time is worth far more than the hourly rate. Whether you're considering a major purchase, restructuring your business, or facing a CRA issue, a 1-hour CPA session can save you thousands — or prevent a costly mistake.",
    included: [
      "1-hour 1-on-1 CPA session",
      "Pre-session question review",
      "Written summary of advice provided",
      "Specific tax strategy recommendations",
      "CRA compliance guidance",
      "Referral to specialist if needed",
    ],
    process: [
      { step: "1", title: "Book & Prep", desc: "Book your session and send us your questions in advance so we arrive prepared with researched answers." },
      { step: "2", title: "Consultation", desc: "A 1-hour deep-dive with your dedicated CPA — in person, by phone, or video call." },
      { step: "3", title: "Written Summary", desc: "We send a written summary of the key advice and any action items within 24 hours." },
    ],
    faq: [
      { q: "What can I ask about?", a: "Anything tax or business finance related — incorporation timing, salary vs. dividends, home office deductions, vehicle expenses, investment structures, estate planning, and more." },
      { q: "Is there a minimum session length?", a: "Consultations are billed in 1-hour increments at $350/hr. Most questions are resolved in one session." },
      { q: "Can I do this over the phone?", a: "Yes — phone, video call, or in person at our Regina or Saskatoon offices." },
      { q: "What if I need ongoing advice?", a: "Monthly CPA access (1 hr/month) is included in our Pro and Enterprise plans — a better value if you need regular guidance." },
    ],
    whoFor: "Business owners facing a specific tax decision, entrepreneurs considering incorporation, individuals with complex personal tax situations, or anyone wanting a second opinion on their current accountant's advice.",
  },
];

function ServiceDetail({ service, onBack }) {
  React.useEffect(() => {
    document.title = "Catch-Up Bookkeeping & One-Time Accounting Services | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Behind on your books? Go-Get offers catch-up bookkeeping, QBO setup, bookkeeping training, and CRA audit support for Saskatchewan businesses.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Catch-Up Bookkeeping & One-Time Accounting Services | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Behind on your books? Go-Get offers catch-up bookkeeping, QBO setup, bookkeeping training, and CRA audit support for Saskatchewan businesses.";
  }, []);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "#222" }}>
      <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "60px 24px 50px", textAlign: "center" }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.3)", color: "#fff", padding: "8px 18px", borderRadius: "50px", cursor: "pointer", fontSize: "13px", marginBottom: "24px" }}>← One-Time Services</button>
        <div style={{ fontSize: "52px", marginBottom: "12px" }}>{service.icon}</div>
        <h1 style={{ fontSize: "clamp(22px, 4vw, 38px)", fontWeight: 900, color: "#fff", maxWidth: "740px", margin: "0 auto 12px", lineHeight: 1.2 }}>{service.headline}</h1>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "16px", maxWidth: "600px", margin: "0 auto 16px", lineHeight: 1.6 }}>{service.hero}</p>
        <div style={{ background: "rgba(245,200,66,0.15)", border: "2px solid rgba(245,200,66,0.4)", borderRadius: "14px", display: "inline-block", padding: "10px 28px", marginBottom: "24px" }}>
          <span style={{ color: GOLD, fontWeight: 900, fontSize: "22px" }}>{service.price}</span>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "12px", marginLeft: "8px" }}>one-time</span>
        </div>
        <br />
        <a href="/book" style={{ display: "inline-block", background: GOLD, color: NAV, fontWeight: 900, padding: "14px 32px", borderRadius: "50px", textDecoration: "none", fontSize: "15px" }}>Get a Free Quote →</a>
      </div>

      <div style={{ background: "#F9FAFB", padding: "12px 24px", borderBottom: "1px solid #e0eaf5" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
          {service.keywords.map(k => <span key={k} style={{ background: "#E5E7EB", color: BLUE, padding: "3px 12px", borderRadius: "50px", fontSize: "11px", fontWeight: 600 }}>{k}</span>)}
        </div>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "40px" }}>
          <div style={{ background: "#F9FAFB", borderRadius: "16px", padding: "28px", border: "2px solid #E5E7EB" }}>
            <div style={{ fontSize: "26px", marginBottom: "8px" }}>🔍</div>
            <h2 style={{ fontSize: "16px", fontWeight: 800, color: NAV, marginBottom: "8px" }}>What Is It?</h2>
            <p style={{ color: "#6B7280", fontSize: "13px", lineHeight: 1.7 }}>{service.whatIs}</p>
          </div>
          <div style={{ background: "#fff8e6", borderRadius: "16px", padding: "28px", border: "2px solid #ffe88a" }}>
            <div style={{ fontSize: "26px", marginBottom: "8px" }}>⚡</div>
            <h2 style={{ fontSize: "16px", fontWeight: 800, color: NAV, marginBottom: "8px" }}>Why It Matters</h2>
            <p style={{ color: "#6B7280", fontSize: "13px", lineHeight: 1.7 }}>{service.whyMatters}</p>
          </div>
        </div>

        {/* Process */}
        <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, borderRadius: "20px", padding: "32px", marginBottom: "40px" }}>
          <h2 style={{ fontSize: "19px", fontWeight: 900, color: "#fff", marginBottom: "20px", textAlign: "center" }}>How It Works</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {service.process.map(p => (
              <div key={p.step} style={{ display: "flex", gap: "14px", alignItems: "flex-start", background: "rgba(255,255,255,0.07)", borderRadius: "12px", padding: "14px 18px" }}>
                <div style={{ background: GOLD, color: NAV, fontWeight: 900, fontSize: "13px", width: "28px", height: "28px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{p.step}</div>
                <div>
                  <div style={{ color: "#fff", fontWeight: 800, fontSize: "13px", marginBottom: "3px" }}>{p.title}</div>
                  <div style={{ color: "rgba(255,255,255,0.75)", fontSize: "12px", lineHeight: 1.6 }}>{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Included */}
        <h2 style={{ fontSize: "19px", fontWeight: 900, color: NAV, marginBottom: "14px", textAlign: "center" }}>✅ What's Included</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: "10px", marginBottom: "40px" }}>
          {service.included.map(item => (
            <div key={item} style={{ display: "flex", gap: "8px", alignItems: "center", background: "#EFF6FF", borderRadius: "10px", padding: "11px 14px", border: "1px solid #d0e8fa" }}>
              <span style={{ color: BLUE, fontWeight: 900 }}>✓</span>
              <span style={{ color: "#1F2937", fontSize: "12px", fontWeight: 600 }}>{item}</span>
            </div>
          ))}
        </div>

        {/* Who it's for */}
        <div style={{ background: "#f0fff4", borderRadius: "14px", padding: "22px", border: "2px solid #b2f5c8", marginBottom: "40px" }}>
          <div style={{ fontSize: "24px", marginBottom: "8px" }}>🎯</div>
          <h2 style={{ fontSize: "16px", fontWeight: 800, color: NAV, marginBottom: "6px" }}>Who Is This For?</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", lineHeight: 1.7 }}>{service.whoFor}</p>
        </div>

        {/* FAQ */}
        <h2 style={{ fontSize: "19px", fontWeight: 900, color: NAV, marginBottom: "16px", textAlign: "center" }}>Frequently Asked Questions</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
          {service.faq.map((f, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: "12px", padding: "18px 22px", border: "2px solid #E5E7EB" }}>
              <div style={{ fontWeight: 800, color: NAV, fontSize: "14px", marginBottom: "6px" }}>Q: {f.q}</div>
              <div style={{ color: "#6B7280", fontSize: "13px", lineHeight: 1.7 }}>A: {f.a}</div>
            </div>
          ))}
        </div>

        <div style={{ background: `linear-gradient(135deg, ${BLUE}, #0d4f8a)`, borderRadius: "20px", padding: "36px", textAlign: "center" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 900, color: "#fff", marginBottom: "10px" }}>Ready to Get Started?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px", marginBottom: "20px" }}>No commitment — book a free 15-minute call and we'll scope out exactly what you need. Serving Regina, Saskatoon, and all of Saskatchewan.</p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/book" style={{ background: GOLD, color: NAV, fontWeight: 900, padding: "13px 26px", borderRadius: "50px", textDecoration: "none", fontSize: "14px" }}>Get a Free Quote →</a>
            <a href="tel:+13062275905" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", fontWeight: 700, padding: "13px 26px", borderRadius: "50px", textDecoration: "none", fontSize: "14px", border: "2px solid rgba(255,255,255,0.3)" }}>📞 (306) 227-5905</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OneTimeServices() {
  // SEO meta
  React.useEffect(() => {
    document.title = "Catch-Up Bookkeeping & Clean-Up | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Behind on books? Our catch-up and financial clean-up services get your accounts organized and CRA-ready.";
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
      <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "64px 24px 56px", textAlign: "center" }}>
        <span style={{ background: "rgba(245,200,66,0.15)", color: GOLD, padding: "6px 18px", borderRadius: "50px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px" }}>ONE-TIME SERVICES</span>
        <h1 style={{ fontSize: "clamp(26px, 4vw, 44px)", fontWeight: 900, color: "#fff", margin: "16px 0 12px", lineHeight: 1.2 }}>Pay Once. Problem Solved.<br />No Subscription Required.</h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "16px", maxWidth: "580px", margin: "0 auto 28px" }}>Need a one-time fix? Catch up your books, set up your software, get an expert consultation, or handle a CRA issue — we've got fixed-fee services for exactly that.</p>
        <a href="/book" style={{ display: "inline-block", background: GOLD, color: NAV, fontWeight: 900, padding: "14px 32px", borderRadius: "50px", textDecoration: "none", fontSize: "15px" }}>Book Free 15-Min Call →</a>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
          {SERVICES.map(s => (
            <div key={s.slug} onClick={() => setSelected(s)}
              style={{ background: "#fff", borderRadius: "20px", border: "2px solid #E5E7EB", cursor: "pointer", overflow: "hidden", boxShadow: "0 2px 12px rgba(26,115,181,0.06)", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 28px rgba(26,115,181,0.14)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(26,115,181,0.06)"; }}>
              <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "22px 20px", display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{ fontSize: "34px" }}>{s.icon}</div>
                <div style={{ color: "#fff", fontWeight: 900, fontSize: "14px", lineHeight: 1.3 }}>{s.title}</div>
              </div>
              <div style={{ padding: "18px 20px" }}>
                <div style={{ color: BLUE, fontWeight: 900, fontSize: "18px", marginBottom: "8px" }}>{s.price}</div>
                <p style={{ color: "#666", fontSize: "12px", lineHeight: 1.6, marginBottom: "12px" }}>{s.hero.substring(0, 100)}...</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "12px" }}>
                  {s.keywords.slice(0, 2).map(k => <span key={k} style={{ background: "#E5E7EB", color: BLUE, padding: "3px 9px", borderRadius: "50px", fontSize: "10px", fontWeight: 600 }}>{k}</span>)}
                </div>
                <div style={{ color: BLUE, fontWeight: 700, fontSize: "12px" }}>Learn more →</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: `linear-gradient(135deg, ${NAV}, #1a3a5c)`, padding: "48px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "20px", fontWeight: 900, color: "#fff", marginBottom: "10px" }}>Not sure what you need?</h2>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "14px", marginBottom: "20px" }}>Book a free 15-minute call and we'll tell you exactly what will solve your problem — and what it costs.</p>
        <a href="/book" style={{ display: "inline-block", background: GOLD, color: NAV, fontWeight: 900, padding: "13px 28px", borderRadius: "50px", textDecoration: "none", fontSize: "14px" }}>Book Free 15-Min Call →</a>
      </div>

      {/* ── LEAD CAPTURE ── */}
      <section style={{ padding: "56px 24px", background: "linear-gradient(135deg, #f5c842 0%, #f5a623 100%)" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "36px", marginBottom: "10px" }}>📥</div>
          <h2 style={{ fontSize: "21px", fontWeight: 900, color: "#0d2137", marginBottom: "8px" }}>Free: Is My Bookkeeping Behind? Self-Audit Checklist</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px", lineHeight: 1.6 }}>5 quick questions to assess if your books need a catch-up — and what it would cost. Takes 2 minutes.</p>
          {!lcDone ? (
            <form onSubmit={e => { e.preventDefault(); setLcDone(true); }} style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
              <input type="text" placeholder="First name" value={lcName} onChange={e => setLcName(e.target.value)} required
                style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", minWidth: "140px", flex: 1 }} />
              <input type="email" placeholder="Email address" value={lcEmail} onChange={e => setLcEmail(e.target.value)} required
                style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", minWidth: "220px", flex: 2 }} />
              <button type="submit" style={{ background: "#0d2137", color: "#f5c842", padding: "13px 22px", borderRadius: "8px", fontWeight: 900, fontSize: "13px", border: "none", cursor: "pointer" }}>Get My Self-Audit →</button>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Recurring Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Monthly bookkeeping & tax</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/addons" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>➕</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Add-On Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Payroll, vCFO & more</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/pricing" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💰</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing & Plans</div><div style={{ color: "#6B7280", fontSize: "11px" }}>See all monthly plans</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Start your business right</div></div>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Meet the Team</div><div style={{ color: "#6B7280", fontSize: "11px" }}>CPAs & advisors</div></div>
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
