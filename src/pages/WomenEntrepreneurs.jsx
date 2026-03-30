import React from 'react';
import { useState } from "react";
import { Lead } from "@/api/entities";

const NAV = "#1a73b5";
const GOLD = "#f5c842";
const DARK = "#0d2137";

export default function WomenEntrepreneurs() {
  React.useEffect(() => {
    document.title = "Bookkeeping & Accounting for Women Entrepreneurs in Saskatchewan | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Financial services tailored for women-owned businesses in Saskatchewan. Bookkeeping, payroll, incorporation, and tax — supporting your entrepreneurial journey.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Bookkeeping & Accounting for Women Entrepreneurs in Saskatchewan | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Financial services tailored for women-owned businesses in Saskatchewan. Bookkeeping, payroll, incorporation, and tax — supporting your entrepreneurial journey.";
  }, []);

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const painPoints = [
    { icon: "💼", title: "You're Doing Everything Yourself", desc: "Running the business, managing clients, handling admin — AND trying to figure out taxes? You shouldn't have to do it alone. We take the financial side completely off your plate." },
    { icon: "📊", title: "Confusing Tax Rules for Self-Employed Women", desc: "Home office deductions, business-use-of-vehicle, child care expenses, GST registration thresholds — the rules are complex. We make sure you're claiming everything you're entitled to." },
    { icon: "🤝", title: "You Need a Trusted Advisor, Not Just a Number-Cruncher", desc: "Many women entrepreneurs tell us they felt judged or dismissed by their previous accountant. At GO-GET, you get a relationship — same advisor, real communication, zero judgment." },
    { icon: "🚀", title: "Ready to Incorporate? We'll Guide You", desc: "When it's time to take your business to the next level — incorporating, opening a business bank account, registering for GST — we walk you through every step, in plain language." },
    { icon: "💰", title: "Flat-Rate Pricing That Makes Sense", desc: "No surprise invoices. No billable-hour anxiety. You know exactly what you pay before we start. Budgeting for your bookkeeper should be as predictable as any other business expense." },
    { icon: "🌍", title: "A Team That Looks Like Saskatchewan", desc: "Our multilingual team includes women advisors who understand the real-world pressures you face — whether you're a new Canadian, a mom running a home business, or a growing retailer." },
  ];

  const faqs = [
    { q: "I just started my business — do I need a bookkeeper yet?", a: "Yes — and the earlier the better. Starting with clean books from day one saves you hundreds of hours and thousands of dollars later. We have starter packages designed specifically for new self-employed women." },
    { q: "Can you help me figure out if I should incorporate?", a: "Absolutely. We run a side-by-side analysis of your current structure vs. incorporation, factoring in your income, expenses, and growth goals. No pressure — just clear numbers so you can decide." },
    { q: "I work from home. What can I deduct?", a: "Home office space, internet, phone, vehicle use, professional development, supplies, and more — if it's used to earn income, there's likely a deduction. We find every legitimate deduction so you keep more of what you earn." },
    { q: "Do you work with women in all types of businesses?", a: "Yes — we work with women in retail, beauty, consulting, coaching, health & wellness, childcare, construction, trades support, food businesses, and more. If you're in Saskatchewan, we've likely worked with someone in your field." },
    { q: "What if I'm behind on my taxes?", a: "No judgment — it's more common than you think. We handle catch-up bookkeeping and filing with care and confidentiality. The sooner you address it, the better — we'll help you get caught up and back on track." },
    { q: "Do you have women advisors on your team?", a: "Yes. Our team includes women bookkeepers, administrators, and client experience professionals who are here to make you feel comfortable and supported every step of the way." },
  ];

  const services = [
    { icon: "📚", title: "Monthly Bookkeeping", desc: "Clean, accurate books every month — bank feeds, receipts, reconciliations, and financial reports." },
    { icon: "💼", title: "Payroll for Your Team", desc: "Whether you have 1 employee or 10, we handle payroll, T4s, ROEs, and CRA remittances — on time, every time." },
    { icon: "📋", title: "Tax Returns (T1 & T2)", desc: "Personal and corporate returns filed by CPAs. Every deduction found. Zero stress." },
    { icon: "🏢", title: "Business Incorporation", desc: "Ready to incorporate? We handle the full process — articles, CRA accounts, minute books — and explain every step." },
    { icon: "📊", title: "GST/PST Filing", desc: "We register you, track your GST, and file on time — monthly, quarterly, or annually." },
    { icon: "🎯", title: "vCFO Strategic Planning", desc: "When you're ready to grow, our vCFO service gives you a strategic financial partner — without hiring a full-time CFO." },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await Lead.create({ ...form, source: "Women Entrepreneurs Page", status: "New" });
      setSent(true);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: "#0D2137" }}>
      {/* TOP BAR */}
      <div style={{ background: "linear-gradient(90deg, #1a73b5, #17a2b8)", padding: "10px 0", textAlign: "center" }}>
        <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>
          📞 +1 (306) 227-5905 &nbsp;|&nbsp;
          <a href="/" style={{ color: "#F5C842", textDecoration: "none", fontWeight: 700 }}>← Back to Home</a>
        </span>
      </div>

      {/* $149 Promo Banner */}
      

      {/* HERO */}
      <section style={{ background: "url(https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1400&q=80&fit=crop) center/cover no-repeat", padding: "80px 24px 70px", textAlign: "center" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 35, 0.68)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "820px", margin: "0 auto" }}>
          
          <div style={{ background: "rgba(245,200,66,0.15)", display: "inline-block", borderRadius: "50px", padding: "6px 18px", marginBottom: "20px" }}>
            <span style={{ color: "#F5C842", fontSize: "12px", fontWeight: 700 }}>BUILT FOR SK WOMEN · JUDGMENT-FREE · YOUR LANGUAGE</span>
          </div>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900, color: "#fff", lineHeight: 1.2, marginBottom: "18px" }}>
            Financial Services Built for Women Entrepreneurs in Saskatchewan
          </h1>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "18px", maxWidth: "680px", margin: "0 auto 32px", lineHeight: 1.7 }}>
            You built your business with courage and hard work. We handle the numbers — so you can focus on growth, family, and everything that matters.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contact" style={{ background: GOLD, color: DARK, fontWeight: 900, fontSize: "16px", padding: "16px 36px", borderRadius: "10px", textDecoration: "none", boxShadow: "0 6px 20px rgba(245,200,66,0.4)" }}>
              Book Free Consultation →
            </a>
            <a href="/pricing" style={{ background: "rgba(255,255,255,0.12)", border: "2px solid rgba(255,255,255,0.3)", color: "#fff", fontWeight: 700, fontSize: "15px", padding: "16px 28px", borderRadius: "10px", textDecoration: "none" }}>
              View Pricing
            </a>
          </div>
              <div style={{ marginTop: "8px" }}>
                <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                  <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
                </a>
              </div>
          <div style={{ display: "flex", gap: "28px", justifyContent: "center", marginTop: "40px", flexWrap: "wrap" }}>
            {[["500+", "SK Clients Served"], ["4.9★", "Google Reviews"], ["Multilingual", "Team"], ["2 Offices", "SK-Wide"]].map(([v, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ color: GOLD, fontWeight: 900, fontSize: "24px" }}>{v}</div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "12px", marginTop: "2px" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      
      </div></section>

      {/* PAIN POINTS */}
      <section style={{ padding: "80px 24px", background: "linear-gradient(135deg, #f8f0ff, #EFF6FF)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <span style={{ background: "#f3e8ff", color: "#7b2d8b", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>WE UNDERSTAND YOUR CHALLENGES</span>
            <h2 style={{ fontSize: "clamp(24px, 3.5vw, 40px)", fontWeight: 900, color: DARK, marginTop: "14px" }}>You Deserve a Financial Partner Who Gets It</h2>
            <p style={{ color: "#666", fontSize: "16px", maxWidth: "580px", margin: "12px auto 0" }}>From sole proprietors to growing corporations — we've seen it all, and we're here for all of it.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
            {painPoints.map((p) => (
              <div key={p.title} style={{ background: "#fff", borderRadius: "16px", padding: "28px 24px", boxShadow: "0 2px 16px rgba(0,0,0,0.06)", borderLeft: "4px solid #7b2d8b" }}>
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>{p.icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: "17px", color: DARK, marginBottom: "10px" }}>{p.title}</h3>
                <p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "80px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ background: "#E5E7EB", color: NAV, padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>COMPLETE FINANCIAL SUPPORT</span>
            <h2 style={{ fontSize: "clamp(24px, 3.5vw, 40px)", fontWeight: 900, color: DARK, marginTop: "14px" }}>Everything Your Business Needs — Under One Roof</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "22px" }}>
            {services.map((s) => (
              <div key={s.title} style={{ background: "linear-gradient(135deg, #fdf8ff, #EFF6FF)", borderRadius: "16px", padding: "28px 24px", border: "1px solid #e8d5f5" }}>
                <div style={{ fontSize: "30px", marginBottom: "12px" }}>{s.icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: "17px", color: DARK, marginBottom: "8px" }}>{s.title}</h3>
                <p style={{ color: "#666", fontSize: "14px", lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "36px" }}>
            <a href="/services" style={{ display: "inline-block", background: "linear-gradient(135deg, #7b2d8b, #a855b5)", color: "#fff", padding: "14px 36px", borderRadius: "10px", fontWeight: 800, fontSize: "15px", textDecoration: "none" }}>View All Services →</a>
          </div>
        </div>
      </section>

      {/* $149 PROMO */}
      <section style={{ padding: "60px 24px", background: "linear-gradient(135deg, #0d2137, #1a3a5c)" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ background: "linear-gradient(135deg, #0e7fa8, #0a5a7a)", border: "3px solid #f5c842", borderRadius: "20px", padding: "32px 40px", boxShadow: "0 0 40px rgba(245,200,66,0.3)", cursor: "pointer" }}
            onClick={() => window.location.href = "/offer149"}>
            <div style={{ color: GOLD, fontWeight: 900, fontSize: "13px", letterSpacing: "2px", marginBottom: "12px" }}>🔥 LIMITED-TIME OFFER FOR SK WOMEN ENTREPRENEURS</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ background: GOLD, borderRadius: "16px", padding: "16px 24px", textAlign: "center" }}>
                <div style={{ color: DARK, fontWeight: 900, fontSize: "40px", lineHeight: 1 }}>$149</div>
                <div style={{ color: DARK, fontWeight: 700, fontSize: "12px", letterSpacing: "1px" }}>/MONTH</div>
              </div>
              <div style={{ textAlign: "left" }}>
                <div style={{ color: "#fff", fontWeight: 900, fontSize: "22px", lineHeight: 1.3, marginBottom: "8px" }}>Bookkeeping + Payroll + GST/PST + T2</div>
                <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "14px", marginBottom: "16px" }}>Self-employed · No employees · SK only · Conditions apply</div>
                <span style={{ background: GOLD, color: DARK, fontWeight: 900, fontSize: "14px", padding: "10px 24px", borderRadius: "50px" }}>Claim This Offer Now →</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "80px 24px", background: "#f8f0ff" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ background: "#f3e8ff", color: "#7b2d8b", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>COMMON QUESTIONS</span>
            <h2 style={{ fontSize: "clamp(24px, 3.5vw, 38px)", fontWeight: 900, color: DARK, marginTop: "14px" }}>Questions Women Ask Us</h2>
          </div>
          {faqs.map((f, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: "14px", marginBottom: "12px", overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
              <div onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{ padding: "20px 24px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 700, fontSize: "15px", color: DARK }}>
                <span>{f.q}</span>
                <span style={{ color: "#7b2d8b", fontWeight: 900, fontSize: "18px", flexShrink: 0, marginLeft: "12px" }}>{openFaq === i ? "−" : "+"}</span>
              </div>
              {openFaq === i && (
                <div style={{ padding: "0 24px 20px", color: "#6B7280", fontSize: "14px", lineHeight: 1.75, borderTop: "1px solid #f3e8ff" }}>{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact" style={{ padding: "80px 24px", background: "linear-gradient(135deg, #0d2137, #1a3a5c)" }}>
        <div style={{ maxWidth: "620px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ background: "rgba(245,200,66,0.15)", color: GOLD, padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>FREE CONSULTATION — NO OBLIGATION</span>
          <h2 style={{ fontSize: "clamp(24px, 3.5vw, 38px)", fontWeight: 900, color: "#fff", marginTop: "14px", marginBottom: "8px" }}>Ready to Take the Financial Stress Off Your Plate?</h2>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "15px", marginBottom: "36px" }}>Book your free 15-minute call. No pressure, no jargon — just honest advice.</p>
          {sent ? (
            <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "16px", padding: "40px", border: "1px solid rgba(255,255,255,0.15)" }}>
              
              <div style={{ color: "#fff", fontWeight: 800, fontSize: "20px", marginBottom: "8px" }}>We'll be in touch shortly!</div>
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "14px" }}>Expect a call or email within 1 business day.</div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ background: "rgba(255,255,255,0.06)", borderRadius: "20px", padding: "36px 32px", border: "1px solid rgba(255,255,255,0.12)", textAlign: "left" }}>
              {[
                { label: "Your Name *", key: "name", type: "text", placeholder: "Jane Smith", required: true },
                { label: "Email Address *", key: "email", type: "email", placeholder: "jane@yourbusiness.ca", required: true },
                { label: "Phone Number *", key: "phone", type: "tel", placeholder: "(306) 000-0000", required: true },
              ].map(({ label, key, type, placeholder, required }) => (
                <div key={key} style={{ marginBottom: "18px" }}>
                  <label style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>{label}</label>
                  <input
                    type={type} placeholder={placeholder} required={required}
                    value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                    style={{ width: "100%", padding: "12px 16px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "14px", boxSizing: "border-box", outline: "none" }}
                  />
                </div>
              ))}
              <div style={{ marginBottom: "24px" }}>
                <label style={{ display: "block", color: "rgba(255,255,255,0.7)", fontSize: "13px", fontWeight: 600, marginBottom: "6px" }}>Tell us about your business (optional)</label>
                <textarea
                  rows={3} placeholder="e.g. I run a small retail shop in Saskatoon and need help with monthly bookkeeping..."
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  style={{ width: "100%", padding: "12px 16px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: "14px", boxSizing: "border-box", resize: "vertical", outline: "none" }}
                />
              </div>
              <button type="submit" style={{ width: "100%", background: `linear-gradient(135deg, ${GOLD}, #e6b800)`, color: DARK, fontWeight: 900, fontSize: "16px", padding: "16px", borderRadius: "10px", border: "none", cursor: "pointer", boxShadow: "0 6px 20px rgba(245,200,66,0.35)" }}>
                Book My Free Consultation →
              </button>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", textAlign: "center", marginTop: "14px" }}>
                📞 Or call us directly: +1 (306) 227-5905
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
