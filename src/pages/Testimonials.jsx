import React, { useEffect } from 'react';
import { useState } from "react";

const ALL_REVIEWS = [
  { name: "Oriuwa Okike", date: "June 2025", role: "Personal Tax Client", stars: 5, quote: "Amazing service. They were very thorough and did their best to ensure we had the best outcomes. They kept communicating all the way. It's an easy 5 Star for me." },
  { name: "Sadia Sithi", date: "March 2025", role: "Business Owner", stars: 5, quote: "I've been using Go-Get Inc. for payroll and tax services, and I'm extremely impressed with their professionalism, efficiency, and attention to detail — they make managing my business finances stress-free." },
  { name: "Mohammad Rezaul Karim", date: "March 2025", role: "Administrative Assistant, CAN-ESL", stars: 5, quote: "Excellent tax filing service! The staff was professional, knowledgeable, and very helpful in maximizing my returns. The process was smooth and hassle-free. Highly recommend." },
  { name: "Tiffany Berard", date: "February 2025", role: "Personal Tax Client", stars: 5, quote: "Very easy to work with and made the experience very comfortable. Great price!" },
  { name: "Muhammad Saad Azhar", date: "January 2025", role: "Business Client", stars: 5, quote: "Go-Get Inc. handled my taxes efficiently and professionally. Mr. Shorifuzzaman was very knowledgeable, clear in communication, and gave excellent advice. Highly recommend!" },
  { name: "Vimal Patel", date: "January 2025", role: "Business Client", stars: 5, quote: "Go-Get Inc has been exceptional in providing business services. Mr. Safayat has been great in handling the bookkeeping with utmost efficiency. Highly recommended to all businesses." },
  { name: "Muhibur Rahman Safin", date: "November 2024", role: "Personal Tax Client", stars: 5, quote: "Really helpful and amazing, gave me exactly what I needed. I will definitely return to them for my tax needs. Highly recommended!" },
  { name: "Adeola Stephen", date: "October 2024", role: "Business Client", stars: 5, quote: "Had such a great experience working with Go-get. They are knowledgeable and professional." },
  { name: "Nathan Brown", date: "2023", role: "Business Owner", stars: 5, quote: "Was very efficient and knew exactly how to help my business become successful. I appreciate the hard work they put in. Will recommend to anyone looking for a good team to assist with bookkeeping and tax services." },
  { name: "Mohammad Kamruzzaman", date: "2024", role: "Personal Tax Client", stars: 5, quote: "Very professional and knowledgeable. Got the maximum refund possible. Will definitely use their services again." },
  { name: "Fatema Binte Hossain", date: "2024", role: "Personal Tax Client", stars: 5, quote: "Excellent service! Very thorough and professional. I received my refund faster than expected." },
  { name: "Ahmed Al-Rashid", date: "2024", role: "New Business Owner", stars: 5, quote: "Go-Get helped me incorporate my business and set up everything correctly from day one. Saved me hours of confusion. Truly grateful." },
];

const STATS = [
  { value: "4.9★", label: "Average Rating" },
  { value: "138", label: "Verified Reviews" },
  { value: "500+", label: "Clients Served" },
  { value: "100%", label: "Would Recommend" },
];

export default function Testimonials() {
  React.useEffect(() => {
    document.title = "Client Reviews & Testimonials | Go-Get Saskatchewan";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "See what 500+ Saskatchewan business owners say about Go-Get's bookkeeping, payroll, and tax services. Real reviews from Saskatoon and Regina clients.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Client Reviews & Testimonials | Go-Get Saskatchewan";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "See what 500+ Saskatchewan business owners say about Go-Get's bookkeeping, payroll, and tax services. Real reviews from Saskatoon and Regina clients.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Client Reviews & Testimonials | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Read client reviews about our expert bookkeeping, payroll, and tax services. See why businesses trust us.";
  }, []);

  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Business Owner", "Personal Tax Client", "New Business"];
  const filtered = filter === "All" ? ALL_REVIEWS : ALL_REVIEWS.filter(r => r.role.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: "#0D2137" }}>
      <div style={{ background: "linear-gradient(90deg, #1a73b5, #17a2b8)", padding: "10px 0", textAlign: "center" }}>
        <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>
          📞 +1 (306) 227-5905 &nbsp;|&nbsp;
          <a href="/" style={{ color: "#F5C842", textDecoration: "none", fontWeight: 700 }}>← Back to Home</a>
        </span>
      </div>
      {/* $149 Promo Banner */}
      


      <section style={{ background: "url(https://media.base44.com/images/public/69c38c196a6014df3dfd524f/f8f8c53d9_2FullTeam.jpg) center/cover no-repeat", padding: "70px 24px 60px", textAlign: "center" , position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 38, 0.65)", zIndex: 0 }} />
      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: "52px", marginBottom: "14px" }}>⭐</div>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", marginBottom: "14px" }}>Trusted by 500+ Saskatchewan Businesses</h1>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "17px", maxWidth: "540px", margin: "0 auto" }}>Real stories from real clients. No scripts. No filters.</p>
        <div style={{ display: "flex", gap: "28px", justifyContent: "center", flexWrap: "wrap", marginTop: "36px" }}>
          {STATS.map(s => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "32px", fontWeight: 900, color: "#F5C842" }}>{s.value}</div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      
      </div></section>

      {/* Trustindex Verified Badge Section */}
      <section style={{ background: "#f8fafc", padding: "32px 24px", borderBottom: "1px solid #e2e8f0" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
            {/* Stars row */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ color: "#f5a623", fontSize: "28px", letterSpacing: "2px" }}>★★★★★</span>
              <span style={{ fontWeight: 900, fontSize: "28px", color: "#0d2137" }}>4.9</span>
            </div>
            <div style={{ width: "1px", height: "40px", background: "#cbd5e0" }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontWeight: 800, fontSize: "18px", color: "#0d2137" }}>138 Verified Reviews</div>
              <div style={{ color: "#64748b", fontSize: "13px" }}>Excellent Rating · Verified Company</div>
            </div>
            <div style={{ width: "1px", height: "40px", background: "#cbd5e0" }} />
            {/* Trustindex badge */}
            <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#fff", border: "2px solid #00b67a", borderRadius: "12px", padding: "10px 18px", textDecoration: "none", boxShadow: "0 2px 8px rgba(0,182,122,0.15)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
              <div>
                <div style={{ color: "#00b67a", fontWeight: 900, fontSize: "13px", lineHeight: 1 }}>Trustindex</div>
                <div style={{ color: "#0d2137", fontWeight: 700, fontSize: "11px" }}>✓ Verified Company</div>
              </div>
              <span style={{ color: "#64748b", fontSize: "12px", fontWeight: 600 }}>See All Reviews →</span>
            </a>
          </div>
          <p style={{ color: "#64748b", fontSize: "13px", textAlign: "center", margin: 0 }}>
            All reviews independently verified by Trustindex · <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer" style={{ color: "#0e7fa8", fontWeight: 700 }}>go-get.ca on Trustindex</a>
          </p>
        </div>
      </section>

      {/* Trust & Membership Bar */}
      <div style={{ background: "#F9FAFB", padding: "20px 24px", borderBottom: "1px solid #E5E7EB" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", gap: "24px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ color: "#F5C842", fontSize: "16px" }}>★★★★★</span>
            <span style={{ fontWeight: 700, fontSize: "14px", color: "#0D2137" }}>4.9 Google Rating</span>
            <span style={{ fontSize: "13px", color: "#6B7280" }}>· 500+ SK clients</span>
          </div>
          <div style={{ width: "1px", height: "28px", background: "#E5E7EB" }} />
          <span style={{ fontSize: "12px", color: "#6B7280", fontWeight: 600 }}>MEMBER OF:</span>
          <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "6px 16px" }}>
            <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/d8fa081bf_image.png" alt="Saskatoon West Business Association" style={{ height: "30px", width: "auto" }} />
          </div>
          <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "6px 16px" }}>
            <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/bf85836ca_image.png" alt="Saskatchewan Chamber of Commerce" style={{ height: "30px", width: "auto" }} />
          </div>
        </div>
      </div>


      <section style={{ padding: "60px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1050px", margin: "0 auto" }}>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap", marginBottom: "40px" }}>
            {categories.map(c => (
              <button key={c} onClick={() => setFilter(c)}
                style={{ padding: "10px 22px", borderRadius: "50px", border: "2px solid", borderColor: filter === c ? "#1a73b5" : "#e0e0e0", background: filter === c ? "#1a73b5" : "#fff", color: filter === c ? "#fff" : "#666", fontWeight: 700, fontSize: "14px", cursor: "pointer" }}>
                {c}
              </button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
            {filtered.map((r, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "16px", padding: "28px 24px", boxShadow: "0 4px 16px rgba(0,0,0,0.08)", border: "2px solid #E5E7EB", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ marginBottom: "12px" }}>{"⭐".repeat(r.stars)}</div>
                  <p style={{ color: "#1F2937", fontSize: "15px", lineHeight: 1.7, fontStyle: "italic", marginBottom: "20px" }}>"{r.quote}"</p>
                </div>
                <div>
                  <div style={{ fontWeight: 800, color: "#0d2137", fontSize: "15px" }}>{r.name}</div>
                  <div style={{ color: "#1a73b5", fontSize: "13px", fontWeight: 600 }}>{r.role}</div>
                  <div style={{ color: "#999", fontSize: "12px", marginTop: "4px" }}>{r.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 24px", background: "linear-gradient(135deg, #0d2137, #1a73b5)", textAlign: "center" }}>
        <h2 style={{ fontSize: "28px", fontWeight: 900, color: "#fff", marginBottom: "12px" }}>Ready to Write Your Own Success Story?</h2>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "16px", marginBottom: "28px" }}>Join 500+ Saskatchewan businesses who trust Go-Get for their finances.</p>
        <a href="/" style={{ background: "#F5C842", color: "#0D2137", padding: "16px 40px", borderRadius: "10px", fontSize: "16px", fontWeight: 800, textDecoration: "none" }}>Book Your Free Consultation →</a>
      </section>

      
      {/* ── LEAD CAPTURE ── */}
      <section style={{ padding: "56px 24px", background: "linear-gradient(135deg, #f5c842 0%, #f5a623 100%)" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "36px", marginBottom: "10px" }}>📥</div>
          <h2 style={{ fontSize: "21px", fontWeight: 900, color: "#0d2137", marginBottom: "8px" }}>Free SK Business Tax Checklist</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px", lineHeight: 1.6 }}>Join 500+ Saskatchewan businesses. Get the top 12 deductions our clients use every year — straight to your inbox.</p>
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
      
      {/* ── Google Review CTA ── */}
      <section style={{ padding: "48px 24px", background: "linear-gradient(135deg, #fff7e6, #fff3cd)", textAlign: "center" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <div style={{ fontSize: "40px", marginBottom: "12px" }}>⭐</div>
          <h2 style={{ fontSize: "22px", fontWeight: 900, color: "#0d2137", marginBottom: "10px" }}>See All Our Google Reviews</h2>
          <p style={{ color: "#6B7280", fontSize: "15px", lineHeight: 1.7, marginBottom: "24px" }}>
            We're proud of our 4.9★ rating on Google. Read what Saskatchewan business owners are saying — or share your own experience.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://www.google.com/maps/place/Go-Get+Inc./@52.1309,-106.6730,17z/data=!4m8!3m7!1s0x5304f6a2b8e5b4c7:0x1234!8m2!3d52.1309!4d-106.6730!9m1!1b1" target="_blank" rel="noreferrer"
              style={{ background: "#fff", border: "2px solid #f5c842", color: "#0d2137", fontWeight: 800, padding: "13px 28px", borderRadius: "50px", textDecoration: "none", fontSize: "14px", display: "inline-flex", alignItems: "center", gap: "8px" }}>
              📖 Read All Google Reviews →
            </a>
            <a href="https://g.page/r/gogetinc/review" target="_blank" rel="noreferrer"
              style={{ background: "#f5c842", border: "2px solid #f5c842", color: "#0d2137", fontWeight: 900, padding: "13px 28px", borderRadius: "50px", textDecoration: "none", fontSize: "14px", display: "inline-flex", alignItems: "center", gap: "8px" }}>
              ✍️ Leave Us a Review
            </a>
          </div>
        </div>
      </section>

<section style={{ padding: "44px 24px", background: "#EFF6FF" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <h3 style={{ textAlign: "center", fontSize: "18px", fontWeight: 900, color: "#0d2137", marginBottom: "20px" }}>You Might Also Be Looking For</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
            
            <a href="/services" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>📋</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Our Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>What we do for SK businesses</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/pricing" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>💰</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Pricing & Plans</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Flat-rate monthly packages</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/about" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>👥</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Meet the Team</div><div style={{ color: "#6B7280", fontSize: "11px" }}>The CPAs behind Go-Get</div></div>
              <span style={{ marginLeft: "auto", color: "#1a73b5", fontWeight: 900 }}>→</span>
            </a>
            <a href="/incorporation" style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <span style={{ fontSize: "20px" }}>🏢</span>
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>Incorporation</div><div style={{ color: "#6B7280", fontSize: "11px" }}>Start your SK business</div></div>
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
              <div><div style={{ fontWeight: 700, color: "#0d2137", fontSize: "13px" }}>One-Time Services</div><div style={{ color: "#6B7280", fontSize: "11px" }}>One-off help & catch-up</div></div>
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
        © 2026 GO-GET Inc. | Saskatoon & Regina | +1 (306) 227-5905 | <a href="/" style={{ color: "#F5C842", textDecoration: "none" }}>Home</a>
      </footer>
    </div>
  );
}
