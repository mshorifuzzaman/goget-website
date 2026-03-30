import React, { useEffect } from 'react';
import { useState } from "react";

const TEAM = [
  { name: "Md. Shorifuzzaman", role: "Business Analyst & Corporate Tax Consultant", langs: "English, Bangla, Hindi, Urdu", img: "https://go-get.ca/wp-content/uploads/2023/12/shorif.jpeg", bio: "With years of experience in Canadian tax and business advisory, Shorifuzzaman co-founded Go-Get Inc. with one mission: make professional financial services accessible to every Saskatchewan business owner — newcomer, Indigenous, or established.", emoji: "👨‍💼" },
  { name: "Al Safayat", role: "Client Experience Manager", langs: "English, Bangla, Persian", img: "https://go-get.ca/wp-content/uploads/2023/12/al-safayat.jpeg", bio: "Al Safayat is the go-to person for client relationships at Go-Get. He ensures every client feels supported, heard, and well-served — from onboarding through to year-end. Known for his warmth and responsiveness.", emoji: "🤝" },
  { name: "Atiqul Islam", role: "CPA — Saskatchewan & Alberta (Associated)", langs: "English, Bangla", img: "https://base44.app/api/apps/69be4f7ff29f9cdbb88fd48b/files/mp/public/69be4f7ff29f9cdbb88fd48b/b7d9ed024_atiqul.png", bio: "Atiqul is a Chartered Professional Accountant licensed in both Saskatchewan and Alberta. His cross-provincial expertise is invaluable for clients operating across borders — covering corporate tax strategy, CRA compliance, and financial planning.", emoji: "🎓" },
  { name: "Hui (Vicky) Xiao", role: "Chartered Professional Accountant (CPA)", langs: "English, Chinese (中文)", img: "https://base44.app/api/apps/69be4f7ff29f9cdbb88fd48b/files/mp/public/69be4f7ff29f9cdbb88fd48b/5fedd2e37_vicky.png", bio: "Vicky brings rigorous CPA expertise to Go-Get's Chinese-speaking and broader corporate clients. Her precision and bilingual capabilities make complex tax and financial matters straightforward for clients who prefer to work in Mandarin.", emoji: "📊" },
  { name: "Tinni", role: "Administrator", langs: "English, Bangla", img: "https://base44.app/api/apps/69be4f7ff29f9cdbb88fd48b/files/mp/public/69be4f7ff29f9cdbb88fd48b/35f64bb22_rumnaz.png", bio: "Rumnaz keeps the Go-Get office running seamlessly behind the scenes. From managing client records and scheduling to coordinating between team members, she ensures every client interaction starts on the right foot.", emoji: "\U0001f5c2\ufe0f" },
  { name: "Opeyemi Oluwafemi", role: "CA, CPA", langs: "English, French", img: "https://base44.app/api/apps/69be4f7ff29f9cdbb88fd48b/files/mp/public/69be4f7ff29f9cdbb88fd48b/dec5827a0_opeyemi.png", bio: "Opeyemi is a Chartered Accountant and CPA who brings international financial expertise to Go-Get. With a sharp eye for corporate compliance and tax strategy, he strengthens the firm's capacity to serve a growing and diverse Saskatchewan client base.", emoji: "\U0001f4bc" },
  { name: "Ahmad Al Daouk", role: "General Manager", langs: "English, Arabic", img: "https://go-get.ca/wp-content/uploads/2023/12/ahmad.jpeg", bio: "Ahmad oversees operations at Go-Get, ensuring every client receives consistent, professional service. His management background and multilingual skills keep the team running smoothly across both Saskatchewan offices.", emoji: "🏢" },
];

const VALUES = [
  { icon: "🤝", title: "Relationships First", desc: "We're not a tax machine. We're your financial partner. Every client gets a dedicated advisor who knows their story." },
  { icon: "💡", title: "Clarity Over Complexity", desc: "Financial jargon serves nobody. We explain everything in plain language so you always understand your own numbers." },
  { icon: "📍", title: "Community Rooted", desc: "We live and work in Saskatchewan. Our success is tied to the success of the businesses and families we serve here." },
  { icon: "🌍", title: "Inclusive by Design", desc: "We serve clients in English, Hindi, Urdu, Persian, Chinese, and Bangla. From newcomers to Indigenous entrepreneurs — professional financial services should be available to everyone, in their own language." },
  { icon: "✅", title: "Accuracy Always", desc: "One wrong number on a T2 can cost thousands. We triple-check everything and stand behind our work with CRA audit representation." },
  { icon: "🚀", title: "Proactive, Not Reactive", desc: "We don't just file your taxes. We plan ahead, flag opportunities, and help you make smarter decisions year-round." },
];

export default function About() {
  React.useEffect(() => {
    document.title = "About Go-Get | Saskatchewan Bookkeeping & Tax Experts";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Meet the Go-Get team — Saskatchewan's trusted bookkeeping and accounting firm serving Saskatoon and Regina since 2021. Multilingual, local, and client-focused.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "About Go-Get | Saskatchewan Bookkeeping & Tax Experts";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Meet the Go-Get team — Saskatchewan's trusted bookkeeping and accounting firm serving Saskatoon and Regina since 2021. Multilingual, local, and client-focused.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "About Go-Get Consulting | Bookkeeping Experts";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Meet Go-Get Consulting. We are dedicated bookkeeping and tax pros committed to helping small businesses.";
  }, []);

  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: "#0D2137" }}>
      <div style={{ background: "linear-gradient(90deg, #1a73b5, #17a2b8)", padding: "10px 0", textAlign: "center" }}>
        <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>
          📞 +1 (306) 227-5905 &nbsp;|&nbsp;
          <a href="/" style={{ color: "#F5C842", textDecoration: "none", fontWeight: 700 }}>← Back to Home</a>
        </span>
      </div>
      {/* $149 Promo Banner */}
      


      {/* HERO */}
      <section style={{ background: "url(https://media.base44.com/images/public/69c38c196a6014df3dfd524f/18cfed5b8_4FullTeam.jpg) center/cover no-repeat", padding: "80px 24px 70px", textAlign: "center" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 38, 0.60)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <span style={{ background: "rgba(245,200,66,0.15)", color: "#F5C842", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>ABOUT GO-GET INC.</span>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginTop: "16px", marginBottom: "18px" }}>
            Locally Owned. Community Built.<br />Saskatchewan Proud.
          </h1>
          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "18px", lineHeight: 1.7, maxWidth: "640px", margin: "0 auto" }}>
            Go-Get Inc. is a Saskatoon-based bookkeeping and tax firm with a simple mission: help every Saskatchewan business owner — newcomer, Indigenous, established — build a financially healthy business.
          </p>
              <div style={{ marginTop: "8px" }}>
                <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                  <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
                </a>
              </div>
        </div>
      
      </div></section>

      {/* Membership Badges */}
      <div style={{ background: "#F9FAFB", padding: "24px", borderBottom: "1px solid #E5E7EB" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", gap: "32px", flexWrap: "wrap" }}>
          <span style={{ fontSize: "12px", color: "#6B7280", fontWeight: 600, letterSpacing: "0.5px" }}>PROUD MEMBER OF:</span>
          <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "10px 22px" }}>
            <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/d8fa081bf_image.png" alt="Saskatoon West Business Association" style={{ height: "38px", width: "auto" }} />
          </div>
          <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "10px 22px" }}>
            <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/bf85836ca_image.png" alt="Saskatchewan Chamber of Commerce" style={{ height: "38px", width: "auto" }} />
          </div>
        </div>
      </div>


      {/* STORY */}
      <section style={{ padding: "80px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "920px", margin: "0 auto", display: "flex", gap: "60px", alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: "280px" }}>
            <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>OUR STORY</span>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 900, color: "#0d2137", marginTop: "16px", marginBottom: "20px" }}>
              Built for Saskatchewan. Built for You.
            </h2>
            <p style={{ color: "#6B7280", fontSize: "16px", lineHeight: 1.8, marginBottom: "16px" }}>
              Go-Get Inc. was founded with a clear observation: Saskatchewan's small business owners — especially newcomers, immigrants, and Indigenous entrepreneurs — were underserved by the financial services industry. Large firms were too expensive. Freelance bookkeepers were too limited. And no one was speaking their language — literally or figuratively.
            </p>
            <p style={{ color: "#6B7280", fontSize: "16px", lineHeight: 1.8, marginBottom: "24px" }}>
              So we built Go-Get: a full-service bookkeeping and tax firm that combines professional expertise with genuine personal relationships. A firm where you get the same advisor every time. Where your questions actually get answered. Where your business is treated like it matters — because it does.
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              {[["500+", "Happy Clients"], ["4.9★", "Google Rating"], ["2", "SK Offices"], ["10+", "Years Experience"]].map(([v, l]) => (
                <div key={l} style={{ background: "#f0f8ff", borderRadius: "12px", padding: "16px 20px", textAlign: "center", minWidth: "90px" }}>
                  <div style={{ fontSize: "24px", fontWeight: 900, color: "#1a73b5" }}>{v}</div>
                  <div style={{ fontSize: "11px", color: "#666" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, minWidth: "280px" }}>
            <div style={{ background: "linear-gradient(135deg, #0d2137, #1a73b5)", borderRadius: "20px", padding: "36px 32px", color: "#fff" }}>
              <h3 style={{ fontSize: "20px", fontWeight: 800, color: "#F5C842", marginBottom: "20px" }}>Who We Serve</h3>
              {["✅ Small & medium businesses across Saskatchewan", "✅ New immigrants and newcomers", "✅ First Nations and Métis business owners", "✅ Independent contractors and freelancers", "✅ Restaurant, retail, salon, and gym owners", "✅ Construction companies and trades", "✅ Care homes and healthcare businesses", "✅ Automotive service businesses"].map(s => (
                <div key={s} style={{ color: "rgba(255,255,255,0.88)", fontSize: "14px", padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>{s}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ padding: "70px 24px", background: "linear-gradient(135deg, #F9FAFB, #EFF6FF)" }}>
        <div style={{ maxWidth: "1050px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>OUR VALUES</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 900, marginTop: "16px", color: "#0d2137" }}>What We Believe In</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
            {VALUES.map(v => (
              <div key={v.title} style={{ background: "#fff", borderRadius: "14px", padding: "26px 22px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", borderTop: "4px solid #1a73b5" }}>
                <div style={{ fontSize: "32px", marginBottom: "12px" }}>{v.icon}</div>
                <h3 style={{ fontSize: "17px", fontWeight: 800, color: "#0d2137", marginBottom: "10px" }}>{v.title}</h3>
                <p style={{ color: "#666", fontSize: "14px", lineHeight: 1.6 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section style={{ padding: "70px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>OUR TEAM</span>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 900, marginTop: "16px", color: "#0d2137" }}>The People Behind Go-Get</h2>
            <p style={{ color: "#666", fontSize: "16px", marginTop: "10px" }}>Real advisors. Real names. Real relationships.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
            {TEAM.map(t => (
              <div key={t.name} style={{ background: "#fff", borderRadius: "20px", border: "2px solid #E5E7EB", boxShadow: "0 4px 20px rgba(26,115,181,0.07)", overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(26,115,181,0.15)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(26,115,181,0.07)"; }}>
                {/* Photo header */}
                <div style={{ background: "linear-gradient(135deg, #0d2137, #1a73b5)", padding: "28px 24px 20px", display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ width: "72px", height: "72px", borderRadius: "50%", overflow: "hidden", border: "3px solid rgba(245,200,66,0.6)", flexShrink: 0, boxShadow: "0 4px 16px rgba(0,0,0,0.3)" }}>
                    {t.img
                      ? <img src={t.img} alt={t.name} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                      : <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", background: "rgba(255,255,255,0.1)" }}>{t.emoji}</div>
                    }
                  </div>
                  <div>
                    <h3 style={{ fontSize: "16px", fontWeight: 900, color: "#fff", marginBottom: "3px", lineHeight: 1.2 }}>{t.name}</h3>
                    <div style={{ color: "#F5C842", fontWeight: 700, fontSize: "12px", lineHeight: 1.3 }}>{t.role}</div>
                  </div>
                </div>
                {/* Body */}
                <div style={{ padding: "18px 22px" }}>
                  <div style={{ background: "#EFF6FF", borderRadius: "50px", padding: "5px 14px", fontSize: "11px", color: "#1a73b5", fontWeight: 700, display: "inline-block", marginBottom: "12px" }}>🌍 {t.langs}</div>
                  <p style={{ color: "#6B7280", fontSize: "13px", lineHeight: 1.7, margin: 0 }}>{t.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGES */}
      <section style={{ padding: "60px 24px", background: "linear-gradient(135deg, #0d2137, #1a3a5c)" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ background: "rgba(245,200,66,0.15)", color: "#F5C842", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>🗣️ WE SPEAK YOUR LANGUAGE</span>
          <h2 style={{ fontSize: "26px", fontWeight: 900, color: "#fff", marginTop: "14px", marginBottom: "10px" }}>Your Finances — In Your Language.</h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "15px", marginBottom: "32px" }}>
            Financial stress is hard enough without a language barrier. Our multilingual team serves Saskatchewan's diverse business community — newcomers, immigrants, and established owners alike.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            {[
              { flag: "🇨🇦", lang: "English", native: "English" },
              { flag: "🇮🇳", lang: "Hindi", native: "हिन्दी" },
              { flag: "🇵🇰", lang: "Urdu", native: "اردو" },
              { flag: "🇮🇷", lang: "Persian", native: "فارسی" },
              { flag: "🇨🇳", lang: "Chinese", native: "中文" },
              { flag: "🇧🇩", lang: "Bangla", native: "বাংলা" },
            ].map(l => (
              <div key={l.lang} style={{ background: "rgba(255,255,255,0.08)", border: "2px solid rgba(245,200,66,0.3)", borderRadius: "16px", padding: "18px 22px", minWidth: "110px", textAlign: "center" }}>
                <div style={{ fontSize: "28px", marginBottom: "6px" }}>{l.flag}</div>
                <div style={{ color: "#F5C842", fontSize: "16px", fontWeight: 900 }}>{l.native}</div>
                <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "11px", marginTop: "2px" }}>{l.lang}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICES */}
      <section style={{ padding: "70px 24px", background: "#0d2137" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "44px" }}>
            <h2 style={{ fontSize: "32px", fontWeight: 900, color: "#F5C842" }}>Two Offices. One Team.</h2>
            <p style={{ color: "rgba(255,255,255,0.75)", marginTop: "10px" }}>Saskatoon and Regina — serving all of Saskatchewan.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px" }}>
            {[
              { city: "Saskatoon", addr: "535 20th St W\nSaskatoon, SK S7M 0X6", phone: "+1 (306) 227-5905", hours: "Mon–Fri: 10am–6pm" },
              { city: "Regina", addr: "2806 Dewdney Ave\nRegina, SK S4T 0X7", phone: "+1 (306) 227-5905", hours: "Mon–Fri: 10am–6pm" },
            ].map(o => (
              <div key={o.city} style={{ background: "rgba(255,255,255,0.07)", borderRadius: "16px", padding: "28px 24px", border: "1px solid rgba(255,255,255,0.12)" }}>
                <div style={{ fontSize: "28px", marginBottom: "12px" }}>📍</div>
                <h3 style={{ fontSize: "20px", fontWeight: 800, color: "#F5C842", marginBottom: "12px" }}>{o.city}</h3>
                <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px", lineHeight: 1.8, whiteSpace: "pre-line", marginBottom: "10px" }}>{o.addr}</div>
                <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>📞 {o.phone}</div>
                <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>🕐 {o.hours}</div>
                <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "14px" }}>📧 Info@Go-Get.ca</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section style={{ padding: "70px 24px", background: "#F9FAFB" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <h2 style={{ fontSize: "30px", fontWeight: 900, color: "#0d2137" }}>Say Hello</h2>
            <p style={{ color: "#666", marginTop: "8px" }}>Whether you're ready to start or just want to ask a question — we're here.</p>
          </div>
          {!sent ? (
            <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ background: "#fff", borderRadius: "18px", padding: "32px", boxShadow: "0 6px 24px rgba(0,0,0,0.09)" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email" style={{ padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px" }} />
              </div>
              <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={4} placeholder="How can we help?" style={{ width: "100%", padding: "12px 14px", borderRadius: "8px", border: "2px solid #e0e0e0", fontSize: "14px", marginBottom: "16px", boxSizing: "border-box", resize: "vertical" }} />
              <button type="submit" style={{ width: "100%", background: "linear-gradient(135deg, #1a73b5, #17a2b8)", color: "#fff", padding: "14px", borderRadius: "10px", fontSize: "15px", fontWeight: 800, border: "none", cursor: "pointer" }}>
                Send Message →
              </button>
            </form>
          ) : (
            <div style={{ background: "#fff", borderRadius: "18px", padding: "50px", textAlign: "center", boxShadow: "0 6px 24px rgba(0,0,0,0.09)" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎉</div>
              <h3 style={{ fontSize: "22px", fontWeight: 900, color: "#0d2137" }}>Message received!</h3>
              <p style={{ color: "#1a73b5", fontWeight: 700, marginTop: "10px" }}>📞 +1 (306) 227-5905</p>
            </div>
          )}
        </div>
      </section>

      
      {/* ── LEAD CAPTURE ── */}
      <section style={{ padding: "56px 24px", background: "linear-gradient(135deg, #f5c842 0%, #f5a623 100%)" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "36px", marginBottom: "10px" }}>📥</div>
          <h2 style={{ fontSize: "21px", fontWeight: 900, color: "#0d2137", marginBottom: "8px" }}>Free SK Business Tax Checklist</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px", lineHeight: 1.6 }}>The top 12 deductions our CPAs find that Saskatchewan business owners consistently miss. Delivered to your inbox.</p>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Our Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Everything we offer</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/pricing" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💰</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing & Plans</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Transparent flat-rate pricing</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/testimonials" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>⭐</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Client Reviews</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Real SK business stories</div></div>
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
            <a href="/onetimeservices" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🔧</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>One-Time Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Catch-up & one-off help</div></div>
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
<footer style={{ background: "#0a1628", padding: "20px", textAlign: "center", color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>
        © 2026 GO-GET Inc. | Saskatoon & Regina, Saskatchewan | +1 (306) 227-5905 | Info@Go-Get.ca
        <span style={{ margin: "0 10px" }}>|</span>
        <a href="/" style={{ color: "#F5C842", textDecoration: "none" }}>Home</a>
        <span style={{ margin: "0 8px" }}>·</span>
        <a href="/pricing" style={{ color: "#F5C842", textDecoration: "none" }}>Pricing</a>
        <span style={{ margin: "0 8px" }}>·</span>
        <a href="/testimonials" style={{ color: "#F5C842", textDecoration: "none" }}>Reviews</a>
      </footer>
    </div>
  );
}
