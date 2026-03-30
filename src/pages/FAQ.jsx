import React, { useState } from "react";
import { Lead } from "@/api/entities";

const NAV = "#0d2137";
const GOLD = "#F5C842";
const BLUE = "#1a73b5";
const TEAL = "#17a2b8";

const FAQ_CATEGORIES = [
  {
    id: "getting-started",
    icon: "🚀",
    label: "Getting Started",
    faqs: [
      { q: "How do I get started with Go-Get?", a: "Book a free 15-minute consultation at go-get.ca/book. A CPA will review your situation, recommend the right plan, and walk you through next steps. There's no obligation and no pressure." },
      { q: "What information do you need from me to get started?", a: "For bookkeeping: your most recent bank statements, credit card statements, and any existing accounting records (QuickBooks file, spreadsheets, etc.). For incorporation: a list of preferred business names, shareholder names and ownership percentages, and your planned business activities. For tax returns: your previous year's Notice of Assessment, T-slips (T4, T5, T3), and any business income/expense records. Don't worry — we give you a custom checklist after your intake call." },
      { q: "What happens after I sign up?", a: "We send you a welcome email with your assigned advisor's contact info, an onboarding checklist, and access to our secure document portal. Your advisor will schedule a 30-minute kickoff call to review your books, ask any clarifying questions, and set up your QBO file if needed. Most clients are fully onboarded within 3–5 business days." },
      { q: "Do I need to come to your office?", a: "No — we work with clients across all of Saskatchewan remotely. For Saskatoon and Regina clients, in-person meetings are available but never required. We use Google Meet, email, and our secure portal for everything." },
      { q: "How long does it take to get set up?", a: "Most clients are fully onboarded in 3–5 business days. If you have a backlog of books that need catching up, that timeline depends on how far behind the records are — we'll give you a clear estimate upfront." },
    ],
  },
  {
    id: "onboarding",
    icon: "📋",
    label: "Onboarding & Documents",
    faqs: [
      { q: "What documents do you need from me?", a: "It depends on the services you've signed up for:\n\n• Bookkeeping: 3–12 months of bank/credit card statements, existing QBO access or spreadsheets, list of regular vendors and clients.\n• Payroll: Employee names, SINs, addresses, pay rates, and start dates. Previous payroll records if switching from another provider.\n• T2 Corporate Tax: Previous year's T2, financial statements, all T-slips, shareholder agreements.\n• T1 Personal Tax: Previous NOA, all T-slips (T4, T5, T3, RRSP receipts), rental income records, business expense receipts.\n• Incorporation: Preferred business name(s), shareholder info, business description.\n\nWe send you a custom checklist so nothing gets missed." },
      { q: "How do I send you my documents securely?", a: "We use a secure encrypted document portal — you'll receive a link during onboarding. You can also email documents to info@go-get.ca for less sensitive items. Never send SINs or banking credentials via regular email — always use the portal." },
      { q: "Do you need access to my bank account?", a: "No direct bank access required. We connect QuickBooks Online to your bank via a read-only bank feed — this imports transactions automatically without giving us any ability to move money. You control the connection and can disconnect it at any time." },
      { q: "What if my books are a complete mess?", a: "That's exactly what we're here for — and it's more common than you think. We offer catch-up bookkeeping for backlogs of any length. We'll assess the state of your records during intake, give you a fixed-price quote, and clean everything up before transitioning to regular monthly bookkeeping." },
      { q: "Do I need to already have QuickBooks?", a: "No — a QBO subscription is included in our Pro and Enterprise plans. For the Essential plan, we set it up for you. If you're already on QBO, we can take over your existing file. If you're on Wave or Sage, we handle the migration." },
    ],
  },
  {
    id: "services",
    icon: "📚",
    label: "Services & Scope",
    faqs: [
      { q: "What does 'bookkeeping' actually include?", a: "Monthly bookkeeping at Go-Get includes: all transaction categorization and coding, bank and credit card reconciliation, accounts payable and receivable tracking, month-end financial summaries, and QBO management. You get clean, CRA-ready books every month." },
      { q: "Do you do payroll?", a: "Yes. Payroll is available as an add-on to any plan at $10/month base + $6/employee/month. It includes paystubs, CRA remittances (PD7A), T4 slips, ROE filing with Service Canada, WCB compliance, and benefits administration." },
      { q: "Can you file my personal taxes too?", a: "Yes — T1 personal returns are included for shareholders/directors on all plans (2 on Essential, 3 on Pro, 5 on Enterprise). Additional family member returns are available at an add-on rate." },
      { q: "Do you handle GST/PST filing?", a: "Yes — GST/PST filing is included in all plans. We calculate, adjust, and file on your schedule (monthly or quarterly), and automate your remittance payments so you never miss a deadline." },
      { q: "Can you help me incorporate my business?", a: "Yes — business incorporation is one of our core one-time services. We handle everything from name search and articles of incorporation to CRA account setup and minute book. Federal from $500 + govt fees, combined from $900 + govt fees." },
      { q: "Do you offer virtual CFO services?", a: "Yes — our vCFO service is available on the Enterprise plan and as a standalone add-on. It includes monthly financial reviews, KPI tracking, cash flow forecasting, and strategic planning support." },
    ],
  },
  {
    id: "pricing",
    icon: "💰",
    label: "Pricing & Plans",
    faqs: [
      { q: "What are your monthly plan prices?", a: "Essential: $299/month (sole proprietors, new corps). Pro: $599/month (growing businesses with employees). Enterprise: $1,499/month (established businesses, full financial control). All plans include bookkeeping, GST/PST filing, T2 corporate return, and personal T1s. See go-get.ca/pricing for full feature breakdown." },
      { q: "What's the $149/month offer I've seen?", a: "The $149 offer is a limited-time introductory package for eligible self-employed individuals and sole proprietors in Saskatchewan with no employees and basic bookkeeping needs. Check eligibility at go-get.ca/offer149." },
      { q: "Are there any setup fees or hidden costs?", a: "No setup fees and no hidden costs. Your monthly plan price is flat-rate. The only add-ons are payroll ($10 base + $6/employee/mo) and one-time services like incorporation, which are quoted upfront. Government fees (ISC, CRA, etc.) are always separate and disclosed in advance." },
      { q: "Do you require a contract?", a: "We operate on a month-to-month basis with no long-term contract required. We want to earn your business every month, not lock you in." },
      { q: "Can I change plans as my business grows?", a: "Absolutely — you can upgrade at any time. We'll prorate the difference and make the transition seamless. Many clients start on Essential and upgrade to Pro once they bring on employees." },
    ],
  },
  {
    id: "cra",
    icon: "🏛️",
    label: "CRA & Compliance",
    faqs: [
      { q: "How do I add Go-Get as my CRA authorized representative?", a: "Log in to your CRA My Business Account, go to Manage Representatives, and add Go-Get with Level 2 access. It takes about 5 minutes. We have a full step-by-step guide at go-get.ca/cra-guide." },
      { q: "What does CRA mailbox monitoring mean?", a: "CRA sends notices, audit letters, refund confirmations, and balance owing reminders to your My Business Account. Most business owners rarely check it. We monitor it on your behalf (quarterly on Essential, monthly on Pro, bi-weekly on Enterprise) and act before any deadline passes." },
      { q: "What if I get audited by CRA?", a: "CRA audit support is included in all plans. We represent you, gather the required documentation, communicate with CRA on your behalf, and work to resolve the audit efficiently. We also offer standalone CRA audit support as a one-time service if you're not on a monthly plan." },
      { q: "I haven't filed taxes in a few years — can you help?", a: "Yes — this is very common and very fixable. We offer back-filing and voluntary disclosure services. The sooner you act, the lower the penalties. We'll assess your situation and create a plan to get you current with CRA." },
      { q: "Do you register my business for PST?", a: "Yes — Saskatchewan PST registration is included in our CRA Account Setup service. We also handle eTaxSask authorization so we can file PST returns on your behalf going forward." },
    ],
  },
  {
    id: "team",
    icon: "🤝",
    label: "Our Team & Communication",
    faqs: [
      { q: "Will I have a dedicated advisor?", a: "Yes — every client is assigned a dedicated advisor who knows your business. You're not passed between random staff. Your advisor is your consistent point of contact for everything." },
      { q: "How quickly do you respond to questions?", a: "Email responses within 2 business hours on Essential, same business day on Pro and Enterprise. Phone support is available on Pro and Enterprise plans. We also include a dedicated monthly consultation hour on Pro." },
      { q: "Do you speak languages other than English?", a: "Yes — our team speaks English, Bangla, Hindi, Urdu, Persian, Chinese (Mandarin), Arabic, French, and Yoruba. Saskatchewan is a diverse province and we serve every community in it." },
      { q: "Where are your offices?", a: "We have offices in Saskatoon and Regina, Saskatchewan. We serve clients across all of Saskatchewan remotely, and in-person meetings are available at either location." },
      { q: "Are your CPAs licensed in Saskatchewan?", a: "Yes — our CPAs are licensed with CPA Saskatchewan and, for some team members, CPA Alberta as well. You can verify CPA licensing through CPA Canada's public registry." },
    ],
  },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("getting-started");
  const [openFaq, setOpenFaq] = useState(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", email: "", question: "" });
  const [sent, setSent] = useState(false);

  React.useEffect(() => {
    document.title = "FAQ — Bookkeeping, Tax & Accounting Questions | Go-Get Saskatchewan";
    const canon = document.querySelector('link[rel="canonical"]') || (() => { const l = document.createElement('link'); l.rel = 'canonical'; document.head.appendChild(l); return l; })();
    canon.href = 'https://go-get.ca/faq';
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); return m;
    })();
    meta.content = "Answers to your most common questions about bookkeeping, payroll, CRA, pricing, onboarding, and more. Go-Get Inc. serves Saskatchewan businesses.";
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await Lead.create({ name: form.name, email: form.email, message: form.question, source: "FAQ Page", lead_type: "Question", status: "New" });
    } catch (err) { console.error(err); }
    try {
      await fetch("/functions/submitToHubspot", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: form.name, email: form.email, message: `FAQ Question: ${form.question}`, source: "FAQ Page" }) });
    } catch (err) { console.error(err); }
    setSent(true);
  };

  // Search across all FAQs
  const searchResults = search.trim().length > 1
    ? FAQ_CATEGORIES.flatMap(cat => cat.faqs.filter(f =>
        f.q.toLowerCase().includes(search.toLowerCase()) ||
        f.a.toLowerCase().includes(search.toLowerCase())
      ).map(f => ({ ...f, category: cat.label, icon: cat.icon })))
    : [];

  const activeData = FAQ_CATEGORIES.find(c => c.id === activeCategory);

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: NAV }}>

      {/* TOP BAR */}
      <div style={{ background: `linear-gradient(90deg, ${BLUE}, ${TEAL})`, padding: "10px 0", textAlign: "center" }}>
        <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>
          📞 +1 (306) 227-5905 &nbsp;|&nbsp;
          <a href="/" style={{ color: GOLD, textDecoration: "none", fontWeight: 700 }}>← Back to Home</a>
          &nbsp;|&nbsp;
          <a href="/pricing" style={{ color: GOLD, textDecoration: "none", fontWeight: 700 }}>Pricing</a>
          &nbsp;|&nbsp;
          <a href="/book" style={{ color: GOLD, textDecoration: "none", fontWeight: 700 }}>Book Free Consult</a>
        </span>
      </div>

      {/* HERO */}
      <section style={{ background: `linear-gradient(135deg, ${NAV} 0%, #1a4a6a 100%)`, padding: "64px 24px 52px", textAlign: "center" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <span style={{ background: "rgba(245,200,66,0.15)", color: GOLD, padding: "6px 18px", borderRadius: "50px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px" }}>FREQUENTLY ASKED QUESTIONS</span>
          <h1 style={{ fontSize: "clamp(26px, 4vw, 44px)", fontWeight: 900, color: "#fff", marginTop: "18px", marginBottom: "14px", lineHeight: 1.2 }}>
            Everything You Need to Know
          </h1>
          <p style={{ color: "rgba(255,255,255,0.82)", fontSize: "16px", marginBottom: "28px", lineHeight: 1.7 }}>
            Answers to the most common questions about our services, pricing, onboarding, CRA, and more.
          </p>
          {/* Search */}
          <div style={{ position: "relative", maxWidth: "480px", margin: "0 auto" }}>
            <span style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>🔍</span>
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setOpenFaq(null); }}
              placeholder="Search questions..."
              style={{ width: "100%", padding: "14px 16px 14px 44px", borderRadius: "12px", border: "2px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.1)", color: "#fff", fontSize: "14px", outline: "none", boxSizing: "border-box", fontFamily: "inherit" }}
            />
          </div>
        </div>
      </section>

      {/* SEARCH RESULTS */}
      {search.trim().length > 1 && (
        <section style={{ padding: "40px 24px", background: "#fff" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <p style={{ color: "#6B7280", fontSize: "13px", marginBottom: "16px" }}>{searchResults.length} result{searchResults.length !== 1 ? "s" : ""} for "<strong>{search}</strong>"</p>
            {searchResults.length === 0 ? (
              <div style={{ textAlign: "center", padding: "32px", color: "#9CA3AF" }}>
                <div style={{ fontSize: "40px", marginBottom: "10px" }}>🤔</div>
                <p>No matches found. Try a different term or ask us directly below.</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {searchResults.map((f, i) => (
                  <div key={i} style={{ background: "#F9FAFB", borderRadius: "12px", border: "2px solid #E5E7EB", overflow: "hidden" }}>
                    <button onClick={() => setOpenFaq(openFaq === `s${i}` ? null : `s${i}`)} style={{ width: "100%", background: "none", border: "none", padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left", gap: "12px" }}>
                      <div>
                        <span style={{ fontSize: "11px", color: TEAL, fontWeight: 700, marginBottom: "4px", display: "block" }}>{f.icon} {f.category}</span>
                        <span style={{ fontWeight: 700, color: NAV, fontSize: "14px" }}>{f.q}</span>
                      </div>
                      <span style={{ color: BLUE, fontWeight: 900, fontSize: "18px", flexShrink: 0, transform: openFaq === `s${i}` ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                    </button>
                    {openFaq === `s${i}` && (
                      <div style={{ padding: "0 18px 16px", color: "#4B5563", fontSize: "14px", lineHeight: 1.8, whiteSpace: "pre-line" }}>{f.a}</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* CATEGORY NAV + FAQS */}
      {!search.trim() && (
        <section style={{ padding: "48px 24px 64px", background: "#F9FAFB" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>

            {/* Category pills */}
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "36px", justifyContent: "center" }}>
              {FAQ_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setOpenFaq(null); }}
                  style={{
                    padding: "9px 18px", borderRadius: "50px", fontSize: "13px", fontWeight: 700, cursor: "pointer", border: "2px solid",
                    borderColor: activeCategory === cat.id ? BLUE : "#E5E7EB",
                    background: activeCategory === cat.id ? BLUE : "#fff",
                    color: activeCategory === cat.id ? "#fff" : NAV,
                    transition: "all 0.2s",
                  }}>
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>

            {/* Active category FAQs */}
            {activeData && (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {activeData.faqs.map((faq, i) => (
                  <div key={i} style={{ background: "#fff", borderRadius: "14px", border: `2px solid ${openFaq === i ? BLUE : "#E5E7EB"}`, overflow: "hidden", transition: "border-color 0.2s" }}>
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", background: "none", border: "none", padding: "20px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left", gap: "14px" }}>
                      <span style={{ fontWeight: 700, color: NAV, fontSize: "15px", lineHeight: 1.5 }}>{faq.q}</span>
                      <span style={{ color: BLUE, fontWeight: 900, fontSize: "20px", flexShrink: 0, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                    </button>
                    {openFaq === i && (
                      <div style={{ padding: "0 22px 20px", color: "#4B5563", fontSize: "14px", lineHeight: 1.85, whiteSpace: "pre-line" }}>{faq.a}</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* STILL HAVE QUESTIONS */}
      <section style={{ padding: "64px 24px", background: NAV, textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ color: GOLD, fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 900, marginBottom: "10px" }}>Still Have a Question?</h2>
          <p style={{ color: "rgba(255,255,255,0.82)", fontSize: "15px", marginBottom: "28px", lineHeight: 1.7 }}>
            Ask us directly — a real CPA will respond within 2 business hours.
          </p>
          {!sent ? (
            <form onSubmit={handleSubmit} style={{ background: "rgba(255,255,255,0.07)", borderRadius: "16px", padding: "28px 24px", border: "1px solid rgba(255,255,255,0.12)", textAlign: "left" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your Name" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "14px", outline: "none", fontFamily: "inherit" }} />
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email Address" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "14px", outline: "none", fontFamily: "inherit" }} />
              </div>
              <textarea required value={form.question} onChange={e => setForm({ ...form, question: e.target.value })} rows={3} placeholder="What's your question?" style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "14px", outline: "none", fontFamily: "inherit", boxSizing: "border-box", resize: "vertical", marginBottom: "14px" }} />
              <button type="submit" style={{ width: "100%", background: GOLD, color: NAV, padding: "14px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, border: "none", cursor: "pointer" }}>Send My Question →</button>
            </form>
          ) : (
            <div style={{ background: "rgba(104,211,145,0.15)", border: "2px solid #68d391", borderRadius: "16px", padding: "32px", textAlign: "center" }}>
              <div style={{ fontSize: "40px", marginBottom: "10px" }}>✅</div>
              <h3 style={{ color: "#9ae6b4", fontWeight: 900, fontSize: "18px", marginBottom: "8px" }}>Question received!</h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>A Go-Get CPA will reply to you within 2 business hours.</p>
            </div>
          )}
          <div style={{ marginTop: "20px", display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/book" style={{ background: TEAL, color: "#fff", padding: "11px 22px", borderRadius: "50px", textDecoration: "none", fontWeight: 700, fontSize: "13px" }}>📅 Book Free Consult</a>
            <a href="tel:+13062275905" style={{ background: "rgba(255,255,255,0.1)", color: "#fff", padding: "11px 22px", borderRadius: "50px", textDecoration: "none", fontWeight: 700, fontSize: "13px", border: "1px solid rgba(255,255,255,0.2)" }}>📞 (306) 227-5905</a>
          </div>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section style={{ padding: "44px 24px", background: "#EFF6FF" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <h3 style={{ textAlign: "center", fontSize: "17px", fontWeight: 900, color: NAV, marginBottom: "20px" }}>Popular Pages</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "12px" }}>
            {[
              { icon: "💰", label: "Pricing & Plans", sub: "Flat-rate monthly plans", href: "/pricing" },
              { icon: "📖", label: "How to Add Us to CRA", sub: "Step-by-step guide", href: "/cra-guide" },
              { icon: "🏢", label: "Incorporation", sub: "Start a corporation", href: "/incorporation" },
              { icon: "📅", label: "Book a Consult", sub: "Free, 15 minutes", href: "/book" },
              { icon: "📚", label: "All Services", sub: "Full service list", href: "/services" },
              { icon: "🔥", label: "$149 Offer", sub: "Eligible businesses only", href: "/offer149" },
            ].map(l => (
              <a key={l.href} href={l.href} style={{ background: "#fff", borderRadius: "12px", padding: "14px 16px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "20px" }}>{l.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, color: NAV, fontSize: "13px" }}>{l.label}</div>
                  <div style={{ color: "#6B7280", fontSize: "11px" }}>{l.sub}</div>
                </div>
                <span style={{ marginLeft: "auto", color: BLUE, fontWeight: 900 }}>→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
