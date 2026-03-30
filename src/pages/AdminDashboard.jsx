import { useState, useEffect } from "react";
import { Lead, BlogPost } from "@/api/entities";

const DARK = "#0d2137"; const BLUE = "#1a73b5"; const TEAL = "#0e7fa8"; const GOLD = "#f5c842";
const SC = { "New":{bg:"#fef3c7",text:"#92400e",border:"#fcd34d"}, "Contacted":{bg:"#dbeafe",text:"#1e40af",border:"#93c5fd"}, "Qualified":{bg:"#d1fae5",text:"#065f46",border:"#6ee7b7"}, "Converted":{bg:"#dcfce7",text:"#14532d",border:"#86efac"}, "Not Eligible":{bg:"#fee2e2",text:"#991b1b",border:"#fca5a5"} };
const ADMIN_PASS = "goget2026admin";

export default function AdminDashboard() {
  const [auth, setAuth] = useState(false);
  const [pass, setPass] = useState(""); const [passErr, setPassErr] = useState(false);
  const [tab, setTab] = useState("leads");
  const [leads, setLeads] = useState([]); const [posts, setPosts] = useState([]);
  const [loadL, setLoadL] = useState(true); const [loadP, setLoadP] = useState(true);
  const [filterS, setFilterS] = useState("All"); const [filterT, setFilterT] = useState("All");
  const [selLead, setSelLead] = useState(null);
  const [editPost, setEditPost] = useState(null); const [newPost, setNewPost] = useState(false);
  const [pf, setPf] = useState({ title:"",slug:"",excerpt:"",content:"",category:"Tax Tips",tags:"",author:"",status:"Draft",featured:false,read_time_minutes:5,seo_title:"",seo_description:"" });
  const [saving, setSaving] = useState(false); const [saved, setSaved] = useState(false);
  const [note, setNote] = useState(""); const [updStat, setUpdStat] = useState(null);

  useEffect(() => { if(sessionStorage.getItem("goget_admin_auth")==="true") setAuth(true); }, []);
  useEffect(() => {
    if(!auth) return;
    Lead.list().then(d=>{ setLeads(d.sort((a,b)=>new Date(b.created_date)-new Date(a.created_date))); setLoadL(false); });
    BlogPost.list().then(d=>{ setPosts(d.sort((a,b)=>new Date(b.created_date)-new Date(a.created_date))); setLoadP(false); });
  }, [auth]);

  const login = e => { e.preventDefault(); if(pass===ADMIN_PASS){ setAuth(true); sessionStorage.setItem("goget_admin_auth","true"); } else { setPassErr(true); setTimeout(()=>setPassErr(false),2000); } };
  const updateStat = async (lead, s) => { setUpdStat(lead.id); await Lead.update(lead.id,{status:s}); setLeads(p=>p.map(l=>l.id===lead.id?{...l,status:s}:l)); if(selLead?.id===lead.id) setSelLead(sl=>({...sl,status:s})); setUpdStat(null); };
  const saveNote = async () => { if(!note.trim()||!selLead) return; const updated={notes:(selLead.notes?selLead.notes+"\n":"")+`[${new Date().toLocaleString()}] ${note}`}; await Lead.update(selLead.id,updated); setSelLead(sl=>({...sl,...updated})); setLeads(p=>p.map(l=>l.id===selLead.id?{...l,...updated}:l)); setNote(""); };
  const savePost = async () => { setSaving(true); const data={...pf,slug:pf.slug||pf.title.toLowerCase().replace(/[^a-z0-9]+/g,"-")}; if(editPost){ await BlogPost.update(editPost.id,data); setPosts(p=>p.map(x=>x.id===editPost.id?{...x,...data}:x)); } else { const c=await BlogPost.create(data); setPosts(p=>[c,...p]); } setSaving(false); setSaved(true); setTimeout(()=>{setSaved(false);setEditPost(null);setNewPost(false);},1500); };
  const delPost = async id => { if(!window.confirm("Delete this post?")) return; await BlogPost.delete(id); setPosts(p=>p.filter(x=>x.id!==id)); };

  const filtLeads = leads.filter(l=>(filterS==="All"||l.status===filterS)&&(filterT==="All"||l.lead_type===filterT));
  const stats = { total:leads.length, new:leads.filter(l=>l.status==="New").length, book:leads.filter(l=>l.lead_type==="Booking Request").length, conv:leads.filter(l=>l.status==="Converted").length };

  if(!auth) return (
    <div style={{ fontFamily:"'Segoe UI',system-ui,sans-serif", minHeight:"100vh", background:"#f0f4ff", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ background:"#fff", borderRadius:"20px", padding:"48px 36px", boxShadow:"0 20px 60px rgba(0,0,0,0.12)", maxWidth:"380px", width:"100%", textAlign:"center" }}>
        <div style={{ background:"linear-gradient(135deg,#1a73b5,#17a2b8)", borderRadius:"14px", width:"56px", height:"56px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"26px", margin:"0 auto 20px" }}>🔐</div>
        <h2 style={{ fontWeight:900, color:DARK, fontSize:"22px", marginBottom:"6px" }}>Admin Access Only</h2>
        <p style={{ color:"#6B7280", fontSize:"13px", marginBottom:"24px" }}>Go-Get CRM & Lead Management — Staff Only</p>
        <form onSubmit={login} style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
          <input type="password" placeholder="Admin password" value={pass} onChange={e=>setPass(e.target.value)} required
            style={{ padding:"13px 16px", borderRadius:"10px", border:`2px solid ${passErr?"#fc8181":"#E5E7EB"}`, fontSize:"14px", outline:"none", textAlign:"center", letterSpacing:"4px" }}
            onFocus={e=>e.target.style.border="2px solid #1a73b5"} onBlur={e=>e.target.style.border=`2px solid ${passErr?"#fc8181":"#E5E7EB"}`} />
          {passErr && <p style={{ color:"#e53e3e",fontSize:"13px",margin:0 }}>Incorrect password.</p>}
          <button type="submit" style={{ background:"linear-gradient(135deg,#1a73b5,#17a2b8)", color:"#fff", fontWeight:900, fontSize:"15px", padding:"14px", borderRadius:"10px", border:"none", cursor:"pointer" }}>Enter Dashboard →</button>
        </form>
        <a href="/" style={{ display:"block", marginTop:"16px", color:"#6B7280", fontSize:"12px", textDecoration:"none" }}>← Back to Website</a>
      </div>
    </div>
  );

  if(editPost||newPost) return (
    <div style={{ fontFamily:"'Segoe UI',system-ui,sans-serif", minHeight:"100vh", background:"#f0f4ff" }}>
      <div style={{ background:DARK, padding:"12px 20px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ fontWeight:900, color:"#fff", fontSize:"16px" }}>📝 {editPost?"Edit Post":"New Blog Post"}</div>
        <div style={{ display:"flex", gap:"10px" }}>
          <button onClick={()=>{setEditPost(null);setNewPost(false);}} style={{ background:"rgba(255,255,255,0.1)", border:"none", color:"#fff", padding:"8px 16px", borderRadius:"8px", cursor:"pointer", fontWeight:600 }}>Cancel</button>
          <button onClick={savePost} disabled={saving} style={{ background:saved?"#48bb78":GOLD, color:DARK, fontWeight:900, padding:"8px 20px", borderRadius:"8px", border:"none", cursor:"pointer" }}>{saving?"Saving...":saved?"✅ Saved!":"Save Post"}</button>
        </div>
      </div>
      <div style={{ maxWidth:"920px", margin:"0 auto", padding:"28px 16px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 310px", gap:"20px" }}>
          <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
            <input placeholder="Post Title *" value={pf.title} onChange={e=>setPf({...pf,title:e.target.value})} style={{ padding:"13px 16px",borderRadius:"10px",border:"2px solid #E5E7EB",fontSize:"16px",fontWeight:700,outline:"none" }} />
            <input placeholder="Excerpt / Subtitle" value={pf.excerpt} onChange={e=>setPf({...pf,excerpt:e.target.value})} style={{ padding:"13px 16px",borderRadius:"10px",border:"2px solid #E5E7EB",fontSize:"14px",outline:"none" }} />
            <div style={{ background:"#fff", borderRadius:"10px", border:"2px solid #E5E7EB" }}>
              <div style={{ padding:"8px 12px", borderBottom:"1px solid #f0f4ff", fontSize:"11px", color:"#6B7280", fontWeight:700 }}>CONTENT — Use ## H2, ### H3, - bullet, *italic*, --- divider</div>
              <textarea placeholder="Write your article here..." value={pf.content} onChange={e=>setPf({...pf,content:e.target.value})} rows={20} style={{ width:"100%",padding:"14px 16px",border:"none",fontSize:"14px",outline:"none",resize:"vertical",fontFamily:"monospace",lineHeight:1.7,boxSizing:"border-box",borderRadius:"0 0 8px 8px" }} />
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
            <div style={{ background:"#fff", borderRadius:"12px", padding:"18px", border:"2px solid #E5E7EB" }}>
              <div style={{ fontWeight:800, color:DARK, fontSize:"13px", marginBottom:"12px" }}>Publishing</div>
              <select value={pf.status} onChange={e=>setPf({...pf,status:e.target.value})} style={{ width:"100%",padding:"10px 12px",borderRadius:"8px",border:"2px solid #E5E7EB",fontSize:"13px",marginBottom:"10px",outline:"none" }}>
                <option>Draft</option><option>Published</option>
              </select>
              <select value={pf.category} onChange={e=>setPf({...pf,category:e.target.value})} style={{ width:"100%",padding:"10px 12px",borderRadius:"8px",border:"2px solid #E5E7EB",fontSize:"13px",marginBottom:"10px",outline:"none" }}>
                {["Tax Tips","Bookkeeping","Payroll","Incorporation","CRA Updates","Business Growth","Saskatchewan News"].map(c=><option key={c}>{c}</option>)}
              </select>
              <input placeholder="Author name" value={pf.author} onChange={e=>setPf({...pf,author:e.target.value})} style={{ width:"100%",padding:"10px 12px",borderRadius:"8px",border:"2px solid #E5E7EB",fontSize:"13px",marginBottom:"10px",outline:"none",boxSizing:"border-box" }} />
              <input placeholder="Read time (min)" type="number" value={pf.read_time_minutes} onChange={e=>setPf({...pf,read_time_minutes:parseInt(e.target.value)})} style={{ width:"100%",padding:"10px 12px",borderRadius:"8px",border:"2px solid #E5E7EB",fontSize:"13px",marginBottom:"10px",outline:"none",boxSizing:"border-box" }} />
              <label style={{ display:"flex",alignItems:"center",gap:"8px",fontSize:"13px",fontWeight:600,cursor:"pointer" }}>
                <input type="checkbox" checked={pf.featured} onChange={e=>setPf({...pf,featured:e.target.checked})} /> ⭐ Featured post
              </label>
            </div>
            <div style={{ background:"#fff", borderRadius:"12px", padding:"18px", border:"2px solid #E5E7EB" }}>
              <div style={{ fontWeight:800, color:DARK, fontSize:"13px", marginBottom:"12px" }}>SEO</div>
              <input placeholder="SEO Title (50-60 chars)" value={pf.seo_title} onChange={e=>setPf({...pf,seo_title:e.target.value})} style={{ width:"100%",padding:"10px 12px",borderRadius:"8px",border:"2px solid #E5E7EB",fontSize:"12px",marginBottom:"10px",outline:"none",boxSizing:"border-box" }} />
              <textarea placeholder="Meta Description (150-160 chars)" value={pf.seo_description} onChange={e=>setPf({...pf,seo_description:e.target.value})} rows={3} style={{ width:"100%",padding:"10px 12px",borderRadius:"8px",border:"2px solid #E5E7EB",fontSize:"12px",marginBottom:"10px",outline:"none",resize:"vertical",fontFamily:"inherit",boxSizing:"border-box" }} />
              <input placeholder="Tags (comma-separated)" value={pf.tags} onChange={e=>setPf({...pf,tags:e.target.value})} style={{ width:"100%",padding:"10px 12px",borderRadius:"8px",border:"2px solid #E5E7EB",fontSize:"12px",outline:"none",boxSizing:"border-box" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ fontFamily:"'Segoe UI',system-ui,sans-serif", minHeight:"100vh", background:"#f0f4ff" }}>
      <div style={{ background:DARK, padding:"12px 20px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"8px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
          <div style={{ background:"linear-gradient(135deg,#1a73b5,#17a2b8)", borderRadius:"8px", width:"34px", height:"34px", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:"16px" }}>G</div>
          <div><div style={{ fontWeight:900, color:"#fff", fontSize:"15px", lineHeight:1 }}>GO-GET Admin</div><div style={{ fontSize:"10px", color:"rgba(255,255,255,0.5)" }}>CRM & Lead Management</div></div>
        </div>
        <div style={{ display:"flex", gap:"8px", alignItems:"center" }}>
          <a href="/" style={{ color:"rgba(255,255,255,0.6)",fontSize:"12px",textDecoration:"none" }}>← Website</a>
          <a href="/blog" style={{ color:"rgba(255,255,255,0.6)",fontSize:"12px",textDecoration:"none" }}>Blog →</a>
          <button onClick={()=>{sessionStorage.removeItem("goget_admin_auth");setAuth(false);}} style={{ background:"rgba(255,255,255,0.1)",border:"none",color:"#fff",padding:"6px 14px",borderRadius:"6px",cursor:"pointer",fontSize:"12px" }}>Logout</button>
        </div>
      </div>

      {/* STATS */}
      <div style={{ background:"linear-gradient(135deg,#0d2137,#1a3a5c)", padding:"18px 20px 22px" }}>
        <div style={{ maxWidth:"1200px", margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(150px, 1fr))", gap:"12px" }}>
          {[{icon:"👥",label:"Total Leads",value:stats.total,color:"#fff"},{icon:"🔴",label:"New",value:stats.new,color:GOLD},{icon:"📅",label:"Bookings",value:stats.book,color:"#86efac"},{icon:"✅",label:"Converted",value:stats.conv,color:"#6ee7b7"},{icon:"📝",label:"Blog Posts",value:posts.length,color:"#a5b4fc"},{icon:"🌐",label:"Published",value:posts.filter(p=>p.status==="Published").length,color:"#93c5fd"}].map(s=>(
            <div key={s.label} style={{ background:"rgba(255,255,255,0.07)", borderRadius:"12px", padding:"14px 16px", border:"1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ fontSize:"18px", marginBottom:"4px" }}>{s.icon}</div>
              <div style={{ fontSize:"26px", fontWeight:900, color:s.color, lineHeight:1 }}>{s.value}</div>
              <div style={{ fontSize:"11px", color:"rgba(255,255,255,0.55)", marginTop:"3px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* TABS */}
      <div style={{ background:"#fff", borderBottom:"2px solid #E5E7EB", padding:"0 20px", display:"flex", gap:"4px" }}>
        {[{id:"leads",label:"👥 Leads & Bookings"},{id:"magnets",label:"🧲 Lead Magnets"},{id:"blog",label:"📝 Blog Manager"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:"14px 20px", border:"none", borderBottom:tab===t.id?`3px solid ${BLUE}`:"3px solid transparent", background:"none", cursor:"pointer", fontWeight:tab===t.id?800:600, color:tab===t.id?BLUE:"#666", fontSize:"14px", marginBottom:"-2px" }}>{t.label}</button>
        ))}
      </div>

      <div style={{ maxWidth:"1200px", margin:"0 auto", padding:"20px 16px 60px" }}>
        {tab==="leads" && (
          <div style={{ display:"grid", gridTemplateColumns:selLead?"1fr 360px":"1fr", gap:"20px" }}>
            <div>
              <div style={{ display:"flex", gap:"8px", flexWrap:"wrap", marginBottom:"14px", alignItems:"center" }}>
                <span style={{ fontWeight:700, color:DARK, fontSize:"13px" }}>Filter:</span>
                {["All","New","Contacted","Qualified","Converted","Not Eligible"].map(s=>(
                  <button key={s} onClick={()=>setFilterS(s)} style={{ background:filterS===s?BLUE:"#fff", color:filterS===s?"#fff":"#6B7280", border:`1px solid ${filterS===s?BLUE:"#ddd"}`, borderRadius:"50px", padding:"5px 12px", fontSize:"11px", fontWeight:700, cursor:"pointer" }}>{s}</button>
                ))}
                <select value={filterT} onChange={e=>setFilterT(e.target.value)} style={{ padding:"6px 12px",borderRadius:"8px",border:"1px solid #ddd",fontSize:"12px",outline:"none" }}>
                  <option value="All">All Types</option>
                  {["Contact Form","Lead Magnet","Booking Request","Offer 149","Qualify Form"].map(t=><option key={t}>{t}</option>)}
                </select>
                <span style={{ color:"#6B7280",fontSize:"12px" }}>{filtLeads.length} records</span>
              </div>
              {loadL ? <div style={{ textAlign:"center",padding:"40px",color:"#6B7280" }}>Loading...</div>
              : filtLeads.length===0 ? <div style={{ textAlign:"center",padding:"40px",background:"#fff",borderRadius:"12px",color:"#6B7280" }}><div style={{ fontSize:"36px",marginBottom:"8px" }}>📭</div>No leads found.</div>
              : (
                <div style={{ background:"#fff", borderRadius:"14px", overflow:"hidden", border:"2px solid #E5E7EB" }}>
                  <div style={{ overflowX:"auto" }}>
                  <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"12px", minWidth:"700px" }}>
                    <thead>
                      <tr style={{ background:"#f8faff", borderBottom:"2px solid #E5E7EB" }}>
                        {["Name","Email / Phone","Type","Source","Preferred","Status","Action"].map(h=>(
                          <th key={h} style={{ padding:"11px 12px",textAlign:"left",fontWeight:800,color:DARK,fontSize:"11px",textTransform:"uppercase",letterSpacing:"0.5px",whiteSpace:"nowrap" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filtLeads.map((l,i)=>{
                        const s=SC[l.status]||SC["New"];
                        return (
                          <tr key={l.id} style={{ borderBottom:"1px solid #f0f4ff", background:selLead?.id===l.id?"#EFF6FF":i%2===0?"#fff":"#fafcff", cursor:"pointer" }} onClick={()=>setSelLead(l)}>
                            <td style={{ padding:"11px 12px",fontWeight:700,color:DARK }}>{l.name||"—"}</td>
                            <td style={{ padding:"11px 12px" }}>
                              <a href={`mailto:${l.email}`} style={{ color:BLUE,textDecoration:"none",display:"block",fontSize:"11px" }} onClick={e=>e.stopPropagation()}>{l.email||"—"}</a>
                              <a href={`tel:${l.phone}`} style={{ color:TEAL,textDecoration:"none",fontSize:"11px" }} onClick={e=>e.stopPropagation()}>{l.phone||"—"}</a>
                            </td>
                            <td style={{ padding:"11px 12px" }}><span style={{ background:"#EFF6FF",color:BLUE,fontSize:"10px",fontWeight:700,padding:"2px 8px",borderRadius:"50px" }}>{l.lead_type||"—"}</span></td>
                            <td style={{ padding:"11px 12px",color:"#6B7280",fontSize:"11px" }}>{l.source_page||"—"}</td>
                            <td style={{ padding:"11px 12px",color:"#6B7280",fontSize:"11px",whiteSpace:"nowrap" }}>{l.preferred_date?`${l.preferred_date} ${l.preferred_time||""}`.trim():"—"}</td>
                            <td style={{ padding:"11px 12px" }}><span style={{ background:s.bg,color:s.text,border:`1px solid ${s.border}`,fontSize:"10px",fontWeight:800,padding:"2px 8px",borderRadius:"50px" }}>{l.status||"New"}</span></td>
                            <td style={{ padding:"11px 12px" }} onClick={e=>e.stopPropagation()}>
                              <select value={l.status||"New"} onChange={e=>updateStat(l,e.target.value)} disabled={updStat===l.id} style={{ padding:"4px 8px",borderRadius:"6px",border:"1px solid #ddd",fontSize:"11px",cursor:"pointer",outline:"none" }}>
                                {["New","Contacted","Qualified","Converted","Not Eligible"].map(s=><option key={s}>{s}</option>)}
                              </select>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  </div>
                </div>
              )}
            </div>

            {selLead && (
              <div style={{ background:"#fff", borderRadius:"14px", border:"2px solid #E5E7EB", padding:"20px", alignSelf:"start", position:"sticky", top:"0" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"14px" }}>
                  <h3 style={{ fontWeight:900, color:DARK, fontSize:"16px" }}>{selLead.name}</h3>
                  <button onClick={()=>setSelLead(null)} style={{ background:"none",border:"none",fontSize:"18px",cursor:"pointer",color:"#6B7280" }}>✕</button>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:"7px", marginBottom:"14px" }}>
                  {[{label:"📧",value:selLead.email,href:`mailto:${selLead.email}`},{label:"📞",value:selLead.phone,href:`tel:${selLead.phone}`},{label:"🏢",value:selLead.business_name},{label:"🔧",value:selLead.business_type},{label:"📥",value:selLead.lead_type},{label:"📍",value:selLead.source_page},{label:"📅",value:selLead.preferred_date?`${selLead.preferred_date} ${selLead.preferred_time||""}`.trim():null},{label:"📆",value:new Date(selLead.created_date).toLocaleString()}].filter(f=>f.value).map(f=>(
                    <div key={f.label} style={{ display:"flex", gap:"8px" }}>
                      <span style={{ color:"#6B7280",fontSize:"12px",minWidth:"22px" }}>{f.label}</span>
                      {f.href?<a href={f.href} style={{ color:BLUE,fontSize:"12px",fontWeight:700,textDecoration:"none" }}>{f.value}</a>:<span style={{ color:DARK,fontSize:"12px",fontWeight:600 }}>{f.value}</span>}
                    </div>
                  ))}
                </div>
                {selLead.message && <div style={{ background:"#f8faff",borderRadius:"8px",padding:"10px 12px",marginBottom:"12px" }}><div style={{ fontSize:"10px",fontWeight:700,color:"#6B7280",marginBottom:"4px" }}>MESSAGE</div><p style={{ fontSize:"12px",color: "#374151",margin:0,lineHeight:1.5 }}>{selLead.message}</p></div>}
                {selLead.notes && <div style={{ background:"#fffbeb",border:"1px solid #fcd34d",borderRadius:"8px",padding:"10px 12px",marginBottom:"12px" }}><div style={{ fontSize:"10px",fontWeight:700,color:"#92400e",marginBottom:"4px" }}>NOTES</div>{selLead.notes.split("\n").map((n,i)=><p key={i} style={{ fontSize:"11px",color:"#6B7280",margin:"2px 0" }}>{n}</p>)}</div>}
                <div style={{ marginBottom:"12px" }}>
                  <div style={{ fontSize:"11px",fontWeight:700,color:"#6B7280",marginBottom:"6px" }}>UPDATE STATUS</div>
                  <div style={{ display:"flex",flexWrap:"wrap",gap:"5px" }}>
                    {["New","Contacted","Qualified","Converted","Not Eligible"].map(s=>{const c=SC[s];return(<button key={s} onClick={()=>updateStat(selLead,s)} style={{ background:selLead.status===s?c.bg:"#f8f8f8",color:selLead.status===s?c.text:"#6B7280",border:`1px solid ${selLead.status===s?c.border:"#ddd"}`,borderRadius:"50px",padding:"4px 10px",fontSize:"10px",fontWeight:700,cursor:"pointer" }}>{s}</button>);})}</div>
                </div>
                <div style={{ display:"flex", gap:"6px", marginBottom:"10px" }}>
                  <input type="text" placeholder="Add a note..." value={note} onChange={e=>setNote(e.target.value)} style={{ flex:1,padding:"8px 12px",borderRadius:"8px",border:"1px solid #ddd",fontSize:"12px",outline:"none" }} onKeyDown={e=>e.key==="Enter"&&saveNote()} />
                  <button onClick={saveNote} style={{ background:BLUE,color:"#fff",border:"none",borderRadius:"8px",padding:"8px 12px",cursor:"pointer",fontWeight:700,fontSize:"12px" }}>+</button>
                </div>
                <div style={{ display:"flex", gap:"8px" }}>
                  <a href={`mailto:${selLead.email}`} style={{ flex:1,background:"#EFF6FF",color:BLUE,border:"1px solid #dbeafe",borderRadius:"8px",padding:"9px",textAlign:"center",textDecoration:"none",fontWeight:700,fontSize:"12px" }}>📧 Email</a>
                  <a href={`tel:${selLead.phone}`} style={{ flex:1,background:"#f0fdf4",color:"#15803d",border:"1px solid #bbf7d0",borderRadius:"8px",padding:"9px",textAlign:"center",textDecoration:"none",fontWeight:700,fontSize:"12px" }}>📞 Call</a>
                </div>
              </div>
            )}
          </div>
        )}

        {tab==="magnets" && (
          <div>
            <h2 style={{ fontWeight:900, color:DARK, fontSize:"18px", marginBottom:"8px" }}>🧲 Lead Magnet Hub</h2>
            <p style={{ color:"#666", fontSize:"13px", marginBottom:"24px" }}>All active lead capture pages — click any to view its leads, or visit the live page.</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(260px, 1fr))", gap:"16px", marginBottom:"32px" }}>
              {[
                { icon:"📋", title:"Free Tax Checklist", desc:"Homepage lead magnet — SK business tax checklist download", type:"Lead Magnet", page:"/Home#contact", color:"#1a73b5" },
                { icon:"📅", title:"Book a Consultation", desc:"Free 30-min consultation booking — online or in-person", type:"Booking Request", page:"/book", color:"#0e7fa8" },
                { icon:"🔥", title:"$149 Promo Offer", desc:"Exclusive offer for sole proprietors & self-employed in SK", type:"Offer 149", page:"/offer149", color:"#c0392b" },
                { icon:"🌿", title:"Indigenous Business Form", desc:"Dedicated form for First Nations & Métis business owners", type:"Contact Form", page:"/indigenous", color:"#2d6a4f" },
                { icon:"🚗", title:"Automotive Industry", desc:"Repair shops, dealerships & parts suppliers enquiry", type:"Contact Form", page:"/automotive", color:"#6c3483" },
                { icon:"🏗️", title:"Construction & Real Estate", desc:"Builders, developers & real estate investors enquiry", type:"Contact Form", page:"/construction", color:"#d35400" },
                { icon:"🔧", title:"Independent Contractors", desc:"Plumbers, electricians, HVAC, painters & more", type:"Contact Form", page:"/contractors", color:"#1a5276" },
                { icon:"🏠", title:"Care Homes", desc:"Assisted living & SK care facility enquiries", type:"Contact Form", page:"/carehomes", color:"#117a65" },
                { icon:"🏋️", title:"Gym, Fitness & Beauty", desc:"Gyms, yoga studios, salons & spas enquiries", type:"Contact Form", page:"/gyms", color:"#884ea0" },
                { icon:"🍽️", title:"Restaurant & Retail", desc:"Restaurants, cafés & retail store enquiries", type:"Contact Form", page:"/restaurants", color:"#c0392b" },
              ].map(m => {
                const count = leads.filter(l => m.type === "Booking Request" ? l.lead_type === "Booking Request" : m.type === "Offer 149" ? l.lead_type === "Offer 149" : m.type === "Lead Magnet" ? l.lead_type === "Lead Magnet" : l.source_page === m.page.replace("/","")).length;
                return (
                  <div key={m.title} style={{ background:"#fff", borderRadius:"14px", padding:"20px", border:"2px solid #E5E7EB", boxShadow:"0 2px 8px rgba(0,0,0,0.05)", transition:"all 0.2s" }}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor=m.color;e.currentTarget.style.boxShadow=`0 6px 20px rgba(0,0,0,0.1)`;}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor="#E5E7EB";e.currentTarget.style.boxShadow="0 2px 8px rgba(0,0,0,0.05)";}}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"10px" }}>
                      <div style={{ fontSize:"28px" }}>{m.icon}</div>
                      <span style={{ background:m.color, color:"#fff", fontSize:"10px", fontWeight:800, padding:"3px 10px", borderRadius:"50px" }}>{count} leads</span>
                    </div>
                    <div style={{ fontWeight:800, color:DARK, fontSize:"14px", marginBottom:"4px" }}>{m.title}</div>
                    <div style={{ color:"#6B7280", fontSize:"12px", lineHeight:1.5, marginBottom:"14px" }}>{m.desc}</div>
                    <div style={{ display:"flex", gap:"8px" }}>
                      <button onClick={()=>{setTab("leads");setFilterT(m.type==="Booking Request"?"Booking Request":m.type==="Offer 149"?"Offer 149":m.type==="Lead Magnet"?"Lead Magnet":"Contact Form");}}
                        style={{ flex:1, background:"#EFF6FF", color:m.color, border:`1px solid ${m.color}`, borderRadius:"8px", padding:"7px 10px", fontSize:"11px", fontWeight:800, cursor:"pointer" }}>
                        View Leads →
                      </button>
                      <a href={m.page} target="_blank" rel="noopener noreferrer"
                        style={{ background:m.color, color:"#fff", border:"none", borderRadius:"8px", padding:"7px 14px", fontSize:"11px", fontWeight:800, cursor:"pointer", textDecoration:"none" }}>
                        Live Page ↗
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary stats by lead type */}
            <div style={{ background:"#fff", borderRadius:"14px", padding:"24px", border:"2px solid #E5E7EB" }}>
              <h3 style={{ fontWeight:900, color:DARK, fontSize:"15px", marginBottom:"16px" }}>📊 Leads by Source</h3>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(180px, 1fr))", gap:"12px" }}>
                {["Contact Form","Lead Magnet","Booking Request","Offer 149","Qualify Form"].map(t => {
                  const c = leads.filter(l=>l.lead_type===t).length;
                  return (
                    <div key={t} style={{ background:"#f8faff", borderRadius:"10px", padding:"14px 16px", border:"1px solid #E5E7EB" }}>
                      <div style={{ fontWeight:900, color:BLUE, fontSize:"22px" }}>{c}</div>
                      <div style={{ color:"#6B7280", fontSize:"12px", fontWeight:700 }}>{t}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab==="blog" && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"16px" }}>
              <h2 style={{ fontWeight:900, color:DARK, fontSize:"18px" }}>Blog Posts ({posts.length})</h2>
              <button onClick={()=>{setPf({title:"",slug:"",excerpt:"",content:"",category:"Tax Tips",tags:"",author:"",status:"Draft",featured:false,read_time_minutes:5,seo_title:"",seo_description:""});setEditPost(null);setNewPost(true);}} style={{ background:BLUE,color:"#fff",fontWeight:900,padding:"11px 22px",borderRadius:"10px",border:"none",cursor:"pointer",fontSize:"14px" }}>+ New Post</button>
            </div>
            {loadP ? <div style={{ textAlign:"center",padding:"40px",color:"#6B7280" }}>Loading...</div>
            : posts.map(p=>(
              <div key={p.id} style={{ background:"#fff",borderRadius:"12px",padding:"16px 20px",border:"2px solid #E5E7EB",display:"flex",alignItems:"center",gap:"14px",flexWrap:"wrap",marginBottom:"10px" }}>
                <div style={{ flex:1, minWidth:"200px" }}>
                  <div style={{ display:"flex",gap:"6px",alignItems:"center",marginBottom:"4px" }}>
                    <span style={{ background:p.status==="Published"?"#dcfce7":"#fef3c7",color:p.status==="Published"?"#15803d":"#92400e",fontSize:"10px",fontWeight:800,padding:"2px 8px",borderRadius:"50px" }}>{p.status}</span>
                    <span style={{ background:"#EFF6FF",color:BLUE,fontSize:"10px",fontWeight:700,padding:"2px 8px",borderRadius:"50px" }}>{p.category}</span>
                    {p.featured && <span style={{ background:"#fffbeb",color:"#92400e",fontSize:"10px",fontWeight:800,padding:"2px 8px",borderRadius:"50px" }}>⭐ Featured</span>}
                  </div>
                  <div style={{ fontWeight:800,color:DARK,fontSize:"14px" }}>{p.title}</div>
                  <div style={{ color:"#6B7280",fontSize:"11px",marginTop:"2px" }}>by {p.author||"Go-Get CPAs"} · {p.read_time_minutes||"?"}min · {new Date(p.created_date).toLocaleDateString()}</div>
                </div>
                <div style={{ display:"flex", gap:"8px" }}>
                  <button onClick={()=>{setPf({title:p.title,slug:p.slug||"",excerpt:p.excerpt||"",content:p.content||"",category:p.category||"Tax Tips",tags:p.tags||"",author:p.author||"",status:p.status||"Draft",featured:p.featured||false,read_time_minutes:p.read_time_minutes||5,seo_title:p.seo_title||"",seo_description:p.seo_description||""});setEditPost(p);setNewPost(false);}} style={{ background:"#EFF6FF",color:BLUE,border:"1px solid #dbeafe",borderRadius:"8px",padding:"8px 16px",cursor:"pointer",fontWeight:700,fontSize:"12px" }}>Edit</button>
                  <button onClick={()=>delPost(p.id)} style={{ background:"#fff5f5",color:"#e53e3e",border:"1px solid #fed7d7",borderRadius:"8px",padding:"8px 14px",cursor:"pointer",fontWeight:700,fontSize:"12px" }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
