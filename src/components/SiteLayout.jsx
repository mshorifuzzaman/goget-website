import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";

const LOGO_URL = "https://media.base44.com/images/public/69be735060c3f9e90adcfedd/48d725861_image.png";

// Trust Badge URLs (Saskatoon West BA + SK Chamber of Commerce)
const SWBA_LOGO = "https://media.base44.com/images/public/69c38c196a6014df3dfd524f/d8fa081bf_image.png";
const SKCC_LOGO = "https://media.base44.com/images/public/69c38c196a6014df3dfd524f/bf85836ca_image.png";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", dropdown: "services" },
  { label: "Industries", href: "#", dropdown: "industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/#contact" },
];

const SERVICES_MENU = [
  { group: "Recurring Services", items: [
    { label: "Bookkeeping & Reconciliation", href: "/servicebookkeeping" },
    { label: "Payroll Management", href: "/servicepayroll" },
    { label: "GST/PST Filing", href: "/servicegst" },
    { label: "T2 Corporate Tax Return", href: "/servicetax" },
    { label: "T1 Personal Tax Returns", href: "/servicetax" },
    { label: "vCFO Strategic Planning", href: "/services" },
    { label: "CRA Audit Representation", href: "/services" },
  ]},
  { group: "One-Time Services", items: [
    { label: "Catch-Up Bookkeeping", href: "/onetimeservices" },
    { label: "QBO / Xero Setup", href: "/onetimeservices" },
    { label: "Bookkeeping Training", href: "/onetimeservices" },
    { label: "CRA Audit Support", href: "/onetimeservices" },
    { label: "CPA Consultation", href: "/onetimeservices" },
    { label: "Annual Return Filing", href: "/onetimeservices" },
  ]},
  { group: "Add-Ons & Incorporation", items: [
    { label: "Payroll Add-On", href: "/addons" },
    { label: "vCFO Monthly Session", href: "/addons" },
    { label: "Business Incorporation", href: "/incorporation" },
    { label: "Name Registration", href: "/incorporation" },
    { label: "CRA Account Setup", href: "/incorporation" },
    { label: "$149 Exclusive Offer", href: "/offer149", highlight: true },
  ]},
];

const INDUSTRIES_MENU = [
  { label: "Indigenous Business", href: "/indigenous" },
  { label: "Automotive Industry", href: "/automotive" },
  { label: "Construction & Real Estate", href: "/construction" },
  { label: "Independent Contractors", href: "/contractors" },
  { label: "Child Care, Senior Care & Medical", href: "/carehomes" },
  { label: "Gym, Fitness & Beauty", href: "/gyms" },
  { label: "Restaurant & Retail", href: "/restaurants" },
  { label: "Women Entrepreneurs", href: "/womenentrepreneurs" },
];

const FOOTER_SERVICES = [
  { label: "Bookkeeping", href: "/servicebookkeeping" },
  { label: "Payroll", href: "/servicepayroll" },
  { label: "Tax Returns", href: "/servicetax" },
  { label: "Incorporation", href: "/incorporation" },
  { label: "GST/PST Filing", href: "/servicegst" },
  { label: "Add-On Services", href: "/addons" },
  { label: "One-Time Services", href: "/onetimeservices" },
];

const FOOTER_INDUSTRIES = [
  { label: "Indigenous Business", href: "/indigenous" },
  { label: "Automotive", href: "/automotive" },
  { label: "Construction & Real Estate", href: "/construction" },
  { label: "Independent Contractors", href: "/contractors" },
  { label: "Child Care, Senior Care & Medical", href: "/carehomes" },
  { label: "Gym, Fitness & Beauty", href: "/gyms" },
  { label: "Restaurant & Retail", href: "/restaurants" },
  { label: "Women Entrepreneurs", href: "/womenentrepreneurs" },
];

const FOOTER_COMPANY = [
  { label: "About Us", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "$149 Offer", href: "/offer149" },
];

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/gogetca/", color: "#1877F2" },
  { label: "Instagram", href: "https://www.instagram.com/gogetinc25/", color: "#E1306C" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/gogetinc/", color: "#0A66C2" },
  { label: "X / Twitter", href: "https://x.com/GoGet1285790/", color: "#1DA1F2" },
  { label: "YouTube", href: "https://www.youtube.com/@GoGet-bookkeeping-tax-payroll/", color: "#FF0000" },
  { label: "TikTok", href: "https://www.tiktok.com/@gogetbookkeeping", color: "#333" },
];

const mobileLink = {
  display: "block",
  padding: "10px 12px",
  borderRadius: "8px",
  textDecoration: "none",
  color: "#1F2937",
  fontSize: "15px",
  fontWeight: 500,
};

const mobileSectionBtn = {
  background: "none",
  border: "none",
  width: "100%",
  textAlign: "left",
  padding: "10px 12px",
  fontSize: "15px",
  fontWeight: 600,
  color: "#1a73b5",
  cursor: "pointer",
};

function SiteNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileSection, setMobileSection] = useState(null);
  const location = useLocation();

  const isActive = (href) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <>
      {/* Promo Bar */}
      <div
        style={{ background: "#0e7fa8", padding: "9px 16px", textAlign: "center", cursor: "pointer" }}
        onClick={() => window.location.href = "/offer149"}
      >
        <span style={{ background: "#F5C842", color: "#0D2137", fontWeight: 700, fontSize: "11px", padding: "2px 10px", borderRadius: "50px", marginRight: "10px", letterSpacing: "0.5px" }}>LIMITED OFFER</span>
        <span style={{ color: "#fff", fontWeight: 600, fontSize: "13px" }}>Bookkeeping, Payroll &amp; Tax — Only </span>
        <span style={{ color: "#F5C842", fontWeight: 800, fontSize: "14px" }}>$149/Month</span>
        <span style={{ color: "#fff", fontWeight: 600, fontSize: "13px" }}> · </span>
        <span style={{ color: "#F5C842", fontWeight: 700, fontSize: "13px", textDecoration: "underline" }}>Claim Now →</span>
      </div>

      {/* Navbar */}
      <nav
        style={{ background: "#fff", borderBottom: "1px solid #E5E7EB", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 1000, boxShadow: "0 1px 8px rgba(0,0,0,0.06)", height: "68px" }}
        onMouseLeave={() => setOpenDropdown(null)}
      >
        {/* Logo — wider, proper wordmark treatment */}
        <a href="/" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none", flexShrink: 0 }}>
          <img
            src={LOGO_URL}
            alt="GO-GET Inc."
            style={{ width: "44px", height: "44px", borderRadius: "10px", objectFit: "cover", flexShrink: 0 }}
          />
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
            <span style={{ fontWeight: 800, fontSize: "20px", color: "#1a73b5", letterSpacing: "-0.3px" }}>GO-GET</span>
            <span style={{ fontSize: "11px", color: "#6B7280", fontWeight: 500, letterSpacing: "0.5px" }}>Bookkeeping · Payroll · Tax</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div style={{ display: "flex", gap: "2px", alignItems: "center", height: "100%" }} className="desktop-nav">
          {NAV_LINKS.map((l) => (
            <div
              key={l.label}
              style={{ position: "relative", height: "100%", display: "flex", alignItems: "center" }}
              onMouseEnter={() => l.dropdown ? setOpenDropdown(l.dropdown) : setOpenDropdown(null)}
            >
              <a
                href={l.href}
                style={{
                  color: isActive(l.href) ? "#1a73b5" : "#374151",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: isActive(l.href) ? 700 : 500,
                  padding: "0 14px",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  borderBottom: isActive(l.href) ? "3px solid #1a73b5" : "3px solid transparent",
                  transition: "all 0.15s"
                }}
              >
                {l.label}
                {l.dropdown && <span style={{ fontSize: "9px", opacity: 0.5 }}>▾</span>}
              </a>

              {/* Services Mega Menu */}
              {l.dropdown === "services" && openDropdown === "services" && (
                <div style={{ position: "absolute", top: "68px", left: "50%", transform: "translateX(-50%)", background: "#fff", borderRadius: "16px", boxShadow: "0 20px 60px rgba(0,0,0,0.14)", border: "1px solid #E5E7EB", zIndex: 2000, display: "grid", gridTemplateColumns: "repeat(3, 210px)", overflow: "hidden", minWidth: "630px" }}>
                  {SERVICES_MENU.map((group, gi) => (
                    <div key={group.group} style={{ padding: "20px 16px", background: gi % 2 === 0 ? "#fff" : "#F9FAFB", borderRight: gi < 2 ? "1px solid #E5E7EB" : "none" }}>
                      <div style={{ fontSize: "11px", fontWeight: 700, color: "#1a73b5", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "12px", paddingBottom: "8px", borderBottom: "2px solid #EFF6FF" }}>{group.group}</div>
                      {group.items.map(item => (
                        <a key={item.label} href={item.href}
                          style={{ display: "block", padding: "7px 8px", borderRadius: "8px", textDecoration: "none", fontSize: "13px", color: item.highlight ? "#0D2137" : "#374151", fontWeight: item.highlight ? 700 : 400, background: item.highlight ? "#F5C842" : "transparent", marginBottom: "2px" }}
                          onMouseEnter={e => { if (!item.highlight) e.currentTarget.style.background = "#EFF6FF"; }}
                          onMouseLeave={e => { if (!item.highlight) e.currentTarget.style.background = "transparent"; }}>
                          {item.label}
                        </a>
                      ))}
                    </div>
                  ))}
                  <div style={{ gridColumn: "1/-1", background: "linear-gradient(90deg, #0D2137, #1a73b5)", padding: "12px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "13px" }}>Not sure what you need? Book a free 15-min call.</span>
                    <a href="/book" style={{ background: "#F5C842", color: "#0D2137", fontWeight: 700, fontSize: "12px", padding: "7px 18px", borderRadius: "50px", textDecoration: "none" }}>Book Free Consult</a>
                  </div>
                </div>
              )}

              {/* Industries Dropdown */}
              {l.dropdown === "industries" && openDropdown === "industries" && (
                <div style={{ position: "absolute", top: "68px", left: "50%", transform: "translateX(-50%)", background: "#fff", borderRadius: "14px", boxShadow: "0 20px 50px rgba(0,0,0,0.12)", border: "1px solid #E5E7EB", zIndex: 2000, padding: "16px", minWidth: "250px" }}>
                  <div style={{ fontSize: "11px", fontWeight: 700, color: "#1a73b5", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "10px" }}>Industries We Serve</div>
                  {INDUSTRIES_MENU.map(item => (
                    <a key={item.label} href={item.href}
                      style={{ display: "block", padding: "8px 10px", borderRadius: "8px", textDecoration: "none", fontSize: "13px", color: "#374151", fontWeight: 400 }}
                      onMouseEnter={e => e.currentTarget.style.background = "#EFF6FF"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                      {item.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          <a href="/offer149" style={{ background: "linear-gradient(135deg, #0e7fa8, #0a5a7a)", color: "#F5C842", fontWeight: 700, fontSize: "12px", padding: "8px 16px", borderRadius: "50px", textDecoration: "none", border: "2px solid rgba(245,200,66,0.3)", marginLeft: "8px", whiteSpace: "nowrap" }}>
            $149 Offer
          </a>
          <a href="/book" style={{ background: "linear-gradient(135deg, #1a73b5, #17a2b8)", color: "#fff", padding: "10px 20px", borderRadius: "8px", textDecoration: "none", fontSize: "13px", fontWeight: 700, boxShadow: "0 4px 12px rgba(26,115,181,0.25)", marginLeft: "8px", whiteSpace: "nowrap" }}>
            Book Free Consult
          </a>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: "none", border: "1px solid #E5E7EB", borderRadius: "8px", width: "42px", height: "42px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "5px" }}
          className="hamburger-btn"
        >
          <span style={{ width: "20px", height: "2px", background: "#1a73b5", display: "block" }} />
          <span style={{ width: "20px", height: "2px", background: "#1a73b5", display: "block" }} />
          <span style={{ width: "20px", height: "2px", background: "#1a73b5", display: "block" }} />
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div style={{ background: "#fff", borderBottom: "1px solid #E5E7EB", padding: "16px 20px", boxShadow: "0 8px 24px rgba(0,0,0,0.08)", zIndex: 999, position: "relative" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <a href="/" style={mobileLink} onClick={() => setMobileOpen(false)}>Home</a>
            <div>
              <button onClick={() => setMobileSection(mobileSection === "services" ? null : "services")} style={mobileSectionBtn}>
                Services {mobileSection === "services" ? "▴" : "▾"}
              </button>
              {mobileSection === "services" && SERVICES_MENU.map(group => (
                <div key={group.group} style={{ paddingLeft: "16px", marginBottom: "8px" }}>
                  <div style={{ fontSize: "11px", fontWeight: 700, color: "#1a73b5", letterSpacing: "0.8px", textTransform: "uppercase", padding: "6px 0 4px" }}>{group.group}</div>
                  {group.items.map(item => (
                    <a key={item.label} href={item.href} style={{ ...mobileLink, fontSize: "13px", padding: "6px 10px" }} onClick={() => setMobileOpen(false)}>{item.label}</a>
                  ))}
                </div>
              ))}
            </div>
            <div>
              <button onClick={() => setMobileSection(mobileSection === "industries" ? null : "industries")} style={mobileSectionBtn}>
                Industries {mobileSection === "industries" ? "▴" : "▾"}
              </button>
              {mobileSection === "industries" && (
                <div style={{ paddingLeft: "16px" }}>
                  {INDUSTRIES_MENU.map(item => (
                    <a key={item.label} href={item.href} style={{ ...mobileLink, fontSize: "13px", padding: "6px 10px" }} onClick={() => setMobileOpen(false)}>{item.label}</a>
                  ))}
                </div>
              )}
            </div>
            <a href="/pricing" style={mobileLink} onClick={() => setMobileOpen(false)}>Pricing</a>
            <a href="/about" style={mobileLink} onClick={() => setMobileOpen(false)}>About</a>
            <a href="/testimonials" style={mobileLink} onClick={() => setMobileOpen(false)}>Testimonials</a>
            <a href="/#contact" style={mobileLink} onClick={() => setMobileOpen(false)}>Contact</a>
            <a href="/offer149" style={{ background: "#0e7fa8", color: "#F5C842", fontWeight: 800, fontSize: "14px", padding: "12px 16px", borderRadius: "10px", textDecoration: "none", marginTop: "8px", textAlign: "center" }} onClick={() => setMobileOpen(false)}>
              $149 Limited Offer
            </a>
            <a href="/book" style={{ background: "linear-gradient(135deg, #1a73b5, #17a2b8)", color: "#fff", fontWeight: 700, fontSize: "14px", padding: "12px 16px", borderRadius: "10px", textDecoration: "none", textAlign: "center" }} onClick={() => setMobileOpen(false)}>
              Book Free Consult
            </a>
          </div>
        </div>
      )}
    </>
  );
}

function SiteFooter() {
  return (
    <footer style={{ background: "#06111f", paddingTop: "64px" }}>
      {/* Trust Badges Bar */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.07)", paddingBottom: "32px", marginBottom: "48px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "1.5px", textTransform: "uppercase" }}>Proud Member Of</span>
          </div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "40px", flexWrap: "wrap" }}>
            {/* Saskatoon West Business Association */}
            <div style={{ background: "rgba(255,255,255,0.95)", borderRadius: "12px", padding: "14px 24px", display: "flex", alignItems: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.3)" }}>
              <img
                src={SWBA_LOGO}
                alt="Saskatoon West Business Association Member"
                style={{ height: "48px", width: "auto", objectFit: "contain" }}
              />
            </div>
            {/* Saskatchewan Chamber of Commerce */}
            <div style={{ background: "rgba(255,255,255,0.95)", borderRadius: "12px", padding: "14px 24px", display: "flex", alignItems: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.3)" }}>
              <img
                src={SKCC_LOGO}
                alt="Saskatchewan Chamber of Commerce Member"
                style={{ height: "48px", width: "auto", objectFit: "contain" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "40px", marginBottom: "48px" }}>

          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <img src={LOGO_URL} alt="GO-GET Inc." style={{ width: "44px", height: "44px", borderRadius: "10px", objectFit: "cover" }} />
              <div>
                <div style={{ fontWeight: 800, fontSize: "19px", color: "#fff", lineHeight: 1 }}>GO-GET Inc.</div>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", letterSpacing: "0.5px", marginTop: "2px" }}>Accounting & Bookkeeping · SK</div>
              </div>
            </div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", lineHeight: 1.7, marginBottom: "20px" }}>
              Saskatchewan's trusted full-service accounting firm. Saskatoon & Regina. 500+ clients. Since 2021.
            </p>
            <div style={{ marginBottom: "16px" }}>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "10px" }}>Follow Us</div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {SOCIAL_LINKS.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "6px 12px", color: "#fff", textDecoration: "none", fontSize: "12px", fontWeight: 500 }}
                    onMouseEnter={e => { e.currentTarget.style.background = s.color; e.currentTarget.style.borderColor = s.color; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}>
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", lineHeight: 1.8 }}>
              <div>Phone: <a href="tel:+13062275905" style={{ color: "#1a73b5", textDecoration: "none" }}>+1 (306) 227-5905</a></div>
              <div>Email: <a href="mailto:Info@Go-Get.ca" style={{ color: "#1a73b5", textDecoration: "none" }}>Info@Go-Get.ca</a></div>
            </div>
          </div>

          {/* Services */}
          <div>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>Services</div>
            {FOOTER_SERVICES.map(l => (
              <a key={l.label} href={l.href} style={{ display: "block", color: "rgba(255,255,255,0.5)", fontSize: "13px", textDecoration: "none", marginBottom: "9px", fontWeight: 400 }}
                onMouseEnter={e => { e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}>
                {l.label}
              </a>
            ))}
          </div>

          {/* Industries */}
          <div>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>Industries</div>
            {FOOTER_INDUSTRIES.map(s => (
              <a key={s.label} href={s.href} style={{ display: "block", color: "rgba(255,255,255,0.5)", fontSize: "13px", textDecoration: "none", marginBottom: "9px", fontWeight: 400 }}
                onMouseEnter={e => { e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}>
                {s.label}
              </a>
            ))}
          </div>

          {/* Company + Addresses */}
          <div>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "16px" }}>Company</div>
            {FOOTER_COMPANY.map(l => (
              <a key={l.label} href={l.href} style={{ display: "block", color: "rgba(255,255,255,0.5)", fontSize: "13px", textDecoration: "none", marginBottom: "9px", fontWeight: 400 }}
                onMouseEnter={e => { e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}>
                {l.label}
              </a>
            ))}
            <div style={{ marginTop: "20px", padding: "14px", background: "rgba(255,255,255,0.04)", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.07)" }}>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px", fontWeight: 600, marginBottom: "3px" }}>📍 Saskatoon</div>
              <a href="https://maps.google.com/?q=535+20th+St+W+Saskatoon+SK+S7M+0X6" target="_blank" rel="noreferrer" style={{ color: "rgba(255,255,255,0.45)", fontSize: "11px", textDecoration: "underline", display: "block", lineHeight: 1.5 }}>535 20th St W, Saskatoon, SK S7M 0X6</a>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px", fontWeight: 600, marginTop: "10px", marginBottom: "3px" }}>📍 Regina</div>
              <a href="https://maps.google.com/?q=2806+Dewdney+Ave+Regina+SK+S4T+0X7" target="_blank" rel="noreferrer" style={{ color: "rgba(255,255,255,0.45)", fontSize: "11px", textDecoration: "underline", display: "block", lineHeight: 1.5 }}>2806 Dewdney Ave, Regina, SK S4T 0X7</a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "12px" }}>© 2026 GO-GET Inc. All rights reserved. · Saskatoon & Regina, Saskatchewan, Canada</div>
          <div style={{ display: "flex", gap: "20px" }}>
            {["Privacy Policy", "Terms of Service", "Sitemap"].map(l => (
              <a key={l} href="#" style={{ color: "rgba(255,255,255,0.25)", fontSize: "12px", textDecoration: "none" }}
                onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.25)"}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function SiteLayout() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif" }}>
      <SiteNavbar />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
