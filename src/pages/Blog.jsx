import React from 'react';
import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import BlogAdminPanel from "@/components/blog/BlogAdminPanel";

const ADMIN_PASS = "goget2026admin";

const DARK = "#0d2137";
const TEAL = "#0e7fa8";
const BLUE = "#1a73b5";
const GOLD = "#f5c842";

const CATS = ["All", "Tax Tips", "Bookkeeping", "Payroll", "Incorporation", "CRA Updates", "Business Growth", "Saskatchewan News"];
const CAT_COLORS = { "Tax Tips": "#1a73b5", "Bookkeeping": "#0e7fa8", "Payroll": "#6366f1", "Incorporation": "#0891b2", "CRA Updates": "#dc2626", "Business Growth": "#059669", "Saskatchewan News": "#d97706" };

// ─── ARTICLE VIEW ────────────────────────────────────────────────────────────
function ArticleView({ post, onBack }) {
  React.useEffect(() => {
    document.title = "Small Business Bookkeeping & Tax Blog | Go-Get Saskatchewan";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Expert tips on bookkeeping, payroll, tax planning, and business finance for Saskatchewan small business owners. Updated regularly by the Go-Get team.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Small Business Bookkeeping & Tax Blog | Go-Get Saskatchewan";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Expert tips on bookkeeping, payroll, tax planning, and business finance for Saskatchewan small business owners. Updated regularly by the Go-Get team.";
  }, []);

  return (
    <div style={{ fontFamily: "'Segoe UI',system-ui,sans-serif", background: "#f7faff", minHeight: "100vh" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "40px 20px 80px" }}>
        <button onClick={onBack} style={{ background: "none", border: "2px solid #e0eeff", color: BLUE, padding: "8px 16px", borderRadius: "8px", cursor: "pointer", fontWeight: 700, fontSize: "13px", marginBottom: "20px" }}>
          ← Back to Blog
        </button>
        {post.featured_image_url && (
          <img src={post.featured_image_url} alt={post.title} style={{ width: "100%", maxHeight: "340px", objectFit: "cover", borderRadius: "14px", marginBottom: "24px" }} onError={e => e.target.style.display = "none"} />
        )}
        <div style={{ background: CAT_COLORS[post.category] || BLUE, color: "#fff", fontSize: "11px", fontWeight: 800, padding: "4px 14px", borderRadius: "50px", display: "inline-block", marginBottom: "14px" }}>
          {post.category}
        </div>
        <h1 style={{ fontSize: "clamp(22px,4vw,32px)", fontWeight: 900, color: DARK, lineHeight: 1.3, marginBottom: "12px" }}>{post.title}</h1>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "24px", color: "#666", fontSize: "13px" }}>
          <span>{post.author || "Go-Get CPAs"}</span>
          {post.read_time_minutes && <span>{post.read_time_minutes} min read</span>}
          <span>{new Date(post.created_date).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" })}</span>
        </div>
        <div style={{ background: "#fff", borderRadius: "16px", padding: "32px", boxShadow: "0 4px 20px rgba(0,0,0,0.07)", lineHeight: 1.8, color: "#1F2937", fontSize: "15px" }}>
          {(post.content || "").split("\n").map((line, i) => {
            if (line.startsWith("## ")) return <h2 key={i} style={{ fontSize: "20px", fontWeight: 900, color: DARK, marginTop: "28px", marginBottom: "10px" }}>{line.slice(3)}</h2>;
            if (line.startsWith("### ")) return <h3 key={i} style={{ fontSize: "17px", fontWeight: 800, color: BLUE, marginTop: "20px", marginBottom: "8px" }}>{line.slice(4)}</h3>;
            if (line.startsWith("- ")) return <li key={i} style={{ marginLeft: "20px", marginBottom: "6px" }}>{line.slice(2)}</li>;
            if (line.startsWith("*") && line.endsWith("*")) return <p key={i} style={{ fontStyle: "italic", color: "#6B7280", borderLeft: "3px solid #e0eeff", paddingLeft: "14px", margin: "16px 0" }}>{line.slice(1, -1)}</p>;
            if (line === "---") return <hr key={i} style={{ border: "none", borderTop: "2px solid #E5E7EB", margin: "24px 0" }} />;
            if (line.trim() === "") return <br key={i} />;
            return <p key={i} style={{ margin: "8px 0" }}>{line}</p>;
          })}
        </div>
        {post.tags && (
          <div style={{ marginTop: "16px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {post.tags.split(",").map(t => <span key={t} style={{ background: "#EFF6FF", color: BLUE, fontSize: "11px", fontWeight: 700, padding: "4px 12px", borderRadius: "50px", border: "1px solid #dbeafe" }}>{t.trim()}</span>)}
          </div>
        )}
        <div style={{ background: "linear-gradient(135deg,#0d2137,#1a73b5)", borderRadius: "16px", padding: "28px", marginTop: "28px", textAlign: "center" }}>
          <h3 style={{ color: "#fff", fontWeight: 900, fontSize: "18px", marginBottom: "8px" }}>Ready to Take Action?</h3>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px", marginBottom: "18px" }}>Book a free 15-minute call with a Go-Get CPA — no obligation.</p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/book" style={{ background: GOLD, color: DARK, fontWeight: 900, padding: "12px 24px", borderRadius: "10px", textDecoration: "none", fontSize: "14px" }}>Book Free Consultation</a>
            <a href="/services" style={{ background: "rgba(255,255,255,0.1)", color: "#fff", fontWeight: 700, padding: "12px 24px", borderRadius: "10px", textDecoration: "none", fontSize: "14px", border: "1px solid rgba(255,255,255,0.3)" }}>View Services →</a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN BLOG PAGE ───────────────────────────────────────────────────────────
export default function Blog() {
  // SEO meta
  React.useEffect(() => {
    document.title = "Small Business Bookkeeping Blog | Go-Get";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Stay updated with the latest tips, CRA tax updates, and financial advice from Go-Get Consulting experts.";
  }, []);

  const [adminAuth, setAdminAuth] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [passErr, setPassErr] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState("All");
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [lcName, setLcName] = useState("");
  const [lcEmail, setLcEmail] = useState("");
  const [lcDone, setLcDone] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("goget_blog_admin") === "true") setIsAdmin(true);
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    const data = await base44.entities.BlogPost.filter({ status: "Published" }, "-created_date", 100);
    setPosts(data.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)));
    setLoading(false);
  };

  const handleAdminLogin = e => {
    e.preventDefault();
    if (adminPass === ADMIN_PASS) {
      setIsAdmin(true);
      sessionStorage.setItem("goget_blog_admin", "true");
      setShowAdminLogin(false);
    } else {
      setPassErr(true);
      setTimeout(() => setPassErr(false), 2000);
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem("goget_blog_admin");
  };

  // Show admin CMS panel
  if (isAdmin) return <BlogAdminPanel onLogout={handleLogout} />;

  // Show individual article
  if (selected) return <ArticleView post={selected} onBack={() => setSelected(null)} />;

  const filtered = posts.filter(p =>
    (cat === "All" || p.category === cat) &&
    (!search || p.title?.toLowerCase().includes(search.toLowerCase()) || (p.excerpt || "").toLowerCase().includes(search.toLowerCase()))
  );
  const featured = posts.filter(p => p.featured).slice(0, 2);

  return (
    <div style={{ fontFamily: "'Segoe UI',system-ui,sans-serif", background: "#f7faff", minHeight: "100vh" }}>

      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg,${DARK},${BLUE})`, padding: "48px 24px 40px", textAlign: "center" }}>
        <div style={{ display: "inline-block", background: "rgba(245,200,66,0.15)", border: "1px solid rgba(245,200,66,0.4)", borderRadius: "50px", padding: "6px 18px", marginBottom: "14px" }}>
          <span style={{ color: GOLD, fontSize: "12px", fontWeight: 800, letterSpacing: "1px" }}>GO-GET KNOWLEDGE HUB</span>
        </div>
        <h1 style={{ color: "#fff", fontSize: "clamp(22px,5vw,36px)", fontWeight: 900, marginBottom: "10px" }}>Saskatchewan Business Tax & Finance Blog</h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "15px", maxWidth: "560px", margin: "0 auto 24px" }}>Practical guides, CRA updates & payroll tips — written by Go-Get CPAs for SK business owners.</p>
        <div style={{ maxWidth: "400px", margin: "0 auto", position: "relative" }}>
          <input type="text" placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", padding: "13px 20px 13px 44px", borderRadius: "50px", border: "none", fontSize: "14px", outline: "none", boxSizing: "border-box" }} />
          <span style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", fontSize: "16px" }}>🔍</span>
        </div>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 16px 80px" }}>

        {/* Featured */}
        {!search && cat === "All" && featured.length > 0 && (
          <div style={{ marginBottom: "40px" }}>
            <h2 style={{ fontSize: "13px", fontWeight: 900, color: DARK, marginBottom: "16px", textTransform: "uppercase", letterSpacing: "1px" }}>Featured Articles</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
              {featured.map(p => (
                <div key={p.id} onClick={() => setSelected(p)}
                  style={{ background: `linear-gradient(135deg,${DARK},#1a4a7a)`, borderRadius: "16px", overflow: "hidden", cursor: "pointer", transition: "transform 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                  {p.featured_image_url && <img src={p.featured_image_url} alt={p.title} style={{ width: "100%", height: "160px", objectFit: "cover" }} onError={e => e.target.style.display = "none"} />}
                  <div style={{ padding: "22px" }}>
                    <div style={{ background: GOLD, color: DARK, fontSize: "10px", fontWeight: 900, padding: "3px 12px", borderRadius: "50px", display: "inline-block", marginBottom: "10px" }}>FEATURED</div>
                    <h3 style={{ color: "#fff", fontWeight: 900, fontSize: "16px", lineHeight: 1.4, marginBottom: "10px" }}>{p.title}</h3>
                    <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", lineHeight: 1.6, marginBottom: "14px" }}>{p.excerpt}</p>
                    <span style={{ color: GOLD, fontWeight: 700, fontSize: "13px" }}>Read more →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category filter */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" }}>
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)}
              style={{ background: cat === c ? BLUE : "#fff", color: cat === c ? "#fff" : "#444", border: `2px solid ${cat === c ? BLUE : "#e0eeff"}`, borderRadius: "50px", padding: "7px 16px", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>
              {c}
            </button>
          ))}
        </div>

        {/* Posts grid */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "60px", color: "#6B7280" }}>Loading articles...</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px", color: "#6B7280" }}>
            <div style={{ fontSize: "40px" }}>📭</div>
            <p>No articles found.</p>
            <button onClick={() => { setCat("All"); setSearch(""); }} style={{ background: "none", border: "none", color: BLUE, cursor: "pointer", fontWeight: 700 }}>Clear filters</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
            {filtered.map(p => (
              <div key={p.id} onClick={() => setSelected(p)}
                style={{ background: "#fff", borderRadius: "16px", border: "2px solid #E5E7EB", overflow: "hidden", cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 10px 32px rgba(26,115,181,0.15)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>
                {p.featured_image_url && <img src={p.featured_image_url} alt={p.title} style={{ width: "100%", height: "160px", objectFit: "cover" }} onError={e => e.target.style.display = "none"} />}
                <div style={{ background: `${CAT_COLORS[p.category] || BLUE}18`, padding: "14px 20px 12px", borderBottom: "1px solid #f0f4ff" }}>
                  <div style={{ background: CAT_COLORS[p.category] || BLUE, color: "#fff", fontSize: "10px", fontWeight: 800, padding: "3px 10px", borderRadius: "50px", display: "inline-block", marginBottom: "8px" }}>{p.category}</div>
                  <h3 style={{ fontWeight: 900, color: DARK, fontSize: "14px", lineHeight: 1.4 }}>{p.title}</h3>
                </div>
                <div style={{ padding: "14px 20px 18px" }}>
                  <p style={{ color: "#666", fontSize: "13px", lineHeight: 1.6, marginBottom: "12px" }}>{p.excerpt}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#999", fontSize: "11px" }}>{(p.author || "Go-Get CPA").split(",")[0]} · {p.read_time_minutes || 5} min</span>
                    <span style={{ color: BLUE, fontWeight: 700, fontSize: "12px" }}>Read →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Admin link */}
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <button onClick={() => setShowAdminLogin(true)} style={{ background: "none", border: "none", color: "#ccc", fontSize: "11px", cursor: "pointer" }}>
            Admin
          </button>
        </div>

        {/* Admin login modal */}
        {showAdminLogin && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999 }}>
            <div style={{ background: "#fff", borderRadius: "20px", padding: "40px 32px", maxWidth: "360px", width: "90%", textAlign: "center" }}>
              <div style={{ background: "linear-gradient(135deg,#1a73b5,#17a2b8)", borderRadius: "12px", width: "52px", height: "52px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", margin: "0 auto 16px" }}>📰</div>
              <h2 style={{ fontWeight: 900, color: DARK, fontSize: "20px", marginBottom: "6px" }}>Blog Admin</h2>
              <p style={{ color: "#6B7280", fontSize: "13px", marginBottom: "20px" }}>Enter your admin password to manage posts.</p>
              <form onSubmit={handleAdminLogin} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <input type="password" placeholder="Admin password" value={adminPass} onChange={e => setAdminPass(e.target.value)} required autoFocus
                  style={{ padding: "13px 16px", borderRadius: "10px", border: `2px solid ${passErr ? "#fc8181" : "#E5E7EB"}`, fontSize: "14px", outline: "none", textAlign: "center", letterSpacing: "4px" }} />
                {passErr && <p style={{ color: "#e53e3e", fontSize: "13px", margin: 0 }}>Incorrect password.</p>}
                <button type="submit" style={{ background: "linear-gradient(135deg,#1a73b5,#17a2b8)", color: "#fff", fontWeight: 900, fontSize: "15px", padding: "13px", borderRadius: "10px", border: "none", cursor: "pointer" }}>Access CMS →</button>
                <button type="button" onClick={() => setShowAdminLogin(false)} style={{ background: "none", border: "none", color: "#6B7280", cursor: "pointer", fontSize: "13px" }}>Cancel</button>
              </form>
            </div>
          </div>
        )}

        {/* Lead capture */}
        <div style={{ background: "linear-gradient(135deg,#f5c842,#f5a623)", borderRadius: "20px", padding: "40px 28px", textAlign: "center", marginTop: "48px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 900, color: DARK, marginBottom: "8px" }}>Get New Articles + Free SK Tax Checklist</h2>
          <p style={{ color: "#1F2937", fontSize: "14px", marginBottom: "20px" }}>The 12 deductions SK business owners miss most — delivered free.</p>
          {!lcDone ? (
            <form onSubmit={e => { e.preventDefault(); setLcDone(true); }} style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap", maxWidth: "500px", margin: "0 auto" }}>
              <input type="text" placeholder="First name" value={lcName} onChange={e => setLcName(e.target.value)} required style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", flex: 1, minWidth: "120px" }} />
              <input type="email" placeholder="Email address" value={lcEmail} onChange={e => setLcEmail(e.target.value)} required style={{ padding: "13px 16px", borderRadius: "8px", border: "none", fontSize: "14px", flex: 2, minWidth: "200px" }} />
              <button type="submit" style={{ background: DARK, color: GOLD, padding: "13px 22px", borderRadius: "8px", fontWeight: 900, fontSize: "13px", border: "none", cursor: "pointer" }}>Subscribe →</button>
            </form>
          ) : (
            <div style={{ background: DARK, color: GOLD, padding: "16px 28px", borderRadius: "12px", fontWeight: 700, fontSize: "15px", display: "inline-block" }}>Subscribed! Checklist coming to your inbox.</div>
          )}
        </div>

        <div style={{ marginTop: "28px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "12px" }}>
          {[{ label: "Book Free Consultation", href: "/book", sub: "Free 15-min CPA call" }, { label: "Pricing & Plans", href: "/pricing", sub: "Flat-rate monthly packages" }, { label: "Our Services", href: "/services", sub: "Full list of what we offer" }, { label: "$149 Offer", href: "/offer149", sub: "Self-employed · SK only" }].map(l => (
            <a key={l.label} href={l.href} style={{ background: "#fff", borderRadius: "12px", padding: "14px 18px", textDecoration: "none", border: "2px solid #E5E7EB", display: "flex", alignItems: "center", gap: "10px" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <div><div style={{ fontWeight: 700, color: DARK, fontSize: "13px" }}>{l.label}</div><div style={{ color: "#6B7280", fontSize: "11px" }}>{l.sub}</div></div>
              <span style={{ marginLeft: "auto", color: BLUE, fontWeight: 900 }}>→</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}