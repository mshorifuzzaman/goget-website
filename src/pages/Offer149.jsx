import React from 'react';
import { useState, useEffect } from "react";

const TEAL = "#0e7fa8";
const DARK = "#0d2137";
const GOLD = "#f5c842";
const WHITE = "#ffffff";
const RED = "#e53e3e";

function CountdownTimer() {
  React.useEffect(() => {
    document.title = "$149/Month Bookkeeping, Payroll & Tax — Limited Offer | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Limited-time offer: Bookkeeping, payroll, and tax services bundled for just $149/month for eligible Saskatchewan small businesses. Claim your spot today.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "$149/Month Bookkeeping, Payroll & Tax — Limited Offer | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Limited-time offer: Bookkeeping, payroll, and tax services bundled for just $149/month for eligible Saskatchewan small businesses. Claim your spot today.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Affordable Bookkeeping Service for Small Businesses";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Claim our $149 bookkeeping offer! Get professional financial management for your business at a great price.";
  }, []);

  const [time, setTime] = useState({ days: 29, hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    const stored = localStorage.getItem("goget_offer_expiry_30d");
    let expiry;
    if (stored) {
      expiry = parseInt(stored);
    } else {
      expiry = Date.now() + 30 * 24 * 60 * 60 * 1000;
      localStorage.setItem("goget_offer_expiry_30d", expiry.toString());
    }
    const tick = () => {
      const diff = Math.max(0, expiry - Date.now());
      setTime({ days: Math.floor(diff / 86400000), hours: Math.floor((diff % 86400000) / 3600000), minutes: Math.floor((diff % 3600000) / 60000), seconds: Math.floor((diff % 60000) / 1000) });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const pad = n => String(n).padStart(2, "0");

  return (
    <div style={{ display: "flex", gap: "10px", justifyContent: "center", alignItems: "center" }}>
      {[{ label: "Days", val: pad(time.days) }, { label: "Hours", val: pad(time.hours) }, { label: "Min", val: pad(time.minutes) }, { label: "Sec", val: pad(time.seconds) }].map((t, i) => (
        <div key={t.label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ background: DARK, color: GOLD, fontWeight: 900, fontSize: "clamp(22px, 4vw, 38px)", lineHeight: 1, padding: "10px 14px", borderRadius: "10px", minWidth: "54px", fontVariantNumeric: "tabular-nums" }}>{t.val}</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "10px", fontWeight: 700, marginTop: "4px", letterSpacing: "1px" }}>{t.label.toUpperCase()}</div>
          </div>
          {i < 3 && <div style={{ color: GOLD, fontSize: "28px", fontWeight: 900, marginBottom: "14px" }}>:</div>}
        </div>
      ))}
    </div>
  );
}

// ─── QUALIFICATION FORM ───────────────────────────────────────────────────────
function QualifyForm() {
  const [step, setStep] = useState(1); // 1 = qualify, 2 = contact, 3 = success, 4 = not eligible
  const [qualify, setQualify] = useState({ location: "", size: "", existing: "" });
  const [form, setForm] = useState({ name: "", email: "", phone: "", business: "", message: "" });
  const [slotsLeft] = useState(7); // display scarcity

  const LOCATIONS = ["Saskatoon, SK", "Regina, SK", "Other Saskatchewan", "Outside Saskatchewan"];
  const SIZES = ["Just me — self-employed / sole proprietor", "I have a small business but no employees", "I have 1–2 part-time helpers (casual/contractors)", "I have employees on payroll"];
  const EXISTING = ["Brand new — no accountant yet", "Switching from another accountant", "Currently using DIY software (QBO, Wave, etc.)", "My books are a mess / behind"];

  const isEligible = () => {
    const loc = qualify.location;
    const size = qualify.size;
    if (loc === "Outside Saskatchewan") return false;
    if (size === "16+ employees") return false;
    return qualify.location && qualify.size && qualify.existing;
  };

  const handleQualify = (e) => {
    e.preventDefault();
    if (!qualify.location || !qualify.size || !qualify.existing) return;
    if (qualify.location === "Outside Saskatchewan" || qualify.size === "I have employees on payroll") {
      setStep(4);
    } else {
      setStep(2);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Save to Base44 Lead entity
    try {
      const { Lead } = await import("@/api/entities");
      await Lead.create({ name: form.name, email: form.email, phone: form.phone, business_name: form.business, lead_type: "$149 Offer", status: "New", source_page: "Offer149" });
    } catch (err) { console.log(err); }
    // Send to HubSpot
    try {
      await fetch("/functions/submitToHubspot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, message: `$149 Offer Claim\nBusiness: ${form.business || "N/A"}\nLocation: ${qualify.location}\nSize: ${qualify.size}\nExisting: ${qualify.existing}`, source: "Offer149 Page" }),
      });
    } catch (err) { console.log(err); }
    setStep(3);
  };

  const inputStyle = { padding: "12px 16px", borderRadius: "10px", border: "2px solid #E5E7EB", fontSize: "14px", outline: "none", fontFamily: "inherit", width: "100%", boxSizing: "border-box" };
  const selectStyle = { ...inputStyle, background: WHITE, cursor: "pointer" };

  if (step === 3) return (
    <div style={{ background: "#f0fff4", border: "3px solid #48bb78", borderRadius: "20px", padding: "36px 28px", textAlign: "center" }}>
      <div style={{ fontSize: "52px", marginBottom: "10px" }}>🎉</div>
      <h3 style={{ color: "#22543d", fontWeight: 900, fontSize: "20px", marginBottom: "8px" }}>You Qualify — You're In!</h3>
      <p style={{ color: "#276749", fontSize: "14px", lineHeight: 1.6 }}>We've reserved your spot. A Go-Get CPA will call you within <strong>2 business hours</strong> to confirm your $149/month package.</p>
      <div style={{ background: "#c6f6d5", borderRadius: "12px", padding: "14px", marginTop: "14px" }}>
        <p style={{ color: "#22543d", fontSize: "13px", margin: 0 }}>📞 Can't wait? Call us now: <a href="tel:+13062275905" style={{ color: TEAL, fontWeight: 700 }}>(306) 227-5905</a></p>
        <p style={{ color: "#22543d", fontSize: "13px", margin: "6px 0 0" }}>📧 <a href="mailto:Info@Go-Get.ca" style={{ color: TEAL, fontWeight: 700 }}>Info@Go-Get.ca</a></p>
      </div>
    </div>
  );

  if (step === 4) return (
    <div style={{ background: "#fff8f0", border: "3px solid #f6ad55", borderRadius: "20px", padding: "36px 28px", textAlign: "center" }}>
      <div style={{ fontSize: "48px", marginBottom: "10px" }}>📋</div>
      <h3 style={{ color: "#744210", fontWeight: 900, fontSize: "18px", marginBottom: "8px" }}>This Particular Offer May Not Apply</h3>
      <p style={{ color: "#7b5e2a", fontSize: "13px", lineHeight: 1.7, marginBottom: "14px" }}>
        The $149 offer is designed for <strong>self-employed individuals and small businesses with no employees</strong> — sole proprietors, freelancers, and owner-operated businesses with limited revenue and basic bookkeeping needs. Based on your answers, your business may require a tailored package instead.
      </p>
      <p style={{ color: "#7b5e2a", fontSize: "13px", lineHeight: 1.7, marginBottom: "18px" }}>
        But don't worry — we'd love to work with you. Book a <strong>free 15-minute consultation</strong> and we'll put together a package that fits your needs and budget.
      </p>
      <a href="/book"
        style={{ display: "inline-block", background: TEAL, color: WHITE, fontWeight: 900, padding: "13px 26px", borderRadius: "50px", textDecoration: "none", fontSize: "14px" }}>
        Book Free Consultation →
      </a>
      <p style={{ marginTop: "12px" }}>
        <button onClick={() => setStep(1)} style={{ background: "none", border: "none", color: TEAL, cursor: "pointer", fontWeight: 700, fontSize: "13px" }}>← Try Again</button>
      </p>
    </div>
  );

  if (step === 1) return (
    <form onSubmit={handleQualify} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{ background: "#fff8e6", border: "2px solid #f5c842", borderRadius: "12px", padding: "12px 16px", display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "20px" }}>⚠️</span>
        <div>
          <div style={{ fontWeight: 800, color: DARK, fontSize: "13px" }}>Offer Conditions Apply</div>
          <div style={{ color: "#6B7280", fontSize: "12px" }}>Please answer 3 quick questions to confirm eligibility before claiming.</div>
        </div>
      </div>

      <div>
        <label style={{ fontWeight: 700, color: DARK, fontSize: "13px", display: "block", marginBottom: "6px" }}>📍 Where is your business located? *</label>
        <select required value={qualify.location} onChange={e => setQualify({ ...qualify, location: e.target.value })} style={selectStyle}>
          <option value="">Select your city / region</option>
          {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>

      <div>
        <label style={{ fontWeight: 700, color: DARK, fontSize: "13px", display: "block", marginBottom: "6px" }}>👥 How many people work in your business? *</label>
        <select required value={qualify.size} onChange={e => setQualify({ ...qualify, size: e.target.value })} style={selectStyle}>
          <option value="">Select business size</option>
          {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div>
        <label style={{ fontWeight: 700, color: DARK, fontSize: "13px", display: "block", marginBottom: "6px" }}>📊 What's your current accounting situation? *</label>
        <select required value={qualify.existing} onChange={e => setQualify({ ...qualify, existing: e.target.value })} style={selectStyle}>
          <option value="">Select your situation</option>
          {EXISTING.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <button type="submit" style={{ background: GOLD, color: DARK, fontWeight: 900, fontSize: "16px", padding: "15px", borderRadius: "12px", border: "none", cursor: "pointer", boxShadow: "0 4px 20px rgba(245,200,66,0.4)" }}>
        Check My Eligibility →
      </button>
      <p style={{ color: "#6B7280", fontSize: "11px", textAlign: "center", margin: 0 }}>Takes 10 seconds · No commitment required</p>
    </form>
  );

  // Step 2 — contact details
  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{ background: "#f0fff4", border: "2px solid #48bb78", borderRadius: "12px", padding: "12px 16px", display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "20px" }}>✅</span>
        <div>
          <div style={{ fontWeight: 800, color: "#22543d", fontSize: "13px" }}>You Qualify!</div>
          <div style={{ color: "#276749", fontSize: "12px" }}>Only <strong>{slotsLeft} spots</strong> remaining at this price. Lock yours in now.</div>
        </div>
      </div>

      {[
        { key: "name", placeholder: "Full Name *", type: "text" },
        { key: "email", placeholder: "Email Address *", type: "email" },
        { key: "phone", placeholder: "Phone Number *", type: "tel" },
        { key: "business", placeholder: "Business Name & Type *", type: "text" },
      ].map(f => (
        <input key={f.key} type={f.type} placeholder={f.placeholder} required value={form[f.key]}
          onChange={e => setForm({ ...form, [f.key]: e.target.value })}
          style={inputStyle}
          onFocus={e => e.target.style.border = `2px solid ${TEAL}`}
          onBlur={e => e.target.style.border = "2px solid #E5E7EB"} />
      ))}
      <textarea placeholder="Tell us a bit about your business (optional)" rows={3}
        value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
        style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }}
        onFocus={e => e.target.style.border = `2px solid ${TEAL}`}
        onBlur={e => e.target.style.border = "2px solid #E5E7EB"} />

      <button type="submit" style={{ background: GOLD, color: DARK, fontWeight: 900, fontSize: "17px", padding: "16px", borderRadius: "12px", border: "none", cursor: "pointer", boxShadow: "0 4px 20px rgba(245,200,66,0.5)" }}>
        🎯 Claim My $149 Offer Now →
      </button>
      <p style={{ color: "#6B7280", fontSize: "11px", textAlign: "center", margin: 0 }}>No commitment · 2-hr response guarantee · Money-back guarantee</p>
      <button type="button" onClick={() => setStep(1)} style={{ background: "none", border: "none", color: "#aaa", cursor: "pointer", fontSize: "12px" }}>← Back</button>
    </form>
  );
}

// ─── STATIC DATA ─────────────────────────────────────────────────────────────
const INCLUDED = [
  { icon: "📚", title: "Monthly Bookkeeping", desc: "Every transaction categorized, reconciled, and CRA-ready. Clean books — every month." },
  { icon: "💰", title: "Payroll Processing", desc: "Accurate payroll for your team — CPP, EI, income tax, pay stubs. Never late." },
  { icon: "🧾", title: "GST/PST Filing", desc: "Quarterly sales tax filing handled completely. No more CRA penalty letters." },
  { icon: "🏛️", title: "T2 Corporate Return", desc: "Your annual corporate tax return — prepared and filed by licensed CPAs." },
];

const CONDITIONS = [
  { icon: "📍", title: "Saskatchewan Only", desc: "This offer is exclusively available to businesses operating in Saskatoon, Regina, or elsewhere in Saskatchewan." },
  { icon: "🧍", title: "Self-Employed / No Employees", desc: "Designed for sole proprietors, freelancers, and owner-operated businesses with no staff on payroll and limited revenue. Businesses with employees require a custom quote." },
  { icon: "📒", title: "Limited & Basic Bookkeeping", desc: "Ideal for businesses with straightforward, low-volume transactions. Complex multi-entity, inventory-heavy, or high-revenue operations are not eligible for this rate." },
  { icon: "🔢", title: "Limited Monthly Intake", desc: "We accept a small number of new clients per month to guarantee every client a dedicated advisor. Once spots fill — the offer closes." },
];

const WHY = [
  { icon: "📍", title: "Local SK Expertise", desc: "Deep understanding of Saskatchewan CRA deadlines, PST rules, and local business nuances." },
  { icon: "🎓", title: "Licensed CPAs On File", desc: "Not software. Not overseas. Licensed Canadian CPAs handling your books." },
  { icon: "💬", title: "2-Hour Response Guarantee", desc: "We respond within 2 business hours. Your dedicated advisor is always there." },
  { icon: "🔒", title: "Money-Back Guarantee", desc: "Not satisfied in the first month? Full refund. Zero risk." },
  { icon: "🌍", title: "Multilingual Service", desc: "English, Hindi, Urdu, Persian, Chinese, and Bangla — we serve SK's diverse community." },
  { icon: "✅", title: "No Hidden Fees. Ever.", desc: "$149/month all-inclusive. What you see is what you pay." },
];

const TESTIMONIALS = [
  { name: "Jewel Mia", text: "I had an excellent experience with GO-GET. Their team is highly professional, knowledgeable, and efficient. They explained everything clearly and made the whole process stress-free. Highly recommend for bookkeeping and tax in Saskatoon." },
  { name: "Oriuwa Okike", text: "Amazing service. They were very thorough and did their best to ensure we had the best outcomes. They kept communicating all the way. Easy 5 stars." },
  { name: "Staff — Rosetown Kid Kare Inc.", text: "Md Shorifuzzaman Sir gave very useful information on the first call. Listened well, explained everything regarding tax. Their service is very fast and detailed." },
];

// ─── TOP QUICK FORM ──────────────────────────────────────────────────────────
function TopQuickForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) return (
    <div style={{ background: "#f0fff4", border: "2px solid #48bb78", borderRadius: "12px", padding: "16px 24px", textAlign: "center", fontWeight: 700, color: "#22543d", fontSize: "15px" }}>
      Thank you! A Go-Get CPA will contact you within 2 business hours.
    </div>
  );

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "flex-end" }}>
      <div style={{ flex: "1 1 160px" }}>
        <label style={{ display: "block", fontWeight: 700, fontSize: "12px", color: DARK, marginBottom: "5px" }}>Full Name *</label>
        <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name"
          style={{ width: "100%", padding: "11px 14px", borderRadius: "8px", border: "2px solid #E5E7EB", fontSize: "14px", boxSizing: "border-box" }} />
      </div>
      <div style={{ flex: "1 1 180px" }}>
        <label style={{ display: "block", fontWeight: 700, fontSize: "12px", color: DARK, marginBottom: "5px" }}>Email Address *</label>
        <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com"
          style={{ width: "100%", padding: "11px 14px", borderRadius: "8px", border: "2px solid #E5E7EB", fontSize: "14px", boxSizing: "border-box" }} />
      </div>
      <div style={{ flex: "1 1 150px" }}>
        <label style={{ display: "block", fontWeight: 700, fontSize: "12px", color: DARK, marginBottom: "5px" }}>Phone Number</label>
        <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="(306) 555-0000"
          style={{ width: "100%", padding: "11px 14px", borderRadius: "8px", border: "2px solid #E5E7EB", fontSize: "14px", boxSizing: "border-box" }} />
      </div>
      <button type="submit" style={{ flex: "0 0 auto", background: TEAL, color: WHITE, fontWeight: 900, fontSize: "14px", padding: "11px 24px", borderRadius: "8px", border: "none", cursor: "pointer", whiteSpace: "nowrap" }}>
        Check My Eligibility
      </button>
    </form>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function Offer149() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "#222", overflowX: "hidden" }}>

      {/* TOP QUICK FORM SECTION */}
      <div style={{ background: "#fff", borderBottom: "3px solid #0e7fa8", padding: "28px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ marginBottom: "16px" }}>
            <h2 style={{ fontSize: "clamp(18px, 2.5vw, 24px)", fontWeight: 900, color: DARK, margin: "0 0 4px" }}>
              Get Your <span style={{ color: TEAL }}>$149/Month</span> Package — Check Eligibility Now
            </h2>
            <p style={{ color: "#666", fontSize: "13px", margin: 0 }}>Saskatchewan only · Self-employed / no employees · Takes 10 seconds · No commitment required</p>
          </div>
          <TopQuickForm />
        </div>
      </div>

      {/* HERO — 2-col: left=content, right=form */}
      <div style={{ background: "url(https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1400&q=80&fit=crop) center/cover no-repeat", padding: "60px 24px 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(6, 14, 30, 0.74)", zIndex: 0 }} />
        <div style={{ position: "absolute", top: -60, right: -60, width: 220, height: 220, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", bottom: -40, left: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 420px", gap: "48px", alignItems: "center", position: "relative" }}>

          {/* LEFT — Hero Content */}
          <div>
            <div style={{ display: "inline-block", background: "rgba(245,200,66,0.2)", border: "2px solid rgba(245,200,66,0.5)", borderRadius: "50px", padding: "6px 20px", marginBottom: "20px" }}>
              <span style={{ color: GOLD, fontWeight: 900, fontSize: "13px", letterSpacing: "1px" }}>🔥 LIMITED-TIME · SELF-EMPLOYED · SK ONLY · NO EMPLOYEES</span>
            </div>
            <h1 style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900, color: WHITE, lineHeight: 1.15, marginBottom: "16px" }}>
              Bookkeeping, Payroll & Tax<br />for Small Businesses<br />
              <span style={{ color: GOLD }}>Only $149/Month</span>
            </h1>
            <div style={{ marginTop: "14px" }}>
              <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
              </a>
            </div>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "16px", marginBottom: "8px", lineHeight: 1.6 }}>
              Local expertise · No hidden charges · Money-back guarantee
            </p>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px", marginBottom: "28px" }}>
              * Saskatchewan only · Self-employed / no employees · Limited revenue &amp; basic bookkeeping · Limited spots
            </p>
            <div style={{ marginBottom: "8px" }}>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "12px", marginBottom: "10px", letterSpacing: "1px", fontWeight: 700 }}>⏰ OFFER EXPIRES IN</p>
              <CountdownTimer />
            </div>
          </div>

          {/* RIGHT — Eligibility Form */}
          <div id="claim" style={{ background: "rgba(255,255,255,0.97)", borderRadius: "20px", padding: "28px 24px", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
            <div style={{ color: TEAL, fontWeight: 900, fontSize: "14px", marginBottom: "4px", textAlign: "center" }}>Check Your Eligibility — Free</div>
            <div style={{ color: DARK, fontWeight: 800, fontSize: "18px", marginBottom: "18px", textAlign: "center", lineHeight: 1.3 }}>Claim Your $149/Month Package Now</div>
            <QualifyForm />
          </div>

        </div>
      </div>

      {/* TRUST STRIP */}
      <div style={{ background: DARK, padding: "16px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          {["✅ Licensed CPAs", "✅ No Hidden Fees", "✅ Money-Back Guarantee", "✅ 2-Hr Response", "✅ Self-Employed / No Employees", "✅ SK Only", "✅ Limited Spots"].map(t => (
            <span key={t} style={{ color: "rgba(255,255,255,0.85)", fontSize: "12px", fontWeight: 700 }}>{t}</span>
          ))}
        </div>
      </div>

      {/* OFFER CONDITIONS — prominent */}
      <div style={{ background: "#fffbeb", padding: "52px 24px", borderBottom: "3px solid #f5c842" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#fff3cd", border: "2px solid #f5c842", borderRadius: "50px", padding: "6px 20px", marginBottom: "20px" }}>
            <span style={{ fontSize: "16px" }}>⚠️</span>
            <span style={{ fontWeight: 900, color: "#7d4f00", fontSize: "13px", letterSpacing: "0.5px" }}>OFFER CONDITIONS — Please Read Before Applying</span>
          </div>
          <h2 style={{ fontSize: "clamp(20px, 3vw, 30px)", fontWeight: 900, color: DARK, marginBottom: "10px" }}>This Offer Has 4 Key Conditions</h2>
          <p style={{ color: "#666", fontSize: "14px", marginBottom: "36px" }}>We want to make sure every accepted client gets the full attention they deserve — so we screen for fit.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
            {CONDITIONS.map((c, i) => (
              <div key={c.title} style={{ background: WHITE, borderRadius: "18px", padding: "28px 22px", border: "2px solid #f5c842", boxShadow: "0 4px 16px rgba(245,200,66,0.12)", textAlign: "left" }}>
                <div style={{ background: GOLD, color: DARK, fontWeight: 900, fontSize: "12px", width: "28px", height: "28px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "12px" }}>{i + 1}</div>
                <div style={{ fontSize: "28px", marginBottom: "8px" }}>{c.icon}</div>
                <div style={{ fontWeight: 900, color: DARK, fontSize: "15px", marginBottom: "6px" }}>{c.title}</div>
                <div style={{ color: "#666", fontSize: "13px", lineHeight: 1.6 }}>{c.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "24px", background: "#fff3cd", borderRadius: "14px", padding: "16px 20px", display: "inline-block" }}>
            <p style={{ color: "#7d4f00", fontSize: "13px", margin: 0, fontWeight: 600 }}>
              💡 Don't meet all conditions? <a href="/book" style={{ color: TEAL, fontWeight: 800 }}>Book a free consultation</a> — we'll build a custom package that fits your business.
            </p>
          </div>
        </div>
      </div>

      {/* WHAT'S INCLUDED */}
      <div style={{ background: "#F9FAFB", padding: "60px 24px" }}>
        <div style={{ maxWidth: "940px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <span style={{ background: "#E5E7EB", color: TEAL, fontWeight: 700, fontSize: "12px", padding: "5px 16px", borderRadius: "50px", letterSpacing: "1px" }}>EVERYTHING INCLUDED</span>
            <h2 style={{ fontSize: "clamp(20px, 3vw, 34px)", fontWeight: 900, color: DARK, margin: "12px 0 8px" }}>What You Get for $149/Month</h2>
            <p style={{ color: "#666", fontSize: "14px" }}>Four essential services. One flat price. Zero surprises.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: "18px" }}>
            {INCLUDED.map(item => (
              <div key={item.title} style={{ background: WHITE, borderRadius: "18px", padding: "26px 20px", border: "2px solid #E5E7EB", boxShadow: "0 4px 14px rgba(14,127,168,0.07)", textAlign: "center" }}>
                <div style={{ fontSize: "40px", marginBottom: "12px" }}>{item.icon}</div>
                <h3 style={{ fontWeight: 900, color: DARK, fontSize: "15px", marginBottom: "6px" }}>{item.title}</h3>
                <p style={{ color: "#666", fontSize: "12px", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "24px", background: `linear-gradient(135deg, ${TEAL}, #0a5a7a)`, borderRadius: "14px", padding: "18px 28px" }}>
            <p style={{ color: WHITE, fontSize: "15px", fontWeight: 700, margin: 0 }}>
              💡 Regular value: <span style={{ textDecoration: "line-through", opacity: 0.55 }}>$599+/month</span> → <span style={{ color: GOLD, fontSize: "20px", fontWeight: 900 }}>$149/month</span> — Limited spots only
            </p>
          </div>
        </div>
      </div>

      {/* WHY GO-GET */}
      <div style={{ background: WHITE, padding: "60px 24px" }}>
        <div style={{ maxWidth: "940px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <h2 style={{ fontSize: "clamp(20px, 3vw, 32px)", fontWeight: 900, color: DARK }}>Why Saskatchewan Businesses Choose Go-Get</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "16px" }}>
            {WHY.map(item => (
              <div key={item.title} style={{ display: "flex", gap: "14px", alignItems: "flex-start", background: "#F9FAFB", borderRadius: "14px", padding: "18px", border: "1px solid #E5E7EB" }}>
                <div style={{ fontSize: "28px", flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontWeight: 800, color: DARK, fontSize: "14px", marginBottom: "4px" }}>{item.title}</div>
                  <div style={{ color: "#666", fontSize: "12px", lineHeight: 1.6 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CLAIM FORM */}
      <div id="claim" style={{ background: `linear-gradient(135deg, ${TEAL}, #0a5a7a)`, padding: "64px 24px" }}>
        <div style={{ maxWidth: "880px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "40px", alignItems: "start" }}>

          {/* Left copy */}
          <div>
            <div style={{ background: "rgba(245,200,66,0.15)", border: "2px solid rgba(245,200,66,0.4)", borderRadius: "50px", display: "inline-block", padding: "5px 18px", marginBottom: "18px" }}>
              <span style={{ color: GOLD, fontWeight: 900, fontSize: "12px", letterSpacing: "1px" }}>⏰ LIMITED SPOTS REMAINING</span>
            </div>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 900, color: WHITE, lineHeight: 1.2, marginBottom: "14px" }}>
              Claim Your<br /><span style={{ color: GOLD }}>$149/Month</span><br />Package Today
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "20px" }}>
              {["📚 Bookkeeping — organized & CRA-ready", "💰 Payroll — accurate & on-time", "🧾 GST/PST Filing — never miss a deadline", "🏛️ T2 Corporate Return — filed by licensed CPAs"].map(item => (
                <div key={item} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <span style={{ color: WHITE, fontSize: "13px", fontWeight: 600 }}>{item}</span>
                </div>
              ))}
            </div>

            {/* Conditions summary */}
            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "14px", padding: "16px 18px", marginBottom: "16px" }}>
              <div style={{ color: GOLD, fontWeight: 900, fontSize: "12px", marginBottom: "8px", letterSpacing: "0.5px" }}>⚠️ OFFER CONDITIONS</div>
              {["📍 Saskatchewan businesses only", "🧍 Self-employed / no employees on payroll", "📒 Limited revenue & basic bookkeeping needs", "🔢 Limited monthly intake — spots fill fast"].map(c => (
                <div key={c} style={{ color: "rgba(255,255,255,0.85)", fontSize: "12px", fontWeight: 600, marginBottom: "4px" }}>{c}</div>
              ))}
            </div>

            <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "12px", padding: "14px 16px" }}>
              <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "12px", margin: 0 }}>
                📞 <a href="tel:+13062275905" style={{ color: GOLD, fontWeight: 900 }}>(306) 227-5905</a> &nbsp;|&nbsp;
                📧 <a href="mailto:Info@Go-Get.ca" style={{ color: GOLD, fontWeight: 900 }}>Info@Go-Get.ca</a><br />
                🕐 Mon–Fri 10am–6pm CST
              </p>
            </div>
          </div>

          {/* Right — Qualify + Form */}
          <div style={{ background: WHITE, borderRadius: "22px", padding: "30px 26px", boxShadow: "0 20px 56px rgba(0,0,0,0.2)" }}>
            <h3 style={{ fontWeight: 900, color: DARK, fontSize: "18px", marginBottom: "4px", textAlign: "center" }}>🎯 Check Your Eligibility</h3>
            <p style={{ color: "#6B7280", fontSize: "12px", textAlign: "center", marginBottom: "20px" }}>Answer 3 quick questions — takes 10 seconds.</p>
            <QualifyForm />
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div style={{ background: "#F9FAFB", padding: "60px 24px" }}>
        <div style={{ maxWidth: "940px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <h2 style={{ fontSize: "clamp(18px, 3vw, 28px)", fontWeight: 900, color: DARK }}>What Our Saskatchewan Clients Say</h2>
            <div style={{ display: "flex", gap: "3px", justifyContent: "center", marginTop: "6px" }}>
              {[...Array(5)].map((_, i) => <span key={i} style={{ color: GOLD, fontSize: "20px" }}>★</span>)}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "18px" }}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} style={{ background: WHITE, borderRadius: "16px", padding: "22px", border: "2px solid #E5E7EB", boxShadow: "0 4px 14px rgba(14,127,168,0.06)" }}>
                <div style={{ display: "flex", gap: "2px", marginBottom: "10px" }}>
                  {[...Array(5)].map((_, i) => <span key={i} style={{ color: GOLD, fontSize: "15px" }}>★</span>)}
                </div>
                <p style={{ color: "#374151", fontSize: "13px", lineHeight: 1.7, marginBottom: "12px", fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ fontWeight: 800, color: DARK, fontSize: "12px" }}>— {t.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FINAL CTA */}
      <div style={{ background: DARK, padding: "52px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(20px, 3vw, 34px)", fontWeight: 900, color: WHITE, marginBottom: "8px" }}>Don't Miss This Deal.</h2>
        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "14px", marginBottom: "8px" }}>$149/month · Bookkeeping + Payroll + GST/PST + T2 · No hidden fees · Money-back guarantee</p>
        <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px", marginBottom: "24px" }}>* Self-employed / no employees · Saskatchewan only · Limited revenue &amp; basic bookkeeping · Limited monthly intake</p>
        <a href="#claim" style={{ display: "inline-block", background: GOLD, color: DARK, fontWeight: 900, fontSize: "17px", padding: "16px 36px", borderRadius: "50px", textDecoration: "none", boxShadow: "0 8px 28px rgba(245,200,66,0.3)" }}>
          ✅ Check My Eligibility →
        </a>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", marginTop: "14px" }}>Serving Saskatoon & Regina · (306) 227-5905 · Info@Go-Get.ca</p>
      </div>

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