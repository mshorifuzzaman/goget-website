import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";

const DARK = "#0d2137";
const BLUE = "#1a73b5";
const GOLD = "#f5c842";

const CATS = ["Tax Tips", "Bookkeeping", "Payroll", "Incorporation", "CRA Updates", "Business Growth", "Saskatchewan News"];
const EMPTY = { title: "", slug: "", excerpt: "", content: "", category: "Tax Tips", tags: "", author: "Go-Get CPAs", featured_image_url: "", status: "Draft", featured: false, read_time_minutes: 5 };

function estimateReadTime(content) {
  const words = (content || "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export default function BlogPostEditor({ post, onSave, onCancel }) {
  const [form, setForm] = useState(post ? { ...post } : { ...EMPTY });
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState("content"); // "content" | "meta" | "preview"

  useEffect(() => {
    if (!post) return;
    setForm({ ...post });
  }, [post]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const autoSlug = (title) => title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").slice(0, 80);

  const handleTitleChange = (val) => {
    set("title", val);
    if (!post) set("slug", autoSlug(val));
  };

  const handleContentChange = (val) => {
    set("content", val);
    set("read_time_minutes", estimateReadTime(val));
  };

  const handleSave = async (status) => {
    setSaving(true);
    const data = { ...form, status: status || form.status };
    if (post?.id) {
      await base44.entities.BlogPost.update(post.id, data);
    } else {
      await base44.entities.BlogPost.create(data);
    }
    setSaving(false);
    onSave();
  };

  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: "8px",
    border: "2px solid #e2e8f0", fontSize: "14px", outline: "none",
    fontFamily: "inherit", boxSizing: "border-box"
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f8fbff", minHeight: "100vh" }}>
      {/* Top bar */}
      <div style={{ background: "#fff", borderBottom: "2px solid #e8f0fe", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button onClick={onCancel} style={{ background: "none", border: "2px solid #e2e8f0", borderRadius: "8px", padding: "7px 14px", cursor: "pointer", fontWeight: 700, fontSize: "13px", color: "#666" }}>← Back</button>
          <div>
            <div style={{ fontWeight: 900, fontSize: "15px", color: DARK }}>{post ? "Edit Post" : "New Post"}</div>
            <div style={{ fontSize: "11px", color: "#888" }}>
              Status: <span style={{ fontWeight: 700, color: form.status === "Published" ? "#059669" : form.status === "Draft" ? "#d97706" : "#6b7280" }}>{form.status}</span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button onClick={() => handleSave("Draft")} disabled={saving}
            style={{ background: "#fff", border: "2px solid #e2e8f0", color: "#555", padding: "9px 18px", borderRadius: "8px", fontWeight: 700, fontSize: "13px", cursor: "pointer" }}>
            Save Draft
          </button>
          <button onClick={() => handleSave("Published")} disabled={saving}
            style={{ background: "linear-gradient(135deg, #059669, #047857)", color: "#fff", border: "none", padding: "9px 18px", borderRadius: "8px", fontWeight: 700, fontSize: "13px", cursor: "pointer" }}>
            {saving ? "Saving..." : "Publish"}
          </button>
        </div>
      </div>

      {/* Tab nav */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e8f0fe", padding: "0 24px", display: "flex", gap: "0" }}>
        {["content", "meta", "preview"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: "13px 20px", border: "none", background: "none", cursor: "pointer", fontWeight: 700, fontSize: "13px", color: tab === t ? BLUE : "#888", borderBottom: `3px solid ${tab === t ? BLUE : "transparent"}`, textTransform: "capitalize" }}>
            {t === "content" ? "Content" : t === "meta" ? "Settings & Meta" : "Preview"}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "28px 20px 60px" }}>

        {tab === "content" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div>
              <label style={{ fontWeight: 700, fontSize: "13px", color: DARK, display: "block", marginBottom: "6px" }}>Post Title *</label>
              <input value={form.title} onChange={e => handleTitleChange(e.target.value)} placeholder="e.g. 5 Tax Deductions Saskatchewan Small Businesses Miss" style={{ ...inputStyle, fontSize: "18px", fontWeight: 700 }} />
            </div>
            <div>
              <label style={{ fontWeight: 700, fontSize: "13px", color: DARK, display: "block", marginBottom: "6px" }}>Excerpt (shown in listing)</label>
              <textarea value={form.excerpt} onChange={e => set("excerpt", e.target.value)} rows={2} placeholder="A short 1-2 sentence summary..." style={{ ...inputStyle, resize: "vertical" }} />
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <label style={{ fontWeight: 700, fontSize: "13px", color: DARK }}>Content</label>
                <span style={{ fontSize: "11px", color: "#888" }}>Supports ## H2, ### H3, - lists, *italic blocks*, --- dividers</span>
              </div>
              <textarea
                value={form.content}
                onChange={e => handleContentChange(e.target.value)}
                rows={28}
                placeholder={"Write your post content here...\n\n## Section Heading\n\nYour paragraph text goes here.\n\n### Sub-heading\n\n- Bullet point one\n- Bullet point two\n\n*This is an italic callout block.*\n\n---\n\nAnother section..."}
                style={{ ...inputStyle, resize: "vertical", fontFamily: "monospace", fontSize: "13px", lineHeight: 1.7 }}
              />
              <div style={{ fontSize: "11px", color: "#888", marginTop: "4px" }}>Est. read time: {form.read_time_minutes} min</div>
            </div>
          </div>
        )}

        {tab === "meta" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
              <div>
                <label style={{ fontWeight: 700, fontSize: "13px", color: DARK, display: "block", marginBottom: "6px" }}>Category</label>
                <select value={form.category} onChange={e => set("category", e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
                  {CATS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontWeight: 700, fontSize: "13px", color: DARK, display: "block", marginBottom: "6px" }}>Author</label>
                <input value={form.author} onChange={e => set("author", e.target.value)} placeholder="Author name" style={inputStyle} />
              </div>
              <div>
                <label style={{ fontWeight: 700, fontSize: "13px", color: DARK, display: "block", marginBottom: "6px" }}>URL Slug</label>
                <input value={form.slug} onChange={e => set("slug", e.target.value)} placeholder="my-post-slug" style={inputStyle} />
              </div>
              <div>
                <label style={{ fontWeight: 700, fontSize: "13px", color: DARK, display: "block", marginBottom: "6px" }}>Read Time (minutes)</label>
                <input type="number" min="1" value={form.read_time_minutes} onChange={e => set("read_time_minutes", parseInt(e.target.value) || 1)} style={inputStyle} />
              </div>
            </div>
            <div>
              <label style={{ fontWeight: 700, fontSize: "13px", color: DARK, display: "block", marginBottom: "6px" }}>Tags (comma-separated)</label>
              <input value={form.tags} onChange={e => set("tags", e.target.value)} placeholder="e.g. CRA, small business, tax deductions, Saskatchewan" style={inputStyle} />
              {form.tags && (
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "8px" }}>
                  {form.tags.split(",").filter(t => t.trim()).map(t => (
                    <span key={t} style={{ background: "#e8f4fd", color: BLUE, fontSize: "11px", fontWeight: 700, padding: "4px 12px", borderRadius: "50px" }}>{t.trim()}</span>
                  ))}
                </div>
              )}
            </div>
            <div>
              <label style={{ fontWeight: 700, fontSize: "13px", color: DARK, display: "block", marginBottom: "6px" }}>Featured Image URL</label>
              <input value={form.featured_image_url} onChange={e => set("featured_image_url", e.target.value)} placeholder="https://..." style={inputStyle} />
              {form.featured_image_url && (
                <img src={form.featured_image_url} alt="preview" style={{ marginTop: "10px", maxHeight: "180px", borderRadius: "10px", objectFit: "cover", border: "2px solid #e8f0fe" }} onError={e => e.target.style.display = "none"} />
              )}
            </div>
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                <input type="checkbox" checked={form.featured} onChange={e => set("featured", e.target.checked)} style={{ width: "18px", height: "18px", accentColor: BLUE, cursor: "pointer" }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: "14px", color: DARK }}>Featured post</div>
                  <div style={{ fontSize: "11px", color: "#888" }}>Pins to the top of the blog listing</div>
                </div>
              </label>
            </div>
            <div>
              <label style={{ fontWeight: 700, fontSize: "13px", color: DARK, display: "block", marginBottom: "6px" }}>Status</label>
              <div style={{ display: "flex", gap: "10px" }}>
                {["Draft", "Published", "Archived"].map(s => (
                  <button key={s} onClick={() => set("status", s)}
                    style={{ padding: "9px 20px", borderRadius: "8px", border: `2px solid ${form.status === s ? BLUE : "#e2e8f0"}`, background: form.status === s ? BLUE : "#fff", color: form.status === s ? "#fff" : "#555", fontWeight: 700, fontSize: "13px", cursor: "pointer" }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "preview" && (
          <div style={{ background: "#fff", borderRadius: "16px", padding: "36px", boxShadow: "0 4px 20px rgba(0,0,0,0.07)" }}>
            {form.featured_image_url && <img src={form.featured_image_url} alt={form.title} style={{ width: "100%", maxHeight: "300px", objectFit: "cover", borderRadius: "12px", marginBottom: "24px" }} onError={e => e.target.style.display = "none"} />}
            <div style={{ background: "#1a73b5", color: "#fff", fontSize: "11px", fontWeight: 800, padding: "4px 14px", borderRadius: "50px", display: "inline-block", marginBottom: "14px" }}>{form.category}</div>
            <h1 style={{ fontSize: "28px", fontWeight: 900, color: DARK, lineHeight: 1.3, marginBottom: "12px" }}>{form.title || "Untitled Post"}</h1>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "24px", color: "#666", fontSize: "13px" }}>
              <span>{form.author || "Go-Get CPAs"}</span>
              <span>{form.read_time_minutes} min read</span>
            </div>
            <div style={{ lineHeight: 1.8, color: "#333", fontSize: "15px" }}>
              {(form.content || "").split("\n").map((line, i) => {
                if (line.startsWith("## ")) return <h2 key={i} style={{ fontSize: "20px", fontWeight: 900, color: DARK, marginTop: "28px", marginBottom: "10px" }}>{line.slice(3)}</h2>;
                if (line.startsWith("### ")) return <h3 key={i} style={{ fontSize: "17px", fontWeight: 800, color: BLUE, marginTop: "20px", marginBottom: "8px" }}>{line.slice(4)}</h3>;
                if (line.startsWith("- ")) return <li key={i} style={{ marginLeft: "20px", marginBottom: "6px" }}>{line.slice(2)}</li>;
                if (line.startsWith("*") && line.endsWith("*")) return <p key={i} style={{ fontStyle: "italic", color: "#555", borderLeft: "3px solid #e0eeff", paddingLeft: "14px", margin: "16px 0" }}>{line.slice(1, -1)}</p>;
                if (line === "---") return <hr key={i} style={{ border: "none", borderTop: "2px solid #e8f0fe", margin: "24px 0" }} />;
                if (line.trim() === "") return <br key={i} />;
                return <p key={i} style={{ margin: "8px 0" }}>{line}</p>;
              })}
            </div>
            {form.tags && (
              <div style={{ marginTop: "20px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {form.tags.split(",").map(t => <span key={t} style={{ background: "#f0f7ff", color: BLUE, fontSize: "11px", fontWeight: 700, padding: "4px 12px", borderRadius: "50px", border: "1px solid #dbeafe" }}>{t.trim()}</span>)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}