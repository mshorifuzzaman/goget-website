import React from 'react';
import { useState } from "react";
import { Lead } from "@/api/entities";

const TEAL = "#0e7fa8";
const DARK = "#0d2137";
const GOLD = "#f5c842";

const TIME_SLOTS = [
  "10:00 AM","10:30 AM","11:00 AM","11:30 AM",
  "12:00 PM","1:00 PM","1:30 PM","2:00 PM",
  "2:30 PM","3:00 PM","3:30 PM","4:00 PM","4:30 PM","5:00 PM"
];

const SERVICES = [
  "Bookkeeping & Reconciliation","Payroll Setup & Management",
  "T1 Personal Tax Return","T2 Corporate Tax Return",
  "GST/PST Filing","Business Incorporation",
  "Catch-Up Bookkeeping","CRA Audit Support",
  "QBO / Xero Setup","vCFO / Business Advisory",
  "Not sure — I need guidance"
];

function getNext14Days() {
  React.useEffect(() => {
    document.title = "Book a Free Consultation | Go-Get Bookkeeping & Tax";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Book a free 15-minute consultation with Go-Get's bookkeeping and tax experts in Saskatoon or Regina. No obligation. Real people, real advice.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Book a Free Consultation | Go-Get Bookkeeping & Tax";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Book a free 15-minute consultation with Go-Get's bookkeeping and tax experts in Saskatoon or Regina. No obligation. Real people, real advice.";
  }, []);

  const days = [];
  const today = new Date();
  for (let i = 1; i <= 25; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() !== 0 && d.getDay() !== 6) days.push(d);
    if (days.length === 14) break;
  }
  return days;
}

const DAY_NAMES = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function Book() {
  const [step, setStep] = useState(1);
  const [meetType, setMeetType] = useState("online");
  const [location, setLocation] = useState("Saskatoon");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [form, setForm] = useState({ name:"", email:"", phone:"", business:"", service:"", message:"" });
  const [submitted, setSubmitted] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const [loading, setLoading] = useState(false);

  const days = getNext14Days();

  const inputStyle = { padding:"13px 16px", borderRadius:"10px", border:"2px solid #E5E7EB", fontSize:"14px", outline:"none", width:"100%", boxSizing:"border-box", fontFamily:"inherit" };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await Lead.create({
        name: form.name, email: form.email, phone: form.phone,
        business_name: form.business, business_type: form.service,
        message: form.message, lead_type: "Booking Request", status: "New",
        preferred_date: selectedDate ? selectedDate.toLocaleDateString("en-CA") : "",
        preferred_time: selectedTime || "",
        source_page: "Book",
        notes: `Meeting: ${meetType === "online" ? "Online (Google Meet)" : `In-Person - ${location}`}. Service: ${form.service}. Date: ${selectedDate?.toDateString()} at ${selectedTime}. Calendar: gogetca@gmail.com. Mandatory invitee: CEM@go-get.ca`
      });
    } catch(err) { console.error(err); }
    setLoading(false);
    setSubmitted(true);
  };

  const handleSkipSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await Lead.create({
        name: form.name, email: form.email, phone: form.phone,
        business_name: form.business, business_type: form.service,
        message: form.message, lead_type: "Contact Form", status: "New",
        source_page: "Book - Skip", notes: "Skipped booking — requested callback."
      });
    } catch(err) { console.error(err); }
    setLoading(false);
    setSubmitted(true);
    setSkipped(true);
  };

  const NAV = (
    <div style={{ background:DARK, padding:"10px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:"8px" }}>
      <a href="/" style={{ display:"flex", alignItems:"center", gap:"8px", textDecoration:"none" }}>
        <div style={{ background:"linear-gradient(135deg,#1a73b5,#17a2b8)", borderRadius:"7px", width:"30px", height:"30px", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:900, fontSize:"14px" }}>G</div>
        <div><div style={{ fontWeight:800, fontSize:"14px", color:"#fff", lineHeight:1 }}>GO-GET</div><div style={{ fontSize:"9px", color:"rgba(255,255,255,0.5)", letterSpacing:"1px" }}>BOOKKEEPING & TAX</div></div>
      </a>
      <div style={{ display:"flex", alignItems:"center", gap:"8px", flexWrap:"wrap" }}>
        {[{label:"← Home",href:"/"},{label:"Services",href:"/services"},{label:"Pricing",href:"/pricing"},{label:"Blog",href:"/blog"},{label:"About",href:"/about"}].map(l => (
          <a key={l.label} href={l.href} style={{ color:"rgba(255,255,255,0.75)", textDecoration:"none", fontSize:"12px", fontWeight:600, padding:"5px 10px", borderRadius:"6px" }}
            onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.1)"}
            onMouseLeave={e=>e.currentTarget.style.background="transparent"}>{l.label}</a>
        ))}
        <a href="/offer149" style={{ background:TEAL, color:GOLD, fontWeight:800, fontSize:"11px", padding:"5px 12px", borderRadius:"50px", textDecoration:"none" }}>🔥 $149 Offer</a>
      </div>
    </div>
  );

  const STEP_LABELS = ["Meeting Type","Pick a Date","Pick a Time","Your Details"];

  return (
    <div style={{ fontFamily:"'Segoe UI',system-ui,sans-serif", background:"#f7faff", minHeight:"100vh" }}>

      {/* Trust strip — team photo + membership badges */}
      <div style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB", padding: "20px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <img
              src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/f8f8c53d9_2FullTeam.jpg"
              alt="GO-GET Team"
              style={{ width: "56px", height: "56px", borderRadius: "50%", objectFit: "cover", border: "3px solid #1a73b5" }}
            />
            <div>
              <div style={{ fontWeight: 700, fontSize: "14px", color: "#0D2137" }}>You'll speak with one of our team</div>
              <div style={{ fontSize: "13px", color: "#6B7280" }}>Real people. Real expertise. No bots.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "6px 14px", display: "flex", alignItems: "center" }}>
              <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/d8fa081bf_image.png" alt="Saskatoon West Business Association" style={{ height: "28px", width: "auto", objectFit: "contain" }} />
            </div>
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: "8px", padding: "6px 14px", display: "flex", alignItems: "center" }}>
              <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/bf85836ca_image.png" alt="SK Chamber of Commerce" style={{ height: "28px", width: "auto", objectFit: "contain" }} />
            </div>
            <div style={{ fontSize: "12px", color: "#6B7280", fontWeight: 500 }}>500+ clients · Since 2021</div>
          </div>
        </div>
      </div>

      {NAV}
      

      {/* HEADER */}
      <div style={{ background:"url(https://media.base44.com/images/public/69c38c196a6014df3dfd524f/b89c8aff1_2FullTeam.jpg) center/cover no-repeat", padding:"48px 24px 40px", textAlign:"center" , position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: "rgba(8, 18, 38, 0.62)", zIndex: 0 }} />
        <div style={{ position: "relative", zIndex: 1 }}>
        <div style={{ display:"inline-block", background:"rgba(245,200,66,0.15)", border:"1px solid rgba(245,200,66,0.4)", borderRadius:"50px", padding:"6px 18px", marginBottom:"14px" }}>
          <span style={{ color:GOLD, fontSize:"12px", fontWeight:800, letterSpacing:"1px" }}>📅 FREE CONSULTATION BOOKING</span>
        </div>
        <h1 style={{ color:"#fff", fontSize:"clamp(24px,5vw,36px)", fontWeight:900, marginBottom:"10px" }}>Book Your Free 15-Minute Consultation</h1>
        <p style={{ color:"rgba(255,255,255,0.75)", fontSize:"15px", maxWidth:"520px", margin:"0 auto" }}>
          No obligation. A Go-Get CPA reviews your situation and tells you exactly how we can help.
        </p>
            <div style={{ marginTop: "10px" }}>
              <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(0,182,122,0.15)", border: "1px solid rgba(0,182,122,0.5)", borderRadius: "50px", padding: "5px 14px", textDecoration: "none" }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                <span style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}>★ 4.9 · 138 Reviews · Trustindex Verified</span>
              </a>
            </div>
        {!submitted && step < 5 && (
          <div style={{ display:"flex", justifyContent:"center", gap:"8px", marginTop:"24px", alignItems:"center", flexWrap:"wrap" }}>
            {STEP_LABELS.map((s,i) => (
              <div key={s} style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:"6px" }}>
                  <div style={{ width:"26px", height:"26px", borderRadius:"50%", background:step>i+1?"#48bb78":step===i+1?GOLD:"rgba(255,255,255,0.2)", color:step>i+1?"#fff":step===i+1?DARK:"rgba(255,255,255,0.5)", fontWeight:900, fontSize:"12px", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    {step>i+1?"✓":i+1}
                  </div>
                  <span style={{ color:step===i+1?"#fff":"rgba(255,255,255,0.5)", fontSize:"12px", fontWeight:step===i+1?700:400 }}>{s}</span>
                </div>
                {i<3 && <span style={{ color:"rgba(255,255,255,0.3)" }}>›</span>}
              </div>
            ))}
          </div>
        )}
      
        </div></div>

      <div style={{ maxWidth:"820px", margin:"0 auto", padding:"32px 16px 60px" }}>

        {submitted ? (
          <div style={{ background:"#fff", borderRadius:"20px", padding:"48px 32px", textAlign:"center", boxShadow:"0 8px 32px rgba(0,0,0,0.08)", border:"3px solid #48bb78" }}>
            <div style={{ fontSize:"64px", marginBottom:"16px" }}>🎉</div>
            <h2 style={{ color:"#22543d", fontWeight:900, fontSize:"26px", marginBottom:"10px" }}>{skipped ? "We'll Be In Touch!" : "You're All Set!"}</h2>
            <p style={{ color:"#276749", fontSize:"15px", maxWidth:"480px", margin:"0 auto 20px", lineHeight:1.7 }}>
              {skipped ? "A Go-Get CPA will contact you within 2 business hours." : "Your consultation request has been received. A Go-Get CPA will confirm your booking shortly."}
            </p>
            {!skipped && selectedDate && (
              <div style={{ background:"#f0fff4", borderRadius:"14px", padding:"16px 24px", marginBottom:"16px", display:"inline-block", textAlign:"left" }}>
                <div style={{ fontWeight:700, color:"#22543d", marginBottom:"4px" }}>📅 {selectedDate?.toDateString()}</div>
                <div style={{ fontWeight:700, color:"#22543d", marginBottom:"4px" }}>🕐 {selectedTime}</div>
                <div style={{ fontWeight:700, color:"#22543d" }}>{meetType==="online"?"💻 Online — Google Meet link sent to your email":` 📍 In-Person — ${location} office`}</div>
              </div>
            )}
            {meetType==="online" && !skipped && (
              <div style={{ background:"#E5E7EB", borderRadius:"10px", padding:"12px 16px", marginBottom:"14px" }}>
                <p style={{ color:"#1a73b5", fontSize:"13px", fontWeight:700, margin:0 }}>📧 A Google Meet invite will be sent to {form.email} from gogetca@gmail.com — check your inbox & spam.</p>
              </div>
            )}
            <p style={{ color:"#6B7280", fontSize:"13px", marginBottom:"20px" }}>Questions? <a href="tel:+13062275905" style={{ color:TEAL, fontWeight:700 }}>(306) 227-5905</a> · <a href="mailto:Info@Go-Get.ca" style={{ color:TEAL, fontWeight:700 }}>Info@Go-Get.ca</a></p>
            <div style={{ display:"flex", gap:"12px", justifyContent:"center", flexWrap:"wrap" }}>
              <a href="/" style={{ background:TEAL, color:"#fff", padding:"12px 24px", borderRadius:"10px", textDecoration:"none", fontWeight:700 }}>← Back to Home</a>
              <a href="/services" style={{ background:"#EFF6FF", color:DARK, padding:"12px 24px", borderRadius:"10px", textDecoration:"none", fontWeight:700, border:"2px solid #e0eeff" }}>Explore Services →</a>
            </div>
          </div>
        ) : (
          <div style={{ background:"#fff", borderRadius:"20px", boxShadow:"0 8px 32px rgba(0,0,0,0.08)", overflow:"hidden" }}>

            {/* STEP 1 — MEETING TYPE */}
            {step===1 && (
              <div style={{ padding:"32px" }}>
                <h2 style={{ fontSize:"20px", fontWeight:900, color:DARK, marginBottom:"6px" }}>💬 How Would You Like to Meet?</h2>
                <p style={{ color:"#666", fontSize:"13px", marginBottom:"24px" }}>Pick your preferred format. You can also skip booking and we'll contact you.</p>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px", marginBottom:"20px" }}>
                  {[{id:"online",icon:"💻",label:"Online (Google Meet)",sub:"Video call — link sent by email"},{id:"inperson",icon:"📍",label:"In-Person",sub:"Saskatoon or Regina office"}].map(mt => (
                    <button key={mt.id} onClick={()=>setMeetType(mt.id)}
                      style={{ background:meetType===mt.id?DARK:"#f8faff", border:`2px solid ${meetType===mt.id?DARK:"#E5E7EB"}`, borderRadius:"14px", padding:"20px 16px", cursor:"pointer", textAlign:"center" }}>
                      <div style={{ fontSize:"28px", marginBottom:"8px" }}>{mt.icon}</div>
                      <div style={{ fontWeight:800, color:meetType===mt.id?"#fff":DARK, fontSize:"14px" }}>{mt.label}</div>
                      <div style={{ color:meetType===mt.id?"rgba(255,255,255,0.7)":"#6B7280", fontSize:"11px", marginTop:"4px" }}>{mt.sub}</div>
                    </button>
                  ))}
                </div>
                {meetType==="inperson" && (
                  <div style={{ marginBottom:"20px" }}>
                    <p style={{ color:"#6B7280", fontSize:"13px", fontWeight:700, marginBottom:"10px" }}>📍 Choose Office:</p>
                    <div style={{ display:"flex", gap:"10px" }}>
                      {["Saskatoon","Regina"].map(city => (
                        <button key={city} onClick={()=>setLocation(city)}
                          style={{ flex:1, background:location===city?TEAL:"#f8faff", border:`2px solid ${location===city?TEAL:"#E5E7EB"}`, borderRadius:"10px", padding:"12px", cursor:"pointer", fontWeight:700, fontSize:"13px", color:location===city?"#fff":DARK }}>
                          📍 {city}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <button onClick={()=>setStep(2)} style={{ width:"100%", background:"linear-gradient(135deg,#1a73b5,#17a2b8)", color:"#fff", fontWeight:900, fontSize:"15px", padding:"15px", borderRadius:"12px", border:"none", cursor:"pointer" }}>
                  Continue — Select a Date →
                </button>
                <div style={{ textAlign:"center", marginTop:"14px" }}>
                  <button onClick={()=>setStep(5)} style={{ background:"none", border:"none", color:"#6B7280", fontSize:"12px", cursor:"pointer", textDecoration:"underline" }}>
                    Skip booking — just send my details and we'll call you
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5 — SKIP / CONTACT ONLY */}
            {step===5 && (
              <div style={{ padding:"32px" }}>
                <button onClick={()=>setStep(1)} style={{ background:"none", border:"none", color:TEAL, cursor:"pointer", fontWeight:700, fontSize:"13px", marginBottom:"16px", padding:0 }}>← Back</button>
                <h2 style={{ fontSize:"20px", fontWeight:900, color:DARK, marginBottom:"6px" }}>📬 Send Us Your Details</h2>
                <p style={{ color:"#666", fontSize:"13px", marginBottom:"20px" }}>No appointment needed. A Go-Get CPA will reach out within 2 business hours.</p>
                <form onSubmit={handleSkipSubmit} style={{ display:"flex", flexDirection:"column", gap:"12px" }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px" }}>
                    <input type="text" placeholder="Full Name *" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={inputStyle} onFocus={e=>e.target.style.border="2px solid #1a73b5"} onBlur={e=>e.target.style.border="2px solid #E5E7EB"} />
                    <input type="email" placeholder="Email *" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={inputStyle} onFocus={e=>e.target.style.border="2px solid #1a73b5"} onBlur={e=>e.target.style.border="2px solid #E5E7EB"} />
                  </div>
                  <input type="tel" placeholder="Phone Number *" required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} style={inputStyle} onFocus={e=>e.target.style.border="2px solid #1a73b5"} onBlur={e=>e.target.style.border="2px solid #E5E7EB"} />
                  <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})} style={{...inputStyle,background:"#fff",cursor:"pointer"}}>
                    <option value="">What service are you looking for?</option>
                    {SERVICES.map(s=><option key={s}>{s}</option>)}
                  </select>
                  <textarea placeholder="Anything else? (optional)" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} rows={3} style={{...inputStyle,resize:"vertical"}} onFocus={e=>e.target.style.border="2px solid #1a73b5"} onBlur={e=>e.target.style.border="2px solid #E5E7EB"} />
                  <button type="submit" disabled={loading} style={{ background:"linear-gradient(135deg,#1a73b5,#17a2b8)", color:"#fff", fontWeight:900, fontSize:"15px", padding:"15px", borderRadius:"12px", border:"none", cursor:"pointer" }}>{loading?"Sending...":"Send — We'll Call You →"}</button>
                </form>
              </div>
            )}

            {/* STEP 2 — DATE */}
            {step===2 && (
              <div style={{ padding:"32px" }}>
                <button onClick={()=>setStep(1)} style={{ background:"none", border:"none", color:TEAL, cursor:"pointer", fontWeight:700, fontSize:"13px", marginBottom:"16px", padding:0 }}>← Change Meeting Type</button>
                <h2 style={{ fontSize:"20px", fontWeight:900, color:DARK, marginBottom:"6px" }}>📅 Select a Date</h2>
                <p style={{ color:"#666", fontSize:"13px", marginBottom:"24px" }}>Mon–Fri, next 14 business days. All times in CST (Saskatchewan).</p>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(95px, 1fr))", gap:"10px" }}>
                  {days.map((d,i) => {
                    const isSel = selectedDate?.toDateString()===d.toDateString();
                    return (
                      <button key={i} onClick={()=>{setSelectedDate(d);setStep(3);}}
                        style={{ background:isSel?DARK:"#f8faff", border:`2px solid ${isSel?DARK:"#E5E7EB"}`, borderRadius:"12px", padding:"14px 8px", cursor:"pointer", textAlign:"center" }}
                        onMouseEnter={e=>{if(!isSel)e.currentTarget.style.border=`2px solid ${TEAL}`;}}
                        onMouseLeave={e=>{if(!isSel)e.currentTarget.style.border="2px solid #E5E7EB";}}>
                        <div style={{ fontSize:"10px", color:isSel?"rgba(255,255,255,0.7)":"#6B7280", fontWeight:700 }}>{DAY_NAMES[d.getDay()]}</div>
                        <div style={{ fontSize:"22px", fontWeight:900, color:isSel?"#fff":DARK, lineHeight:1.2 }}>{d.getDate()}</div>
                        <div style={{ fontSize:"10px", color:isSel?"rgba(255,255,255,0.7)":"#6B7280" }}>{MONTH_NAMES[d.getMonth()]}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3 — TIME */}
            {step===3 && (
              <div style={{ padding:"32px" }}>
                <button onClick={()=>setStep(2)} style={{ background:"none", border:"none", color:TEAL, cursor:"pointer", fontWeight:700, fontSize:"13px", marginBottom:"16px", padding:0 }}>← Change Date</button>
                <h2 style={{ fontSize:"20px", fontWeight:900, color:DARK, marginBottom:"4px" }}>🕐 Select a Time</h2>
                <p style={{ color:"#666", fontSize:"13px", marginBottom:"20px" }}>{selectedDate?.toDateString()} · CST (Saskatchewan)</p>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(110px, 1fr))", gap:"10px" }}>
                  {TIME_SLOTS.map(t => {
                    const isSel = selectedTime===t;
                    return (
                      <button key={t} onClick={()=>{setSelectedTime(t);setStep(4);}}
                        style={{ background:isSel?DARK:"#f8faff", border:`2px solid ${isSel?DARK:"#E5E7EB"}`, borderRadius:"10px", padding:"13px 8px", cursor:"pointer", fontWeight:700, fontSize:"13px", color:isSel?"#fff":DARK }}
                        onMouseEnter={e=>{if(!isSel){e.currentTarget.style.border=`2px solid ${TEAL}`;e.currentTarget.style.background="#EFF6FF";}}}
                        onMouseLeave={e=>{if(!isSel){e.currentTarget.style.border="2px solid #E5E7EB";e.currentTarget.style.background="#f8faff";}}}>{t}</button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4 — DETAILS FORM */}
            {step===4 && (
              <div style={{ padding:"32px" }}>
                <button onClick={()=>setStep(3)} style={{ background:"none", border:"none", color:TEAL, cursor:"pointer", fontWeight:700, fontSize:"13px", marginBottom:"16px", padding:0 }}>← Change Time</button>
                <div style={{ background:"#EFF6FF", border:"2px solid #e0eeff", borderRadius:"12px", padding:"14px 18px", marginBottom:"24px", display:"flex", gap:"12px", flexWrap:"wrap" }}>
                  <span style={{ fontWeight:700, color:DARK, fontSize:"13px" }}>📅 {selectedDate?.toDateString()}</span>
                  <span style={{ fontWeight:700, color:DARK, fontSize:"13px" }}>🕐 {selectedTime}</span>
                  <span style={{ fontWeight:700, color:meetType==="online"?TEAL:"#059669", fontSize:"13px" }}>{meetType==="online"?"💻 Google Meet":"📍 In-Person — "+location}</span>
                </div>
                <h2 style={{ fontSize:"20px", fontWeight:900, color:DARK, marginBottom:"20px" }}>👤 Your Details</h2>
                <form onSubmit={handleSubmit} style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px" }}>
                    <input type="text" placeholder="Full Name *" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={inputStyle} onFocus={e=>e.target.style.border="2px solid #1a73b5"} onBlur={e=>e.target.style.border="2px solid #E5E7EB"} />
                    <input type="email" placeholder="Email Address *" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={inputStyle} onFocus={e=>e.target.style.border="2px solid #1a73b5"} onBlur={e=>e.target.style.border="2px solid #E5E7EB"} />
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"14px" }}>
                    <input type="tel" placeholder="Phone Number *" required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} style={inputStyle} onFocus={e=>e.target.style.border="2px solid #1a73b5"} onBlur={e=>e.target.style.border="2px solid #E5E7EB"} />
                    <input type="text" placeholder="Business Name" value={form.business} onChange={e=>setForm({...form,business:e.target.value})} style={inputStyle} onFocus={e=>e.target.style.border="2px solid #1a73b5"} onBlur={e=>e.target.style.border="2px solid #E5E7EB"} />
                  </div>
                  <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})} style={{...inputStyle,background:"#fff",cursor:"pointer"}}>
                    <option value="">What service are you looking for?</option>
                    {SERVICES.map(s=><option key={s}>{s}</option>)}
                  </select>
                  <textarea placeholder="Anything else before the call? (optional)" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} rows={3} style={{...inputStyle,resize:"vertical"}} onFocus={e=>e.target.style.border="2px solid #1a73b5"} onBlur={e=>e.target.style.border="2px solid #E5E7EB"} />
                  <button type="submit" disabled={loading} style={{ background:"linear-gradient(135deg,#1a73b5,#17a2b8)", color:"#fff", fontWeight:900, fontSize:"16px", padding:"16px", borderRadius:"12px", border:"none", cursor:loading?"wait":"pointer", boxShadow:"0 4px 16px rgba(26,115,181,0.3)", opacity:loading?0.8:1 }}>
                    {loading?"Booking...":"Confirm My Consultation →"}
                  </button>
                  <p style={{ textAlign:"center", color:"#6B7280", fontSize:"12px" }}>Or call us: <a href="tel:+13062275905" style={{ color:TEAL, fontWeight:700 }}>(306) 227-5905</a></p>
                </form>
              </div>
            )}
          </div>
        )}

        {/* TRUST */}
        <div style={{ display:"flex", justifyContent:"center", gap:"24px", flexWrap:"wrap", marginTop:"28px" }}>
          {["✅ 100% Free — No Obligation","✅ CPA Calls Within 2 Hours","✅ Saskatoon & Regina","✅ 500+ SK Businesses Served"].map(t => (
            <span key={t} style={{ color:"#6B7280", fontSize:"12px", fontWeight:600 }}>{t}</span>
          ))}
        </div>

        {/* RELATED */}
        <div style={{ marginTop:"32px", display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:"12px" }}>
          {[{icon:"💰",label:"Pricing & Plans",href:"/pricing",sub:"Flat-rate monthly packages"},{icon:"📋",label:"All Services",href:"/services",sub:"Full list of what we do"},{icon:"🔥",label:"$149 Offer",href:"/offer149",sub:"Self-employed · SK only"},{icon:"⭐",label:"Client Reviews",href:"/testimonials",sub:"500+ happy SK businesses"}].map(l => (
            <a key={l.label} href={l.href} style={{ background:"#fff", borderRadius:"12px", padding:"14px 18px", textDecoration:"none", border:"2px solid #E5E7EB", display:"flex", alignItems:"center", gap:"10px" }}
              onMouseEnter={e=>e.currentTarget.style.boxShadow="0 6px 20px rgba(26,115,181,0.15)"}
              onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
              <span style={{ fontSize:"20px" }}>{l.icon}</span>
              <div><div style={{ fontWeight:700, color:DARK, fontSize:"13px" }}>{l.label}</div><div style={{ color:"#6B7280", fontSize:"11px" }}>{l.sub}</div></div>
              <span style={{ marginLeft:"auto", color:"#1a73b5", fontWeight:900 }}>→</span>
            </a>
          ))}
        </div>
      </div>


      {/* SOCIAL MEDIA STRIP */}
      <div style={{ background:"#0a1929", padding:"16px 24px", textAlign:"center", borderTop:"1px solid rgba(255,255,255,0.08)" }}>
        <p style={{ color:"rgba(255,255,255,0.4)", fontSize:"11px", marginBottom:"10px" }}>Follow Go-Get on Social Media</p>
        <div style={{ display:"flex", justifyContent:"center", gap:"10px", flexWrap:"wrap" }}>
          {[
            {label:"Facebook",icon:"f",href:"https://www.facebook.com/gogetinc",color:"#1877f2"},
            {label:"Instagram",icon:"IG",href:"https://www.instagram.com/gogetinc",color:"#e1306c"},
            {label:"X / Twitter",icon:"𝕏",href:"https://x.com/gogetinc",color:"#fff"},
            {label:"LinkedIn",icon:"in",href:"https://www.linkedin.com/company/go-get-inc",color:"#0a66c2"},
            {label:"TikTok",icon:"♪",href:"https://www.tiktok.com/@gogetinc",color:"#fff"},
          ].map(s=>(
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" title={s.label}
              style={{ background:"rgba(255,255,255,0.08)", borderRadius:"8px", width:"36px", height:"36px", display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:"13px", fontWeight:900, textDecoration:"none", color:s.color, border:"1px solid rgba(255,255,255,0.12)" }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.18)"}
              onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.08)"}>{s.icon}</a>
          ))}
        </div>
      </div>
      <div style={{ background:DARK, padding:"24px", textAlign:"center" }}>
        <p style={{ color:"rgba(255,255,255,0.5)", fontSize:"12px" }}>© 2026 GO-GET Inc. · Saskatoon & Regina, SK · <a href="tel:+13062275905" style={{ color:GOLD }}>(306) 227-5905</a> · <a href="mailto:Info@Go-Get.ca" style={{ color:GOLD }}>Info@Go-Get.ca</a></p>
      </div>
    </div>
  );
}
