import React from 'react';
import { useState, useEffect } from "react";
import { Lead } from "@/api/entities";



// Industries in required order with full detail
const SECTORS = [
  {
    icon: "🌿", title: "Indigenous Business", slug: "Indigenous",
    hook: "Culturally safe, tax-exempt expertise, relationship-first — same CPA advisor, every time.",
    detail: "First Nations & Métis entrepreneurs across SK"
  },
  {
    icon: "🚗", title: "Automotive Industry", slug: "Automotive",
    hook: "Repair shops, pre-owned dealerships & parts suppliers — PST, flat-rate payroll & inventory covered.",
    detail: "Repair shops · Dealerships · Parts suppliers"
  },
  {
    icon: "🏗️", title: "Construction & Real Estate", slug: "Construction",
    hook: "Job costing, T4As, holdbacks, GST on billings, real estate transactions — end-to-end.",
    detail: "Builders · Developers · Real estate investors"
  },
  {
    icon: "🔧", title: "Independent Contractors", slug: "Contractors",
    hook: "Plumbers, electricians, HVAC, painters, roofers, flooring & more — T2125, GST, CRA compliance.",
    detail: "Plumbers · Electricians · HVAC · Painters · Roofers"
  },
  {
    icon: "🏥", title: "Child Care, Senior Care & Medical Clinics", slug: "CareHomes",
    hook: "High-volume payroll, WCB, MOH compliance, T4s — done right for SK care facilities.",
    detail: "Child care centres · Senior care homes · Medical & dental clinics"
  },
  {
    icon: "🏋️", title: "Gym, Fitness & Beauty", slug: "Gyms",
    hook: "Membership GST, trainer payroll, booth renters, product PST — all in one place.",
    detail: "Gyms · Yoga studios · Salons · Spas"
  },
  {
    icon: "🍽️", title: "Restaurant & Retail", slug: "Restaurants",
    hook: "Tips, PST, delivery apps, POS reconciliation, inventory & seasonal cash flow — solved.",
    detail: "Restaurants · Cafés · Retail stores · E-commerce"
  },
  {
    icon: "👩‍💼", title: "Women Entrepreneurs", slug: "WomenEntrepreneurs",
    hook: "Judgment-free financial support built for SK women in business — from sole props to corporations.",
    detail: "Retail · Consulting · Beauty · Coaching · Health & more"
  },
];

const TESTIMONIALS = [
  { name: "Oriuwa Okike", date: "June 2025", role: "Personal Tax Client", quote: "Amazing service. They were very thorough and did their best to ensure we had the best outcomes. They kept communicating all the way. It's an easy 5 Star for me.", stars: 5 },
  { name: "Sadia Sithi", role: "Business Owner", date: "March 2025", quote: "I've been using Go-Get Inc. for payroll and tax services, and I'm extremely impressed with their professionalism, efficiency, and attention to detail — they make managing my business finances stress-free.", stars: 5 },
  { name: "Mohammad Rezaul Karim", role: "Administrative Assistant, CAN-ESL", date: "March 2025", quote: "Excellent tax filing service! The staff was professional, knowledgeable, and very helpful in maximizing my returns. The process was smooth and hassle-free. Highly recommend.", stars: 5 },
  { name: "Nathan Brown", role: "Business Owner", date: "2023", quote: "Was very efficient and knew exactly how to help my business become successful. I appreciate the hard work they put in. Will recommend to anyone.", stars: 5 },
];

// 6 services in a single row — each linking to its dedicated subpage
const SERVICES = [
  { icon: "📚", title: "Bookkeeping", desc: "Accurate, up-to-date books. Reconciliations, AP/AR, financial statements.", href: "/servicebookkeeping", color: "#1a73b5" },
  { icon: "💼", title: "Payroll", desc: "On-time, accurate payroll. T4, T4A, ROE, CRA remittances handled.", href: "/servicepayroll", color: "#0e7fa8" },
  { icon: "📋", title: "Tax Returns", desc: "T1 personal & T2 corporate returns. CRA-optimized, stress-free.", href: "/servicetax", color: "#17a2b8" },
  { icon: "🏢", title: "Incorporation", desc: "Register your SK business. Articles, CRA accounts, minute books.", href: "/incorporation", color: "#2d6a4f" },
  { icon: "📊", title: "GST/PST Filing", desc: "Accurate on-time remittances. Monthly, quarterly, or annual.", href: "/servicegst", color: "#6c3483" },
  { icon: "➕", title: "Add-On Services", desc: "vCFO advisory, QBO setup, CRA audit support & more.", href: "/addons", color: "#c0392b" },
];

// USP — Why GO-GET (6 items in 2 rows of 3)
const USP = [
  { icon: "🏛️", title: "Corporate Team Structure", desc: "Your business is never reliant on one individual. Our corporate team means continuity, coverage, and consistency — always.", href: "/about" },
  { icon: "☂️", title: "One Umbrella — All Services", desc: "Bookkeepers, CPAs, payroll specialists, lawyers, analysts — one call connects you to everything you need.", href: "/services" },
  { icon: "💰", title: "Transparent Flat-Rate Pricing", desc: "Flat monthly fees. No hidden charges. No surprise invoices. Know exactly what you pay before we start.", href: "/pricing" },
  { icon: "🌍", title: "Multilingual CPA Team", desc: "We serve you in English, Hindi, Urdu, Persian, Chinese & Bangla — your finances in your language.", href: "/about" },
  { icon: "📍", title: "Deeply Saskatchewan", desc: "5+ years serving SK. Two offices — Saskatoon & Regina. Community roots. We know this province.", href: "/about" },
  { icon: "🚀", title: "Your Growth Partner", desc: "We don't just file taxes. We connect you with the right advisors, strategies, and direction at every stage.", href: "/book" },
];

const STATS = [
  { value: "4.9★", label: "138 Verified Reviews" },
  { value: "500+", label: "SK Clients Served" },
  { value: "2", label: "SK Locations" },
  { value: "5+", label: "Years Serving SK" },
];

export default function Home() {
  React.useEffect(() => {
    document.title = "Bookkeeping, Tax & Payroll Services in Saskatoon and Regina | Go-Get";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    meta.content = "Streamline finances with our expert bookkeeping, payroll, and tax services for small businesses in Saskatoon and Regina, Saskatchewan. Flat-rate pricing from $149/month.";
    const ogTitle = document.querySelector('meta[property="og:title"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:title');
      document.head.appendChild(m);
      return m;
    })();
    ogTitle.content = "Bookkeeping, Tax & Payroll Services in Saskatoon and Regina | Go-Get";
    const ogDesc = document.querySelector('meta[property="og:description"]') || (() => {
      const m = document.createElement('meta');
      m.setAttribute('property', 'og:description');
      document.head.appendChild(m);
      return m;
    })();
    ogDesc.content = "Streamline finances with our expert bookkeeping, payroll, and tax services for small businesses in Saskatoon and Regina, Saskatchewan. Flat-rate pricing from $149/month.";
  }, []);

  // SEO meta
  React.useEffect(() => {
    document.title = "Bookkeeping, Tax & Payroll Services in Saskatoon and Regina";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = "description"; document.head.appendChild(meta); }
    meta.content = "Streamline finances with our expert bookkeeping, payroll, and tax services for small businesses in Saskatoon.";
  }, []);

  const CHECKLIST_URL = "https://base44.app/api/apps/69c38c196a6014df3dfd524f/files/mp/public/69c38c196a6014df3dfd524f/9f83e90bb_GoGet_SK_Tax_Checklist.pdf";
  const [leadForm, setLeadForm] = useState({ name: "", email: "", phone: "", business_name: "", checklist_requested: "yes" });
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "", service: "", business_name: "", business_type: "", preferred_date: "", preferred_time: "", meeting_type: "online" });
  const [contactSent, setContactSent] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [skipBooking, setSkipBooking] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    if (leadForm.email) {
      try {
        await Lead.create({
          name: leadForm.name,
          email: leadForm.email,
          phone: leadForm.phone,
          business_name: leadForm.business_name,
          lead_type: "Lead Magnet",
          status: "New",
          checklist_requested: "yes",
        });
      } catch (err) { console.log(err); }
      // Also send to HubSpot
      try {
        await fetch("/functions/submitToHubspot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: leadForm.name, email: leadForm.email, phone: leadForm.phone, message: `Business: ${leadForm.business_name || "N/A"}`, source: "Home - Lead Magnet" }),
        });
      } catch (err) { console.log(err); }
      setLeadSubmitted(true);
      // Auto-open checklist PDF
      setTimeout(() => { window.open(CHECKLIST_URL, '_blank'); }, 500);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    try {
      const notes = contactForm.meeting_type === "online"
        ? `Meeting preference: Online (Google Meet)\nPreferred date: ${contactForm.preferred_date}\nPreferred time: ${contactForm.preferred_time}`
        : `Meeting preference: In-Person\nPreferred date: ${contactForm.preferred_date}\nPreferred time: ${contactForm.preferred_time}`;

      await Lead.create({
        name: contactForm.name,
        email: contactForm.email,
        phone: contactForm.phone,
        business_name: contactForm.business_name,
        business_type: contactForm.business_type,
        message: contactForm.message,
        lead_type: skipBooking ? "Contact Form" : "Booking Request",
        status: "New",
        preferred_date: skipBooking ? "" : contactForm.preferred_date,
        preferred_time: skipBooking ? "" : contactForm.preferred_time,
        notes: skipBooking ? "" : notes,
        source_page: "Home",
      });
    } catch (err) { console.log(err); }
    // Also send to HubSpot
    try {
      await fetch("/functions/submitToHubspot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: contactForm.name, email: contactForm.email, phone: contactForm.phone, message: contactForm.message || `Service: ${contactForm.service || "N/A"} | Business: ${contactForm.business_name || "N/A"}`, source: "Home - Contact Form" }),
      });
    } catch (err) { console.log(err); }
    setContactSent(true);
  };

  const navigateTo = (slug) => {
    window.location.href = `/${slug}`;
  };

  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif", color: "#0D2137", overflowX: "hidden" }}>



      {/* HERO */}
      <section id="home" style={{ position: "relative", overflow: "hidden", minHeight: "92vh", display: "flex", alignItems: "center", background: "#06111f" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('https://media.base44.com/images/public/69c38c196a6014df3dfd524f/18cfed5b8_4FullTeam.jpg')", backgroundSize: "cover", backgroundPosition: "center top", opacity: 0.55 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(6,17,31,0.82) 0%, rgba(13,33,55,0.78) 45%, rgba(26,115,181,0.40) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

        <div style={{ position: "relative", width: "100%", maxWidth: "1200px", margin: "0 auto", padding: "60px 24px", display: "grid", gridTemplateColumns: "1fr 300px", gap: "48px", alignItems: "center" }}>
          <div style={{ maxWidth: "680px" }}>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "28px" }}>
              <span style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "50px", padding: "6px 16px", color: "rgba(255,255,255,0.75)", fontSize: "12px", fontWeight: 600 }}>Saskatoon · Regina · All of Saskatchewan</span>
              <span style={{ background: "rgba(245,200,66,0.12)", border: "1px solid rgba(245,200,66,0.3)", borderRadius: "50px", padding: "6px 16px", color: "#F5C842", fontSize: "12px", fontWeight: 700 }}>Trusted by 500+ SK Businesses Since 2021</span>
            </div>

            <h1 style={{ fontSize: "clamp(34px, 4.5vw, 62px)", fontWeight: 900, color: "#ffffff", lineHeight: 1.1, marginBottom: "20px", letterSpacing: "-0.5px" }}>
              Saskatchewan's Most<br />Trusted Financial Team<br /><span style={{ color: "#F5C842" }}>— Under One Roof.</span>
            </h1>

            <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.6)", marginBottom: "14px" }}>
              CPA · Bookkeeper · Payroll Specialist · Business Analyst · Client Experience Manager
            </p>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.82)", lineHeight: 1.75, marginBottom: "36px", maxWidth: "560px" }}>
              GO-GET is Saskatchewan's full-service accounting firm — serving 500+ businesses across Saskatoon, Regina, and beyond. One team, every service, flat-rate pricing, and a multilingual CPA team that knows your industry.
            </p>

            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "36px" }}>
              <a href="#contact" style={{ background: "linear-gradient(135deg, #1a73b5, #17a2b8)", color: "#fff", padding: "16px 32px", borderRadius: "10px", fontSize: "16px", fontWeight: 800, textDecoration: "none", boxShadow: "0 6px 20px rgba(26,115,181,0.4)" }}>
                Book Free Consultation
              </a>
              <a href="/pricing" style={{ background: "rgba(255,255,255,0.09)", border: "2px solid rgba(255,255,255,0.25)", color: "#fff", padding: "16px 28px", borderRadius: "10px", fontSize: "15px", fontWeight: 700, textDecoration: "none" }}>
                View Pricing →
              </a>
            </div>

            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", alignItems: "flex-end" }}>
              {STATS.map(s => (
                <div key={s.label}>
                  <div style={{ color: "#F5C842", fontWeight: 900, fontSize: "26px", lineHeight: 1 }}>{s.value}</div>
                  <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "12px", marginTop: "3px" }}>{s.label}</div>
                </div>
              ))}
              <a href="https://www.trustindex.io/reviews/go-get.ca-1" target="_blank" rel="noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255,255,255,0.10)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: "8px", padding: "6px 12px", textDecoration: "none", marginBottom: "2px" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#00b67a"/><path d="M17.2 9.2H13l-1-3.2-1 3.2H6.8l3.2 2.3-1.2 3.7 3-2.2 3 2.2-1.2-3.7 3.4-2.3z" fill="#fff"/></svg>
                <span style={{ color: "#fff", fontSize: "11px", fontWeight: 700 }}>Trustindex Verified</span>
              </a>
            </div>
          </div>

          {/* Hero right — $149 promo + cycling USPs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "300px" }}>
            {/* $149 Promo Box — big, bold, action-driven */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0px" }}>
              {/* $149 Promo Box */}
              <div style={{ background: "linear-gradient(135deg, #0e7fa8, #0a5a7a)", border: "3px solid #f5c842", borderRadius: "20px", padding: "20px 22px", boxShadow: "0 0 36px rgba(245,200,66,0.4)" }}>
                <div style={{ color: "#f5c842", fontWeight: 900, fontSize: "11px", letterSpacing: "2px", marginBottom: "14px", textAlign: "center" }}>LIMITED OFFER — ONLY A FEW SPOTS LEFT</div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: "18px" }}>
                  {/* Left col: $149 badge + Claim button stacked */}
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", flexShrink: 0 }}>
                    <div style={{ background: "#f5c842", borderRadius: "14px", padding: "14px 18px", textAlign: "center" }}>
                      <div style={{ color: "#0d2137", fontWeight: 900, fontSize: "32px", lineHeight: 1 }}>$149</div>
                      <div style={{ color: "#0d2137", fontWeight: 800, fontSize: "10px", letterSpacing: "0.5px" }}>/MONTH</div>
                    </div>
                    <a href="/offer149"
                      style={{ display: "block", width: "100%", background: "#f5c842", color: "#0d2137", fontWeight: 900, fontSize: "13px", textAlign: "center", padding: "10px 14px", borderRadius: "50px", textDecoration: "none", boxShadow: "0 4px 16px rgba(245,200,66,0.5)", transition: "background 0.2s, transform 0.2s", whiteSpace: "nowrap" }}
                      onMouseEnter={e => { e.currentTarget.style.background = "#ffe066"; e.currentTarget.style.transform = "scale(1.04)"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "#f5c842"; e.currentTarget.style.transform = "scale(1)"; }}>
                      Claim This Offer →
                    </a>
                  </div>
                  {/* Right col: white info text — more room */}
                  <div style={{ textAlign: "left", flex: 1 }}>
                    <div style={{ color: "#fff", fontWeight: 900, fontSize: "15px", lineHeight: 1.4, marginBottom: "10px" }}>Bookkeeping + Payroll + GST/PST + T2</div>
                    <div style={{ color: "rgba(255,255,255,0.75)", fontSize: "12px", lineHeight: 1.7 }}>✔ Self-employed</div>
                    <div style={{ color: "rgba(255,255,255,0.75)", fontSize: "12px", lineHeight: 1.7 }}>✔ No employees</div>
                    <div style={{ color: "rgba(255,255,255,0.75)", fontSize: "12px", lineHeight: 1.7 }}>✔ SK businesses only</div>
                    <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "11px", marginTop: "8px" }}>Conditions apply</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cycling USPs */}
            <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "20px", padding: "24px 20px", backdropFilter: "blur(10px)", minHeight: "160px" }}>
              <div style={{ fontSize: "10px", fontWeight: 800, color: "#F5C842", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "14px" }}>Why Choose GO-GET</div>
              {USP.map((u, i) => (
                <div key={i} style={{ display: i === activeTestimonial ? "block" : "none" }}>
                  <div style={{ fontSize: "22px", marginBottom: "10px" }}>{u.icon}</div>
                  <div style={{ color: "#F5C842", fontWeight: 900, fontSize: "15px", marginBottom: "8px", lineHeight: 1.2 }}>{u.title}</div>
                  <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "13px", lineHeight: 1.65 }}>{u.desc}</p>
                </div>
              ))}
              <div style={{ display: "flex", gap: "6px", marginTop: "16px", justifyContent: "center" }}>
                {USP.map((_, i) => (
                  <div key={i} onClick={() => setActiveTestimonial(i)} style={{ width: i === activeTestimonial ? "20px" : "6px", height: "6px", borderRadius: "3px", background: i === activeTestimonial ? "#F5C842" : "rgba(255,255,255,0.2)", cursor: "pointer", transition: "all 0.3s" }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          SERVICES — 6 items in ONE row, each linked
      ═══════════════════════════════════ */}
      
      {/* Member Association Trust Badges */}
      <section style={{ padding: "24px 24px", background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "12px", color: "#6B7280", fontWeight: 600, letterSpacing: "0.5px" }}>PROUD MEMBER OF:</span>
            <div style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
              <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "8px 20px", display: "flex", alignItems: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/d8fa081bf_image.png" alt="Saskatoon West Business Association" style={{ height: "36px", width: "auto", objectFit: "contain" }} />
              </div>
              <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: "10px", padding: "8px 20px", display: "flex", alignItems: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/bf85836ca_image.png" alt="Saskatchewan Chamber of Commerce" style={{ height: "36px", width: "auto", objectFit: "contain" }} />
              </div>
            </div>
          </div>
        </div>
      </section>
<section id="services" style={{ padding: "80px 24px", background: "linear-gradient(135deg, #F9FAFB, #EFF6FF)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>COMPLETE FINANCIAL SERVICES</span>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 900, marginTop: "16px", color: "#0d2137" }}>Everything Under One Roof</h2>
            <p style={{ color: "#666", fontSize: "17px", maxWidth: "560px", margin: "12px auto 0" }}>One team. One relationship. Every financial service your Saskatchewan business needs.</p>
          </div>

          {/* 6 items — responsive */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "28px", maxWidth: "1050px", margin: "0 auto" }}>
            {SERVICES.map((s) => (
              <a key={s.title} href={s.href}
                style={{ background: "#fff", borderRadius: "16px", padding: "36px 24px 30px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", borderTop: `4px solid ${s.color}`, textDecoration: "none", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", transition: "all 0.22s" }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 12px 32px rgba(26,115,181,0.16)"; e.currentTarget.style.transform = "translateY(-5px)"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <h3 style={{ fontSize: "17px", fontWeight: 800, color: "#0d2137", marginBottom: "10px", lineHeight: 1.3 }}>{s.title}</h3>
                <p style={{ color: "#666", fontSize: "14px", lineHeight: 1.6, marginBottom: "18px", flex: 1 }}>{s.desc}</p>
                <span style={{ color: s.color, fontWeight: 800, fontSize: "13px", background: "#EFF6FF", padding: "6px 16px", borderRadius: "50px" }}>Learn more →</span>
              </a>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "28px" }}>
            <a href="/services" style={{ display: "inline-block", background: "linear-gradient(135deg, #1a73b5, #17a2b8)", color: "#fff", padding: "13px 36px", borderRadius: "10px", fontWeight: 800, fontSize: "14px", textDecoration: "none" }}>View All Services →</a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          INDUSTRIES — 7 items, correct order, proper alignment, all linked
      ═══════════════════════════════════ */}
      <section id="industries" style={{ padding: "80px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>WE SPEAK YOUR INDUSTRY'S LANGUAGE</span>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 900, marginTop: "16px", color: "#0d2137" }}>Choose Your Industry</h2>
            <p style={{ color: "#666", fontSize: "17px", maxWidth: "580px", margin: "12px auto 0" }}>Generic advice doesn't cut it. We know your specific challenges — and we have the solutions.</p>
          </div>

          {/* 7 items — responsive */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "22px", maxWidth: "1080px", margin: "0 auto", justifyItems: "center" }}>
            {SECTORS.map((s) => (
              <a key={s.slug} href={"/" + s.slug}
                style={{ background: "#fff", border: "2px solid #E5E7EB", borderRadius: "16px", padding: "32px 20px 28px", cursor: "pointer", transition: "all 0.25s", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", textDecoration: "none", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.borderColor = "#1a73b5"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(26,115,181,0.18)"; e.currentTarget.style.background = "#EFF6FF"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "#E5E7EB"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)"; e.currentTarget.style.background = "#fff"; }}>
                <h3 style={{ fontSize: "15px", fontWeight: 800, color: "#0d2137", marginBottom: "8px", lineHeight: 1.3 }}>{s.title}</h3>
                <p style={{ color: "#666", fontSize: "13px", lineHeight: 1.5, marginBottom: "14px", flex: 1 }}>{s.detail}</p>
                <span style={{ color: "#1a73b5", fontWeight: 800, fontSize: "12px", background: "#E5E7EB", padding: "5px 14px", borderRadius: "50px" }}>Explore →</span>
              </a>
            ))}
          </div>
        </div>
      </section>


      {/* MEET THE TEAM */}
      <section style={{ padding: "60px 24px", background: "linear-gradient(135deg, #F9FAFB, #EFF6FF)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ borderRadius: "20px", overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.1)", position: "relative", height: "320px" }}>
            <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/f8f8c53d9_2FullTeam.jpg" alt="GoGet full team Saskatchewan" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", display: "block" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(13,33,55,0.75) 0%, rgba(13,33,55,0.1) 60%, transparent 100%)" }} />
            <div style={{ position: "absolute", top: "50%", left: "40px", transform: "translateY(-50%)" }}>
              <div style={{ color: "#f5c842", fontWeight: 700, fontSize: "12px", letterSpacing: "2px", marginBottom: "10px" }}>MEET THE FULL TEAM</div>
              <div style={{ color: "#fff", fontWeight: 900, fontSize: "clamp(20px, 3vw, 32px)", lineHeight: 1.3, marginBottom: "18px" }}>15+ Professionals.<br />One Unified Team.</div>
              <a href="/about" style={{ display: "inline-block", background: "#f5c842", color: "#0d2137", fontWeight: 900, fontSize: "14px", padding: "12px 28px", borderRadius: "50px", textDecoration: "none" }}>Meet Everyone →</a>
            </div>
          </div>
        </div>
      </section>

      {/* INDIGENOUS BUSINESS BANNER */}
      <section style={{ background: "linear-gradient(135deg, #2d5a27, #4a7c3f)", padding: "60px 24px" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", alignItems: "center", gap: "40px", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: "280px" }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>🌿</div>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 900, color: "#fff", marginBottom: "16px" }}>Proudly Serving Indigenous Business Owners Across Saskatchewan</h2>
            <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "16px", lineHeight: 1.7 }}>We offer relationship-first, culturally respectful financial services for First Nations and Métis entrepreneurs. Same advisor every time. No judgment. Your timeline.</p>
          </div>
          <div>
            <button onClick={() => navigateTo("Indigenous")} style={{ background: "#F5C842", color: "#0D2137", padding: "16px 32px", borderRadius: "10px", fontSize: "16px", fontWeight: 800, border: "none", cursor: "pointer", boxShadow: "0 6px 20px rgba(0,0,0,0.25)" }}>
              Learn About Our Indigenous Services →
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════
          WHY GO-GET (USP) — 2 rows of 3, all linked
      ═══════════════════════════════════ */}
      <section style={{ padding: "80px 24px", background: "#0d2137" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "48px", alignItems: "center", marginBottom: "48px" }}>
            <div>
              <span style={{ background: "rgba(245,200,66,0.15)", color: "#F5C842", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>WHY 500+ SK BUSINESSES CHOOSE US</span>
              <h2 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 900, color: "#fff", marginTop: "16px", marginBottom: "14px" }}>Your Trusted Friend in Business.</h2>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "16px", lineHeight: 1.7 }}>
                Not just an accountant. A full professional team standing beside you and your business at every step of your growth.
              </p>
            </div>
            <div style={{ borderRadius: "20px", overflow: "hidden", boxShadow: "0 12px 40px rgba(0,0,0,0.5)", height: "280px" }}>
              <img src="https://media.base44.com/images/public/69c38c196a6014df3dfd524f/8753573b1_1GoGet.jpg" alt="GoGet Inc. professional team at Saskatchewan office" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "18px" }}>
            {USP.map((w) => (
              <a key={w.title} href={w.href}
                style={{ background: "rgba(255,255,255,0.06)", borderRadius: "14px", padding: "28px 22px", border: "1px solid rgba(255,255,255,0.1)", textDecoration: "none", display: "block", transition: "all 0.2s", textAlign: "left" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.12)"; e.currentTarget.style.borderColor = "rgba(245,200,66,0.5)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <h3 style={{ fontSize: "15px", fontWeight: 800, color: "#F5C842", marginBottom: "8px" }}>{w.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "13px", lineHeight: 1.6, marginBottom: "12px" }}>{w.desc}</p>
                <span style={{ color: "rgba(245,200,66,0.8)", fontSize: "11px", fontWeight: 700 }}>Learn more →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section id="pricing" style={{ padding: "80px 24px", background: "#F9FAFB" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 18px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>💼 PEACE OF MIND PRICING</span>
          <h2 style={{ fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 900, color: "#0d2137", marginTop: "16px", marginBottom: "12px" }}>Simple. Flat. Transparent.</h2>
          <p style={{ color: "#666", fontSize: "17px", maxWidth: "560px", margin: "0 auto 36px" }}>No hourly rates. No surprise invoices. Pick the plan that fits your business — or build your own.</p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", marginBottom: "28px" }}>
            {[
              { name: "Essential", price: "$299", desc: "Sole proprietors & startups", color: "#1a73b5" },
              { name: "Professional", price: "$599", desc: "Growing businesses", color: "#0e7fa8", highlight: true },
              { name: "Enterprise", price: "Custom", desc: "Multi-entity & complex", color: "#0d2137" },
            ].map(p => (
              <a key={p.name} href="/pricing"
                style={{ background: p.highlight ? "linear-gradient(135deg,#1a73b5,#17a2b8)" : "#fff", border: `2px solid ${p.highlight ? "#1a73b5" : "#E5E7EB"}`, borderRadius: "16px", padding: "24px 28px", textDecoration: "none", minWidth: "180px", transition: "all 0.2s", boxShadow: p.highlight ? "0 8px 28px rgba(26,115,181,0.25)" : "0 2px 8px rgba(0,0,0,0.06)" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={{ fontSize: "22px", fontWeight: 900, color: p.highlight ? "#fff" : p.color }}>{p.price}<span style={{ fontSize: "13px", fontWeight: 600 }}>{p.price !== "Custom" ? "/mo" : ""}</span></div>
                <div style={{ fontSize: "15px", fontWeight: 800, color: p.highlight ? "#fff" : "#0d2137", marginTop: "4px" }}>{p.name}</div>
                <div style={{ fontSize: "12px", color: p.highlight ? "rgba(255,255,255,0.75)" : "#6B7280", marginTop: "4px" }}>{p.desc}</div>
              </a>
            ))}
          </div>
          <a href="/pricing" style={{ display: "inline-block", background: "linear-gradient(135deg,#1a73b5,#17a2b8)", color: "#fff", padding: "14px 36px", borderRadius: "10px", fontWeight: 800, fontSize: "15px", textDecoration: "none" }}>See Full Pricing & Build Your Plan →</a>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "80px 24px", background: "#fff" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ background: "#E5E7EB", color: "#1a73b5", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>WHAT OUR CLIENTS SAY</span>
          <h2 style={{ fontSize: "clamp(24px, 3.5vw, 38px)", fontWeight: 900, color: "#0d2137", marginTop: "16px", marginBottom: "40px" }}>Trusted by 500+ Saskatchewan Businesses</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} style={{ background: "#F9FAFB", borderRadius: "16px", padding: "28px 24px", textAlign: "left", border: "1px solid #E5E7EB" }}>
                <div style={{ color: "#f5c842", fontSize: "18px", marginBottom: "12px" }}>{'★'.repeat(t.stars)}</div>
                <p style={{ color: "#1F2937", fontSize: "14px", lineHeight: 1.7, marginBottom: "16px", fontStyle: "italic" }}>"{t.quote}"</p>
                <div style={{ fontWeight: 800, color: "#0d2137", fontSize: "14px" }}>{t.name}</div>
                <div style={{ color: "#6B7280", fontSize: "12px" }}>{t.role} · {t.date}</div>
              </div>
            ))}
          </div>
          <a href="/testimonials" style={{ display: "inline-block", marginTop: "28px", color: "#1a73b5", fontWeight: 700, fontSize: "14px", textDecoration: "none" }}>View All Reviews →</a>
        </div>
      </section>

      {/* ═══════════════════════════════════
          CONTACT / BOOKING FORM
      ═══════════════════════════════════ */}
      <section id="contact" style={{ padding: "80px 24px", background: "linear-gradient(135deg, #0d2137, #1a3a5c)" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ background: "rgba(245,200,66,0.15)", color: "#F5C842", padding: "6px 16px", borderRadius: "50px", fontSize: "13px", fontWeight: 700 }}>FREE CONSULTATION</span>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 40px)", fontWeight: 900, color: "#fff", marginTop: "16px", marginBottom: "12px" }}>Let's Talk About Your Business</h2>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "16px" }}>Book a free 30-minute consultation — online via Google Meet or in-person at our Saskatoon or Regina office.</p>
          </div>

          {contactSent ? (
            <div style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "20px", padding: "48px 40px", textAlign: "center" }}>
              <h3 style={{ color: "#F5C842", fontWeight: 900, fontSize: "26px", marginBottom: "12px" }}>
                {skipBooking ? "Message Received!" : "Consultation Booked!"}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "16px", lineHeight: 1.7 }}>
                {skipBooking
                  ? "Thank you! One of our team members will be in touch with you shortly."
                  : "We've received your booking request. You'll receive a confirmation email with your Google Meet link shortly. CEM@go-get.ca will also be in touch to confirm the details."}
              </p>
            </div>
          ) : (
            <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "20px", padding: "40px", backdropFilter: "blur(10px)" }}>
              <form onSubmit={handleContactSubmit}>
                {/* Step 1: Basic Info */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label style={{ display: "block", color: "rgba(255,255,255,0.75)", fontSize: "12px", fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.8px" }}>Full Name *</label>
                    <input required value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Your full name"
                      style={{ width: "100%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", padding: "12px 14px", color: "#fff", fontSize: "14px", boxSizing: "border-box" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", color: "rgba(255,255,255,0.75)", fontSize: "12px", fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.8px" }}>Email *</label>
                    <input required type="email" value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="your@email.com"
                      style={{ width: "100%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", padding: "12px 14px", color: "#fff", fontSize: "14px", boxSizing: "border-box" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", color: "rgba(255,255,255,0.75)", fontSize: "12px", fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.8px" }}>Phone</label>
                    <input value={contactForm.phone} onChange={e => setContactForm({ ...contactForm, phone: e.target.value })}
                      placeholder="(306) 555-0000"
                      style={{ width: "100%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", padding: "12px 14px", color: "#fff", fontSize: "14px", boxSizing: "border-box" }} />
                  </div>
                  <div>
                    <label style={{ display: "block", color: "rgba(255,255,255,0.75)", fontSize: "12px", fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.8px" }}>Business Name</label>
                    <input value={contactForm.business_name} onChange={e => setContactForm({ ...contactForm, business_name: e.target.value })}
                      placeholder="Your business name"
                      style={{ width: "100%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", padding: "12px 14px", color: "#fff", fontSize: "14px", boxSizing: "border-box" }} />
                  </div>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", color: "rgba(255,255,255,0.75)", fontSize: "12px", fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.8px" }}>Business Type / Industry</label>
                  <select value={contactForm.business_type} onChange={e => setContactForm({ ...contactForm, business_type: e.target.value })}
                    style={{ width: "100%", background: "#1a3a5c", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", padding: "12px 14px", color: "#fff", fontSize: "14px", boxSizing: "border-box" }}>
                    <option value="">Select your industry</option>
                    <option>Indigenous Business</option>
                    <option>Automotive (Repair Shop / Dealership / Parts)</option>
                    <option>Construction & Real Estate</option>
                    <option>Independent Contractor</option>
                    <option>Care Home</option>
                    <option>Gym, Fitness & Beauty</option>
                    <option>Restaurant & Retail</option>
                    <option>Other</option>
                  </select>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={{ display: "block", color: "rgba(255,255,255,0.75)", fontSize: "12px", fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.8px" }}>How can we help?</label>
                  <textarea value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                    rows={3} placeholder="Tell us a bit about your needs..."
                    style={{ width: "100%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", padding: "12px 14px", color: "#fff", fontSize: "14px", resize: "vertical", boxSizing: "border-box" }} />
                </div>

                {/* BOOKING SECTION */}
                {!skipBooking && (
                  <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(245,200,66,0.2)", borderRadius: "14px", padding: "24px", marginBottom: "16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                      <div style={{ color: "#F5C842", fontWeight: 800, fontSize: "14px" }}>Schedule Your Appointment</div>
                      <button type="button" onClick={() => setSkipBooking(true)}
                        style={{ background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.5)", fontSize: "11px", padding: "4px 12px", borderRadius: "50px", cursor: "pointer" }}>
                        Skip — just send message
                      </button>
                    </div>

                    {/* Meeting type toggle */}
                    <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                      {["online", "in-person"].map(type => (
                        <button key={type} type="button" onClick={() => setContactForm({ ...contactForm, meeting_type: type })}
                          style={{ flex: 1, padding: "10px", borderRadius: "10px", border: `2px solid ${contactForm.meeting_type === type ? "#1a73b5" : "rgba(255,255,255,0.15)"}`, background: contactForm.meeting_type === type ? "rgba(26,115,181,0.3)" : "transparent", color: contactForm.meeting_type === type ? "#fff" : "rgba(255,255,255,0.55)", fontWeight: 700, fontSize: "13px", cursor: "pointer" }}>
                          {type === "online" ? "Online (Google Meet)" : "In-Person"}
                        </button>
                      ))}
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "12px" }}>
                      <div>
                        <label style={{ display: "block", color: "rgba(255,255,255,0.75)", fontSize: "11px", fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.8px" }}>Preferred Date</label>
                        <input type="date" value={contactForm.preferred_date} onChange={e => setContactForm({ ...contactForm, preferred_date: e.target.value })}
                          style={{ width: "100%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", padding: "11px 14px", color: "#fff", fontSize: "14px", boxSizing: "border-box" }} />
                      </div>
                      <div>
                        <label style={{ display: "block", color: "rgba(255,255,255,0.75)", fontSize: "11px", fontWeight: 700, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.8px" }}>Preferred Time</label>
                        <select value={contactForm.preferred_time} onChange={e => setContactForm({ ...contactForm, preferred_time: e.target.value })}
                          style={{ width: "100%", background: "#1a3a5c", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "10px", padding: "11px 14px", color: "#fff", fontSize: "14px", boxSizing: "border-box" }}>
                          <option value="">Select time</option>
                          <option>9:00 AM</option><option>9:30 AM</option><option>10:00 AM</option><option>10:30 AM</option>
                          <option>11:00 AM</option><option>11:30 AM</option><option>12:00 PM</option><option>1:00 PM</option>
                          <option>1:30 PM</option><option>2:00 PM</option><option>2:30 PM</option><option>3:00 PM</option>
                          <option>3:30 PM</option><option>4:00 PM</option><option>4:30 PM</option>
                        </select>
                      </div>
                    </div>

                    {contactForm.meeting_type === "online" && (
                      <div style={{ marginTop: "12px", background: "rgba(26,115,181,0.15)", borderRadius: "8px", padding: "10px 14px", display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "12px" }}>A Google Meet link will be automatically emailed to you after booking.</span>
                      </div>
                    )}
                  </div>
                )}

                {skipBooking && (
                  <div style={{ marginBottom: "16px" }}>
                    <button type="button" onClick={() => setSkipBooking(false)}
                      style={{ background: "none", border: "none", color: "#1a73b5", fontWeight: 700, fontSize: "13px", cursor: "pointer", textDecoration: "underline", padding: 0 }}>
                      + Add appointment booking
                    </button>
                  </div>
                )}

                <button type="submit"
                  style={{ width: "100%", background: "linear-gradient(135deg, #1a73b5, #17a2b8)", color: "#fff", border: "none", borderRadius: "12px", padding: "16px", fontSize: "16px", fontWeight: 800, cursor: "pointer", boxShadow: "0 6px 20px rgba(26,115,181,0.35)" }}>
                  {skipBooking ? "Send Message" : "Book My Free Consultation"}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════════════════════════
          LEAD MAGNET — Free Checklist
      ═══════════════════════════════════ */}
      <section style={{ padding: "72px 24px", background: "linear-gradient(135deg, #EFF6FF, #E5E7EB)" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 900, color: "#0d2137", marginBottom: "12px" }}>Free: Saskatchewan Business Tax Checklist</h2>
          <p style={{ color: "#6B7280", fontSize: "16px", lineHeight: 1.7, marginBottom: "28px" }}>
            Get our free checklist — everything a SK business owner needs for tax season, including T2 requirements, GST/PST deadlines, and payroll tips.
          </p>
          {leadSubmitted ? (
            <div style={{ background: "#e8f5e9", border: "2px solid #4caf50", borderRadius: "14px", padding: "28px", color: "#2e7d32", fontWeight: 700, fontSize: "16px" }}>
              ✅ Your checklist is ready!{" "}
              <a href={CHECKLIST_URL} target="_blank" rel="noreferrer" style={{ color: "#1a73b5", fontWeight: 800, textDecoration: "underline" }}>Download it here →</a>
            </div>
          ) : (
            <form onSubmit={handleLeadSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "480px", margin: "0 auto" }}>
              <input required value={leadForm.name} onChange={e => setLeadForm({ ...leadForm, name: e.target.value })}
                placeholder="Your name"
                style={{ background: "#fff", border: "2px solid #E5E7EB", borderRadius: "10px", padding: "13px 16px", fontSize: "15px", color: "#1F2937" }} />
              <input required type="email" value={leadForm.email} onChange={e => setLeadForm({ ...leadForm, email: e.target.value })}
                placeholder="Your email address"
                style={{ background: "#fff", border: "2px solid #E5E7EB", borderRadius: "10px", padding: "13px 16px", fontSize: "15px", color: "#1F2937" }} />
              <input value={leadForm.phone} onChange={e => setLeadForm({ ...leadForm, phone: e.target.value })}
                placeholder="Phone (optional)"
                style={{ background: "#fff", border: "2px solid #E5E7EB", borderRadius: "10px", padding: "13px 16px", fontSize: "15px", color: "#1F2937" }} />
              <button type="submit"
                style={{ background: "linear-gradient(135deg, #1a73b5, #17a2b8)", color: "#fff", border: "none", borderRadius: "10px", padding: "15px", fontSize: "15px", fontWeight: 800, cursor: "pointer" }}>
                Send Me the Free Checklist
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}