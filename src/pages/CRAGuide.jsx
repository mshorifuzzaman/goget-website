import React, { useState } from "react";
import { Lead } from "@/api/entities";

const NAV = "#0d2137";
const GOLD = "#F5C842";
const BLUE = "#1a73b5";
const TEAL = "#17a2b8";

const CRA_STEPS = [
  {
    step: "1",
    icon: "🖥️",
    title: "Log in to CRA My Business Account",
    desc: "Go to canada.ca/my-cra-business-account and sign in using your CRA user ID & password, or through your bank (Sign-In Partner like TD, RBC, BMO, Scotiabank, etc.).",
    tip: "Don't have a My Business Account yet? You'll need your Business Number (BN) and a recent tax return to register.",
    link: { label: "Go to CRA My Business Account →", url: "https://www.canada.ca/en/revenue-agency/services/e-services/digital-services-businesses/business-account.html" },
  },
  {
    step: "2",
    icon: "👤",
    title: "Go to \"Manage Representatives\"",
    desc: "Once logged in, look for the \"Manage Authorized Representatives\" section in the left sidebar or under your account settings. Click on it.",
    tip: "You may see it listed under 'Profile' or 'Manage access' depending on your account view.",
  },
  {
    step: "3",
    icon: "➕",
    title: "Click \"Authorize a Representative\"",
    desc: "Select \"Authorize a new representative\" and enter Go-Get's RepID or our Business Number when prompted. Ask us for the exact RepID — we'll provide it at the start of your engagement.",
    tip: "Our RepID is provided during your onboarding. Email info@go-get.ca if you need it.",
  },
  {
    step: "4",
    icon: "🔐",
    title: "Set Permission Level to Level 2",
    desc: "Level 1 allows viewing only. Level 2 allows us to act on your behalf — responding to CRA notices, making changes, and managing your account proactively. Select Level 2.",
    tip: "Level 2 is required for full CRA mailbox monitoring. Without it, we can only view notices but not respond to them.",
  },
  {
    step: "5",
    icon: "📅",
    title: "Set an Expiry Date (Optional but Recommended)",
    desc: "You can set the authorization to expire after 1–3 years. This is good practice — we'll remind you to renew before it expires so monitoring never lapses.",
    tip: "We recommend 2 years as a starting point. You can revoke access at any time if you ever change accountants.",
  },
  {
    step: "6",
    icon: "✅",
    title: "Confirm & Submit",
    desc: "Review the authorization details and click Confirm. CRA will send you a confirmation notice. Go-Get will have access to your My Business Account within 1–2 business days.",
    tip: "You'll receive a confirmation email from CRA. Forward it to info@go-get.ca so we know to start monitoring.",
  },
];

const PST_STEPS = [
  {
    step: "1",
    icon: "🌐",
    title: "Log in to Saskatchewan eTaxSask",
    desc: "Go to etaxsask.saskatchewan.ca and sign in with your PST account credentials. If you don't have online access yet, you'll need to register for an eTaxSask account first.",
    link: { label: "Go to eTaxSask →", url: "https://etaxsask.saskatchewan.ca" },
  },
  {
    step: "2",
    icon: "⚙️",
    title: "Navigate to \"Account Access\" or \"Third Party Access\"",
    desc: "Once logged in, look for the 'Account Access' or 'Manage Access' section in your account settings or profile.",
    tip: "The exact menu label may vary — look for anything related to 'representatives', 'delegates', or 'third party access'.",
  },
  {
    step: "3",
    icon: "➕",
    title: "Add Go-Get as Authorized Representative",
    desc: "Enter Go-Get Inc.'s information (we'll provide our PST account number and contact details at onboarding). Grant us access to file, view, and manage your PST account.",
    tip: "Ask us for our PST account number by emailing info@go-get.ca.",
  },
  {
    step: "4",
    icon: "✅",
    title: "Confirm the Authorization",
    desc: "Review the access details and confirm. Saskatchewan Finance will process the authorization — typically within 1 business day. Let us know once it's done so we can confirm access on our end.",
  },
];

const FAQS = [
  { q: "Is it safe to give Go-Get access to my CRA account?", a: "Yes. CRA's authorized representative system is designed exactly for this. You control the access level and expiry date. You can revoke it at any time with one click. We cannot transfer money, change banking information, or take any action outside the scope of your authorization." },
  { q: "What's the difference between Level 1 and Level 2 CRA access?", a: "Level 1 allows us to view your account information — notices, balances, filing history. Level 2 allows us to also take action on your behalf — responding to CRA notices, adjusting filings, and submitting forms. For full CRA mailbox monitoring, Level 2 is required." },
  { q: "Can I revoke access anytime?", a: "Absolutely. Log in to My Business Account, go to Manage Representatives, and remove Go-Get with one click. We lose access immediately." },
  { q: "What happens if my CRA authorization expires?", a: "We'll remind you 60 days before expiry. If it lapses, we can no longer monitor your account or act on CRA notices until you renew — which is why we track this for all clients." },
  { q: "Do I also need to authorize you on PST separately?", a: "Yes — CRA and Saskatchewan PST (eTaxSask) are separate systems. Most clients need both authorizations for full compliance coverage." },
  { q: "What if I don't have a CRA My Business Account yet?", a: "No problem — we can set one up for you as part of our CRA Account Setup service ($150 one-time). It includes Business Number registration, all program accounts, and online access setup." },
];

export default function CRAGuide() {
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [sent, setSent] = useState(false);

  React.useEffect(() => {
    document.title = "How to Add Go-Get as CRA Authorized Representative | Step-by-Step Guide";
    const canon = document.querySelector('link[rel="canonical"]') || (() => { const l = document.createElement('link'); l.rel = 'canonical'; document.head.appendChild(l); return l; })();
    canon.href = 'https://go-get.ca/cra-guide';
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); return m;
    })();
    meta.content = "Step-by-step guide to adding Go-Get Inc. as your CRA and PST Authorized Representative in Saskatchewan. My Business Account + eTaxSask instructions.";
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await Lead.create({ name: form.name, email: form.email, phone: form.phone, source: "CRA Guide Page", lead_type: "CRA Authorization Help", status: "New" });
    } catch (err) { console.error(err); }
    try {
      await fetch("/functions/submitToHubspot", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, message: "Requesting help with CRA/PST authorization setup", source: "CRA Guide Page" }) });
    } catch (err) { console.error(err); }
    setSent(true);
  };

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: NAV }}>

      {/* TOP BAR */}
      <div style={{ background: `linear-gradient(90deg, ${BLUE}, ${TEAL})`, padding: "10px 0", textAlign: "center" }}>
        <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>
          📞 +1 (306) 227-5905 &nbsp;|&nbsp;
          <a href="/" style={{ color: GOLD, textDecoration: "none", fontWeight: 700 }}>← Back to Home</a>
          &nbsp;|&nbsp;
          <a href="/pricing" style={{ color: GOLD, textDecoration: "none", fontWeight: 700 }}>Pricing</a>
        </span>
      </div>

      {/* HERO */}
      <section style={{ background: `linear-gradient(135deg, ${NAV} 0%, #1a4a6a 100%)`, padding: "72px 24px 60px", textAlign: "center" }}>
        <div style={{ maxWidth: "780px", margin: "0 auto" }}>
          <span style={{ background: "rgba(245,200,66,0.15)", color: GOLD, padding: "6px 18px", borderRadius: "50px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px" }}>FREE GUIDE — STEP BY STEP</span>
          <h1 style={{ fontSize: "clamp(26px, 4vw, 46px)", fontWeight: 900, color: "#fff", marginTop: "18px", marginBottom: "16px", lineHeight: 1.2 }}>
            How to Add Go-Get as Your<br />CRA & PST Authorized Representative
          </h1>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "17px", lineHeight: 1.7, maxWidth: "620px", margin: "0 auto 28px" }}>
            Once you add us as your authorized representative, we can monitor your CRA mailbox, respond to notices, and manage your PST account — so nothing ever slips through.
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#cra-steps" style={{ background: GOLD, color: NAV, padding: "13px 28px", borderRadius: "10px", fontSize: "14px", fontWeight: 800, textDecoration: "none" }}>CRA Authorization Steps ↓</a>
            <a href="#pst-steps" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", padding: "13px 28px", borderRadius: "10px", fontSize: "14px", fontWeight: 700, textDecoration: "none", border: "2px solid rgba(255,255,255,0.3)" }}>PST / eTaxSask Steps ↓</a>
          </div>
          <div style={{ marginTop: "24px" }}>
            <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
              <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
            </a>
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section style={{ padding: "52px 24px", background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "18px" }}>
            {[
              { icon: "📬", title: "We Monitor Your CRA Mailbox", desc: "CRA sends important notices — balance owing, audit letters, refund confirmations. We check it regularly and act before deadlines pass." },
              { icon: "📞", title: "We Call CRA For You", desc: "No more waiting on hold. With Level 2 authorization, we can call CRA on your behalf and resolve issues directly." },
              { icon: "🔒", title: "You Stay in Control", desc: "You can see everything we do, set an expiry date, and revoke access with one click at any time." },
              { icon: "🧾", title: "PST Filing & Monitoring", desc: "With eTaxSask access, we file your PST returns, monitor your account, and catch discrepancies before they become penalties." },
            ].map(c => (
              <div key={c.title} style={{ background: "#fff", borderRadius: "14px", padding: "22px 20px", border: "2px solid #E5E7EB" }}>
                <div style={{ fontSize: "28px", marginBottom: "10px" }}>{c.icon}</div>
                <h3 style={{ fontSize: "15px", fontWeight: 800, color: NAV, marginBottom: "6px" }}>{c.title}</h3>
                <p style={{ color: "#6B7280", fontSize: "13px", lineHeight: 1.6 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CRA STEPS */}
      <section id="cra-steps" style={{ padding: "64px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "780px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ background: "#EFF6FF", color: BLUE, padding: "6px 16px", borderRadius: "50px", fontSize: "12px", fontWeight: 700 }}>PART 1 OF 2</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 900, color: NAV, marginTop: "14px", marginBottom: "10px" }}>
              CRA My Business Account — Step by Step
            </h2>
            <p style={{ color: "#6B7280", fontSize: "15px" }}>Takes about 5 minutes. You only need to do this once.</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {CRA_STEPS.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: "20px", background: "#F9FAFB", borderRadius: "16px", padding: "24px 22px", border: "2px solid #E5E7EB", alignItems: "flex-start" }}>
                <div style={{ flexShrink: 0, width: "44px", height: "44px", borderRadius: "50%", background: `linear-gradient(135deg, ${BLUE}, ${TEAL})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: "16px" }}>{s.step}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "18px", marginBottom: "6px" }}>{s.icon} <strong style={{ fontSize: "15px", color: NAV }}>{s.title}</strong></div>
                  <p style={{ color: "#374151", fontSize: "14px", lineHeight: 1.7, margin: "0 0 8px" }}>{s.desc}</p>
                  {s.tip && (
                    <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#92400e" }}>
                      💡 <strong>Tip:</strong> {s.tip}
                    </div>
                  )}
                  {s.link && (
                    <a href={s.link.url} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: "10px", color: BLUE, fontWeight: 700, fontSize: "13px", textDecoration: "underline" }}>{s.link.label}</a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: "#f0fff4", border: "2px solid #68d391", borderRadius: "14px", padding: "20px 22px", marginTop: "28px", textAlign: "center" }}>
            <div style={{ fontSize: "28px", marginBottom: "8px" }}>✅</div>
            <strong style={{ color: "#22543d", fontSize: "15px" }}>That's it for CRA!</strong>
            <p style={{ color: "#276749", fontSize: "13px", marginTop: "6px", marginBottom: 0 }}>
              Once confirmed, email us at <a href="mailto:info@go-get.ca" style={{ color: TEAL, fontWeight: 700 }}>info@go-get.ca</a> and we'll verify access on our end and start monitoring within 1 business day.
            </p>
          </div>
        </div>
      </section>

      {/* PST STEPS */}
      <section id="pst-steps" style={{ padding: "64px 24px", background: "#F0F4FF" }}>
        <div style={{ maxWidth: "780px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ background: "rgba(26,115,181,0.12)", color: BLUE, padding: "6px 16px", borderRadius: "50px", fontSize: "12px", fontWeight: 700 }}>PART 2 OF 2</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 900, color: NAV, marginTop: "14px", marginBottom: "10px" }}>
              Saskatchewan PST — eTaxSask Authorization
            </h2>
            <p style={{ color: "#6B7280", fontSize: "15px" }}>Separate from CRA — takes about 3 minutes.</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {PST_STEPS.map((s, i) => (
              <div key={i} style={{ display: "flex", gap: "20px", background: "#fff", borderRadius: "16px", padding: "24px 22px", border: "2px solid #C7D2FE", alignItems: "flex-start" }}>
                <div style={{ flexShrink: 0, width: "44px", height: "44px", borderRadius: "50%", background: `linear-gradient(135deg, #4f46e5, #7c3aed)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: "16px" }}>{s.step}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "18px", marginBottom: "6px" }}>{s.icon} <strong style={{ fontSize: "15px", color: NAV }}>{s.title}</strong></div>
                  <p style={{ color: "#374151", fontSize: "14px", lineHeight: 1.7, margin: "0 0 8px" }}>{s.desc}</p>
                  {s.tip && (
                    <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#92400e" }}>
                      💡 <strong>Tip:</strong> {s.tip}
                    </div>
                  )}
                  {s.link && (
                    <a href={s.link.url} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: "10px", color: "#4f46e5", fontWeight: 700, fontSize: "13px", textDecoration: "underline" }}>{s.link.label}</a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: "#f0fff4", border: "2px solid #68d391", borderRadius: "14px", padding: "20px 22px", marginTop: "28px", textAlign: "center" }}>
            <div style={{ fontSize: "28px", marginBottom: "8px" }}>✅</div>
            <strong style={{ color: "#22543d", fontSize: "15px" }}>PST Authorization Complete!</strong>
            <p style={{ color: "#276749", fontSize: "13px", marginTop: "6px", marginBottom: 0 }}>
              Let us know at <a href="mailto:info@go-get.ca" style={{ color: TEAL, fontWeight: 700 }}>info@go-get.ca</a> once done. We'll confirm access and take over your PST filings right away.
            </p>
          </div>
        </div>
      </section>

      {/* NEED HELP CTA */}
      <section style={{ padding: "60px 24px", background: NAV, textAlign: "center" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <h2 style={{ color: GOLD, fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 900, marginBottom: "12px" }}>
            Need Help Setting This Up?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "15px", marginBottom: "28px", lineHeight: 1.7 }}>
            If you're not sure how to find the right section in My Business Account, or if you don't have online access yet — we can walk you through it on a free 15-minute call.
          </p>
          {!sent ? (
            <form onSubmit={handleSubmit} style={{ background: "rgba(255,255,255,0.07)", borderRadius: "16px", padding: "28px 24px", border: "1px solid rgba(255,255,255,0.12)", textAlign: "left" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your Name" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "14px", outline: "none" }} />
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email Address" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "14px", outline: "none" }} />
              </div>
              <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Phone (optional)" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "14px", outline: "none", width: "100%", boxSizing: "border-box", marginBottom: "14px" }} />
              <button type="submit" style={{ width: "100%", background: GOLD, color: NAV, padding: "14px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, border: "none", cursor: "pointer" }}>Request a Free Setup Call →</button>
            </form>
          ) : (
            <div style={{ background: "rgba(104,211,145,0.15)", border: "2px solid #68d391", borderRadius: "16px", padding: "32px", textAlign: "center" }}>
              <div style={{ fontSize: "40px", marginBottom: "10px" }}>🎉</div>
              <h3 style={{ color: "#9ae6b4", fontWeight: 900, fontSize: "18px", marginBottom: "8px" }}>Got it! We'll call you shortly.</h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>A Go-Get CPA will reach out within 2 business hours to walk you through the setup.</p>
            </div>
          )}
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "12px", marginTop: "14px" }}>Or call us directly: <a href="tel:+13062275905" style={{ color: GOLD, fontWeight: 700 }}>(306) 227-5905</a></p>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "64px 24px", background: "#F9FAFB" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 900, color: NAV, textAlign: "center", marginBottom: "36px" }}>Common Questions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "12px", border: `2px solid ${openFaq === i ? BLUE : "#E5E7EB"}`, overflow: "hidden", transition: "border-color 0.2s" }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", background: "none", border: "none", padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left", gap: "12px" }}>
                  <span style={{ fontWeight: 700, color: NAV, fontSize: "14px", lineHeight: 1.5 }}>{faq.q}</span>
                  <span style={{ color: BLUE, fontWeight: 900, fontSize: "18px", flexShrink: 0, transform: openFaq === i ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: "0 20px 18px", color: "#4B5563", fontSize: "14px", lineHeight: 1.7 }}>{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED LINKS */}
      <section style={{ padding: "44px 24px", background: "#EFF6FF" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <h3 style={{ textAlign: "center", fontSize: "17px", fontWeight: 900, color: NAV, marginBottom: "20px" }}>Related Services</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "12px" }}>
            {[
              { icon: "🏛️", label: "CRA Account Setup", sub: "BN, GST, payroll accounts", href: "/incorporation" },
              { icon: "💰", label: "Pricing & Plans", sub: "CRA mailbox monitoring included", href: "/pricing" },
              { icon: "📚", label: "All Services", sub: "Full list of what we do", href: "/services" },
              { icon: "📅", label: "Book Free Consultation", sub: "Talk to a CPA today", href: "/book" },
            ].map(l => (
              <a key={l.href} href={l.href} style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}>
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
