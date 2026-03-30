import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import BlogPostEditor from "./BlogPostEditor";

const DARK = "#0d2137";
const BLUE = "#1a73b5";
const GOLD = "#f5c842";

const STATUS_COLORS = { Published: "#059669", Draft: "#d97706", Archived: "#6b7280" };
const CAT_COLORS = { "Tax Tips": "#1a73b5", "Bookkeeping": "#0e7fa8", "Payroll": "#6366f1", "Incorporation": "#0891b2", "CRA Updates": "#dc2626", "Business Growth": "#059669", "Saskatchewan News": "#d97706" };

export default function BlogAdminPanel({ onLogout }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null = list, "new" = new post, post obj = edit
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [deleting, setDeleting] = useState(null);

  const fetchPosts = async () => {
    setLoading(true);
    const data = await base44.entities.BlogPost.list("-created_date", 100);
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleSave = () => { setEditing(null); fetchPosts(); };
  const handleDelete = async (post) => {
    setDeleting(post.id);
    await base44.entities.BlogPost.delete(post.id);
    setDeleting(null);
    fetchPosts();
  };
  const handleArchive = async (post) => {
    await base44.entities.BlogPost.update(post.id, { status: "Archived" });
    fetchPosts();
  };
  const handlePublish = async (post) => {
    await base44.entities.BlogPost.update(post.id, { status: "Published" });
    fetchPosts();
  };

  if (editing !== null) {
    return (
      <BlogPostEditor
        post={editing === "new" ? null : editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />
    );
  }

  const statuses = ["All", "Published", "Draft", "Archived"];
  const filtered = posts.filter(p =>
    (filter === "All" || p.status === filter) &&
    (!search || p.title?.toLowerCase().includes(search.toLowerCase()) || (p.category || "").toLowerCase().includes(search.toLowerCase()))
  );

  const counts = { All: posts.length, Published: posts.filter(p => p.status === "Published").length, Draft: posts.filter(p => p.status === "Draft").length, Archived: posts.filter(p => p.status === "Archived").length };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#f8fbff", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${DARK}, #1a3a5c)`, padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h1 style={{ color: "#fff", fontWeight: 900, fontSize: "20px", margin: 0 }}>Blog CMS</h1>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "12px", margin: "2px 0 0" }}>Go-Get Knowledge Hub — Admin</p>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <a href="/Blog" target="_blank" style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", padding: "8px 16px", borderRadius: "8px", textDecoration: "none", fontSize: "13px", fontWeight: 600 }}>View Blog →</a>
          <button onClick={onLogout} style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.2)", padding: "8px 16px", borderRadius: "8px", cursor: "pointer", fontSize: "13px" }}>Logout</button>
        </div>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "28px 20px" }}>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "14px", marginBottom: "28px" }}>
          {[
            { label: "Total Posts", val: counts.All, color: BLUE },
            { label: "Published", val: counts.Published, color: "#059669" },
            { label: "Drafts", val: counts.Draft, color: "#d97706" },
            { label: "Archived", val: counts.Archived, color: "#6b7280" },
          ].map(s => (
            <div key={s.label} style={{ background: "#fff", borderRadius: "12px", padding: "18px 20px", border: "2px solid #e8f0fe", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: "28px", fontWeight: 900, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: "12px", color: "#666", fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div style={{ display: "flex", gap: "12px", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", marginBottom: "20px" }}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {statuses.map(s => (
              <button key={s} onClick={() => setFilter(s)}
                style={{ padding: "7px 16px", borderRadius: "50px", border: `2px solid ${filter === s ? BLUE : "#e0eeff"}`, background: filter === s ? BLUE : "#fff", color: filter === s ? "#fff" : "#555", fontWeight: 700, fontSize: "12px", cursor: "pointer" }}>
                {s} {counts[s] !== undefined ? `(${counts[s]})` : ""}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search posts..." style={{ padding: "9px 14px", borderRadius: "8px", border: "2px solid #e2e8f0", fontSize: "13px", outline: "none", width: "200px" }} />
            <button onClick={() => setEditing("new")}
              style={{ background: "linear-gradient(135deg, #1a73b5, #17a2b8)", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "8px", fontWeight: 800, fontSize: "13px", cursor: "pointer", whiteSpace: "nowrap" }}>
              + New Post
            </button>
          </div>
        </div>

        {/* Posts table */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "60px", color: "#888" }}>Loading posts...</div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px", color: "#888", background: "#fff", borderRadius: "16px", border: "2px solid #e8f0fe" }}>
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>📭</div>
            <p>No posts found. <button onClick={() => setEditing("new")} style={{ color: BLUE, background: "none", border: "none", fontWeight: 700, cursor: "pointer" }}>Create your first post →</button></p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {filtered.map(post => (
              <div key={post.id} style={{ background: "#fff", borderRadius: "14px", border: "2px solid #e8f0fe", padding: "18px 22px", display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                {/* Featured image thumbnail */}
                {post.featured_image_url ? (
                  <img src={post.featured_image_url} alt="" style={{ width: "56px", height: "42px", borderRadius: "8px", objectFit: "cover", flexShrink: 0 }} onError={e => e.target.style.display = "none"} />
                ) : (
                  <div style={{ width: "56px", height: "42px", borderRadius: "8px", background: `${CAT_COLORS[post.category] || BLUE}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", flexShrink: 0 }}>
                    📄
                  </div>
                )}

                {/* Post info */}
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "4px" }}>
                    <span style={{ fontWeight: 800, fontSize: "14px", color: DARK }}>{post.title || "Untitled"}</span>
                    {post.featured && <span style={{ background: GOLD, color: DARK, fontSize: "9px", fontWeight: 900, padding: "2px 8px", borderRadius: "50px" }}>FEATURED</span>}
                  </div>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", fontSize: "11px", color: "#888" }}>
                    {post.category && <span style={{ background: `${CAT_COLORS[post.category] || BLUE}22`, color: CAT_COLORS[post.category] || BLUE, fontWeight: 700, padding: "2px 8px", borderRadius: "50px" }}>{post.category}</span>}
                    <span>{post.read_time_minutes || "?"} min read</span>
                    {post.author && <span>by {post.author}</span>}
                    <span>{new Date(post.created_date || Date.now()).toLocaleDateString("en-CA")}</span>
                  </div>
                  {post.excerpt && <p style={{ color: "#666", fontSize: "12px", margin: "6px 0 0", lineHeight: 1.4 }}>{post.excerpt.slice(0, 100)}{post.excerpt.length > 100 ? "..." : ""}</p>}
                </div>

                {/* Status badge */}
                <div style={{ background: `${STATUS_COLORS[post.status] || "#888"}18`, color: STATUS_COLORS[post.status] || "#888", fontWeight: 800, fontSize: "11px", padding: "5px 14px", borderRadius: "50px", whiteSpace: "nowrap" }}>
                  {post.status}
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                  <button onClick={() => setEditing(post)}
                    style={{ background: BLUE, color: "#fff", border: "none", padding: "7px 14px", borderRadius: "7px", cursor: "pointer", fontWeight: 700, fontSize: "12px" }}>
                    Edit
                  </button>
                  {post.status !== "Published" && (
                    <button onClick={() => handlePublish(post)}
                      style={{ background: "#059669", color: "#fff", border: "none", padding: "7px 14px", borderRadius: "7px", cursor: "pointer", fontWeight: 700, fontSize: "12px" }}>
                      Publish
                    </button>
                  )}
                  {post.status !== "Archived" && (
                    <button onClick={() => handleArchive(post)}
                      style={{ background: "#fff", color: "#6b7280", border: "2px solid #e2e8f0", padding: "7px 14px", borderRadius: "7px", cursor: "pointer", fontWeight: 700, fontSize: "12px" }}>
                      Archive
                    </button>
                  )}
                  <button onClick={() => handleDelete(post)} disabled={deleting === post.id}
                    style={{ background: "#fff", color: "#dc2626", border: "2px solid #fee2e2", padding: "7px 14px", borderRadius: "7px", cursor: "pointer", fontWeight: 700, fontSize: "12px" }}>
                    {deleting === post.id ? "..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}