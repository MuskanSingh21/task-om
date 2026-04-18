import { useState, useEffect, useRef } from "react";

/* ─── Image data ─── */
const colImages = [
  [
    "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&q=80",
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&q=80",
    "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&q=80",
  ],
  [
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80",
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80",
    "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=400&q=80",
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&q=80",
  ],
  [
    "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=400&q=80",
    "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=400&q=80",
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80",
  ],
  [
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400&q=80",
    "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400&q=80",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&q=80",
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80",
  ],
];

/* ─── PG Listings data ─── */
const pgListings = [
  {
    id: "PN001",
    title: "Sunshine Homes",
    location: "Sector 126 Noida / Amity University",
    address: "Sector 126 Noida/ Amity University",
    type: "Boys",
    tag: "Student",
    status: "open",
    rating: 4.9,
    reviews: 74,
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80",
    beds: [
      { label: "1 x Beds", price: "₹18,000/mo" },
      { label: "2 x Beds", price: "₹11,500/mo" },
      { label: "3 x Beds", price: "₹9,500/mo" },
    ],
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.5!2d77.3890!3d28.5450!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDMyJzQyLjAiTiA3N8KwMjMnMjAuNCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin",
  },
  {
    id: "PN002",
    title: "Sunshine Plus",
    location: "Sector 126/125 Noida / Amity University",
    address: "Sector 126/125 Noida / Amity University",
    type: "Boys",
    tag: "Student",
    status: "open",
    rating: 4.8,
    reviews: 58,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80",
    beds: [
      { label: "1 x Beds", price: "₹27,000/mo" },
      { label: "2 x Beds", price: "₹15,000/mo" },
      { label: "3 x Beds", price: "₹13,000/mo" },
    ],
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.5!2d77.3910!3d28.5440!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDMyJzM4LjQiTiA3N8KwMjMnMjcuNiJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin",
  },
  {
    id: "PN003",
    title: "The Roof",
    location: "Sector 125/126 Noida / HCL Company",
    address: "Sector 125/126 Noida / Near HCL",
    type: "Boys",
    tag: "Working",
    status: "full",
    rating: 4.2,
    reviews: 31,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
    beds: [
      { label: "1 x Beds", price: "₹16,000/mo" },
      { label: "2 x Beds", price: "₹8,000/mo" },
      { label: "3 x Beds", price: "₹7,000/mo" },
    ],
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.5!2d77.3870!3d28.5430!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin",
  },
  {
    id: "PN004",
    title: "Elite Ladies Hostel",
    location: "Sector 29, Faridabad",
    address: "Sector 29, Faridabad, Haryana",
    type: "Girls",
    tag: "Student",
    status: "open",
    rating: 4.9,
    reviews: 92,
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=600&q=80",
    beds: [
      { label: "1 x Beds", price: "₹8,000/mo" },
      { label: "2 x Beds", price: "₹5,500/mo" },
      { label: "3 x Beds", price: "₹4,500/mo" },
    ],
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.0!2d77.3119!3d28.4089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin",
  },
  {
    id: "PN005",
    title: "HomeTown Co-living",
    location: "Ballabhgarh, Faridabad",
    address: "Ballabhgarh, Faridabad, Haryana",
    type: "Girls",
    tag: "Working",
    status: "open",
    rating: 4.3,
    reviews: 44,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80",
    beds: [
      { label: "1 x Beds", price: "₹6,000/mo" },
      { label: "2 x Beds", price: "₹4,000/mo" },
      { label: "3 x Beds", price: "₹3,500/mo" },
    ],
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3511.0!2d77.3300!3d28.3420!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin",
  },
  {
    id: "PN006",
    title: "Metro PG Stay",
    location: "Sector 12, Faridabad",
    address: "Sector 12, Faridabad, Haryana",
    type: "Boys",
    tag: "Working",
    status: "open",
    rating: 4.0,
    reviews: 28,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80",
    beds: [
      { label: "1 x Beds", price: "₹5,800/mo" },
      { label: "2 x Beds", price: "₹3,800/mo" },
      { label: "3 x Beds", price: "₹3,200/mo" },
    ],
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.0!2d77.3200!3d28.4200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin",
  },
];

/* ─── useWindowWidth hook ─── */
function useWindowWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const handler = () => setW(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return w;
}

/* ─── Infinite Scrolling Image Column ─── */
function ImageColumn({ images, direction = "up", duration = 18000 }) {
  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const posRef = useRef(0);
  const GAP = 8;
  const heights = images.map((_, i) => (i % 2 === 0 ? 180 : 140));
  const singleH = heights.reduce((a, b) => a + b, 0) + heights.length * GAP;
  const tripled = [...images, ...images, ...images];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const pxPerFrame = singleH / (duration / 16);
    posRef.current = direction === "down" ? -singleH : 0;
    const animate = () => {
      if (direction === "up") {
        posRef.current -= pxPerFrame;
        if (posRef.current <= -singleH) posRef.current += singleH;
      } else {
        posRef.current += pxPerFrame;
        if (posRef.current >= 0) posRef.current -= singleH;
      }
      track.style.transform = `translateY(${posRef.current}px)`;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [direction, duration, singleH]);

  return (
    <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
      <div ref={trackRef} style={{ display: "flex", flexDirection: "column", gap: GAP, willChange: "transform" }}>
        {tripled.map((src, i) => (
          <div key={i} style={{ height: heights[i % images.length], borderRadius: 12, overflow: "hidden", flexShrink: 0 }}>
            <img src={src} alt="PG Room" loading="lazy"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Star Rating ─── */
function Stars({ rating }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="12" height="12" viewBox="0 0 24 24"
          fill={s <= Math.round(rating) ? "#F5A623" : "#e0e0e0"}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
      <span style={{ fontSize: 12, fontWeight: 700, color: "#F5A623", marginLeft: 4 }}>{rating}</span>
    </div>
  );
}

/* ─── Navbar ─── */
function Navbar({ scrolled, currentPage, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const w = useWindowWidth();
  const isMobile = w < 768;

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(255,245,237,0.98)" : "#fff",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(26,43,95,0.08)",
      boxShadow: scrolled ? "0 4px 24px rgba(26,43,95,0.08)" : "0 1px 12px rgba(0,0,0,0.05)",
      transition: "all 0.3s",
    }}>
      {/* Top contact bar — desktop only */}
      {!isMobile && (
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 24,
          padding: "5px 40px", background: "rgba(26,43,95,0.02)",
          borderBottom: "1px solid rgba(26,43,95,0.06)",
        }}>
          {[
            { href: "tel:+918130238788", label: "📞 +91-8130238788" },
            { href: "mailto:info@pgnow.co.in", label: "✉️ info@pgnow.co.in" },
          ].map(({ href, label }) => (
            <a key={href} href={href}
              style={{ color: "#666", textDecoration: "none", fontSize: 12, display: "flex", alignItems: "center", gap: 5, transition: "color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.color = "#F5A623"}
              onMouseLeave={e => e.currentTarget.style.color = "#666"}>
              {label}
            </a>
          ))}
        </div>
      )}

      {/* Main row */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: isMobile ? "0 16px" : "0 40px",
        height: isMobile ? 56 : 64,
      }}>
        {/* Logo */}
        <div onClick={() => { setPage("home"); setMenuOpen(false); }}
          style={{ cursor: "pointer", display: "flex", alignItems: "center" }}>
          <img
            src="/Logo.jpg"
            alt="PG New Logo is this"
            style={{ height: isMobile ? 38 : 46, width: "auto", objectFit: "contain", display: "block" }}
          />
        </div>
      <div>
        
      </div>

        {/* Desktop links */}
        {!isMobile && (
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {[{ label: "Home", key: "home" }, { label: "Our Livings", key: "our-livings" }].map(({ label, key }) => (
              <button key={key} onClick={() => setPage(key)}
                style={{
                  fontFamily: "'DM Sans',sans-serif", fontSize: 15, border: "none", cursor: "pointer",
                  padding: "8px 16px", borderRadius: 8, transition: "all 0.2s",
                  background: currentPage === key ? "rgba(245,166,35,0.1)" : "transparent",
                  color: currentPage === key ? "#F5A623" : "#1A2B5F",
                  fontWeight: currentPage === key ? 600 : 400,
                }}
                onMouseEnter={e => { e.currentTarget.style.color = "#F5A623"; e.currentTarget.style.background = "rgba(245,166,35,0.08)"; }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = currentPage === key ? "#F5A623" : "#1A2B5F";
                  e.currentTarget.style.background = currentPage === key ? "rgba(245,166,35,0.1)" : "transparent";
                }}>
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{ background: "transparent", border: "none", cursor: "pointer", padding: 8, display: "flex", flexDirection: "column", gap: 5 }}>
            {[0, 1, 2].map(i => (
              <span key={i} style={{
                display: "block", width: 22, height: 2.5, background: "#1A2B5F", borderRadius: 4,
                transition: "all 0.25s",
                transform: menuOpen
                  ? i === 0 ? "translateY(7.5px) rotate(45deg)"
                    : i === 2 ? "translateY(-7.5px) rotate(-45deg)" : "scaleX(0)"
                  : "none",
              }} />
            ))}
          </button>
        )}
      </div>

      {/* Mobile menu */}
      {isMobile && (
        <div style={{
          overflow: "hidden",
          maxHeight: menuOpen ? 400 : 0,
          transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)",
          background: "#fff",
          borderTop: menuOpen ? "1px solid rgba(26,43,95,0.07)" : "none",
        }}>
          <div style={{ padding: "14px 20px 22px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 14, paddingBottom: 12, borderBottom: "1px solid rgba(26,43,95,0.07)" }}>
              <a href="tel:+918130238788" style={{ color: "#555", fontSize: 13, textDecoration: "none" }}>📞 +91-8130238788</a>
              <a href="mailto:info@pgnow.co.in" style={{ color: "#555", fontSize: 13, textDecoration: "none" }}>✉️ info@pgnow.co.in</a>
            </div>
            {[{ label: "🏠 Home", key: "home" }, { label: "🛏 Our Livings", key: "our-livings" }].map(({ label, key }) => (
              <button key={key} onClick={() => { setPage(key); setMenuOpen(false); }}
                style={{
                  display: "block", width: "100%", textAlign: "left",
                  padding: "12px 4px", fontFamily: "'DM Sans',sans-serif", fontSize: 15,
                  color: "#1A2B5F", background: "transparent", border: "none",
                  borderBottom: "1px solid rgba(26,43,95,0.05)", fontWeight: 500, cursor: "pointer",
                }}>{label}</button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

/* ─── Map Modal ─── */
function MapModal({ pg, onClose }) {
  if (!pg) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, background: "rgba(10,20,60,0.6)",
        zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20, backdropFilter: "blur(4px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff", borderRadius: 20, overflow: "hidden",
          width: "100%", maxWidth: 700,
          boxShadow: "0 24px 80px rgba(0,0,0,0.35)",
          animation: "fadeUp 0.3s ease both",
        }}
      >
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "16px 20px", borderBottom: "1px solid rgba(26,43,95,0.08)",
        }}>
          <div>
            <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 16, color: "#1A2B5F" }}>{pg.title}</div>
            <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>{pg.address}</div>
          </div>
          <button onClick={onClose}
            style={{
              background: "#f0f2f8", border: "none", cursor: "pointer",
              width: 32, height: 32, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, color: "#1A2B5F", fontWeight: 700,
            }}>×</button>
        </div>
        <div style={{ height: 380, position: "relative" }}>
          <iframe
            title={`Map - ${pg.title}`}
            src={pg.mapSrc}
            style={{ width: "100%", height: "100%", border: "none" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div style={{
          padding: "12px 20px", background: "#f8faff",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 8,
        }}>
          <span style={{ fontSize: 12, color: "#888" }}>📍 {pg.location}</span>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(pg.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 12, fontWeight: 700, color: "#1A49A8", textDecoration: "none" }}
          >
            Open in Google Maps →
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Listing Card ─── */
function ListingCard({ pg, index, isMobile, onMapClick }) {
  const typeColor = pg.type === "Girls" ? "#E91E8C" : pg.type === "Boys" ? "#1A2B5F" : "#1A9E75";
  const tagColor = pg.tag === "Student" ? "#1A2B5F" : "#1ABCA0";
  const isOpen = pg.status === "open";

  return (
    <div
      style={{
        background: "#fff", borderRadius: 20, overflow: "hidden",
        border: "1px solid rgba(26,43,95,0.08)",
        boxShadow: "0 2px 16px rgba(26,43,95,0.07)",
        marginBottom: 20,
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        transition: "transform 0.22s, box-shadow 0.22s",
        animation: `fadeUp 0.5s ease ${index * 0.08}s both`,
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 36px rgba(26,43,95,0.13)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 16px rgba(26,43,95,0.07)"; }}
    >
      {/* Image */}
      <div style={{
        width: isMobile ? "100%" : 220,
        height: isMobile ? 200 : "auto",
        flexShrink: 0, position: "relative", overflow: "hidden",
        minHeight: isMobile ? "auto" : 240,
      }}>
        <img src={pg.image} alt={pg.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.4s" }}
          onMouseEnter={e => e.target.style.transform = "scale(1.07)"}
          onMouseLeave={e => e.target.style.transform = "scale(1)"} />
        <div style={{
          position: "absolute", top: 10, left: 10,
          background: typeColor, color: "#fff", fontSize: 10, fontWeight: 700,
          fontFamily: "'DM Sans',sans-serif", padding: "3px 10px", borderRadius: 99,
          display: "flex", alignItems: "center", gap: 4,
        }}>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
          </svg>
          {pg.type}
        </div>
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, padding: "7px 12px",
          background: isOpen ? "rgba(245,166,35,0.95)" : "rgba(177, 36, 50, 0.9)",
          color: "#fff", fontSize: 11, fontWeight: 700,
          textAlign: "center", letterSpacing: "0.05em",
          fontFamily: "'DM Sans',sans-serif",
        }}>
          {isOpen ? "● Booking Open" : "✕ 100% Occupied"}
        </div>
      </div>

      {/* Body */}
      <div style={{
        flex: 1, padding: isMobile ? "16px" : "20px 24px",
        display: "flex", flexDirection: "column", justifyContent: "space-between", minWidth: 0,
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
            <span style={{
              fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 10,
              color: "#fff", background: tagColor, padding: "3px 10px", borderRadius: 99,
            }}>⇄ {pg.tag}</span>
            <span style={{ fontSize: 11, color: "#ccc" }}>{pg.id}</span>
          </div>

          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: isMobile ? 17 : 19, color: "#1A2B5F", marginBottom: 5 }}>
            {pg.id} - {pg.title}
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: 5, color: "#888", fontSize: 12, marginBottom: 10, lineHeight: 1.5 }}>
            <svg style={{ flexShrink: 0, marginTop: 1 }} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F5A623" strokeWidth="2.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            {pg.address}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <Stars rating={pg.rating} />
            <span style={{ fontSize: 11, color: "#aaa" }}>({pg.reviews} reviews)</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 4 }}>
            {pg.beds.map((b, i) => (
              <div key={i} style={{
                background: "#f4f7ff", borderRadius: 10,
                padding: isMobile ? "8px 10px" : "10px 12px",
                border: "1px solid rgba(26,43,95,0.06)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 10, color: "#999", marginBottom: 5, fontFamily: "'DM Sans',sans-serif" }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#1A2B5F" strokeWidth="2">
                    <path d="M2 4v16M2 8h18a2 2 0 012 2v10M2 14h20" /><rect x="6" y="8" width="4" height="4" rx="1" />
                  </svg>
                  {b.label}
                </div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: isMobile ? 12 : 13, color: "#1A2B5F" }}>
                  {b.price}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div style={{
          display: "flex", gap: 8, paddingTop: 14,
          borderTop: "1px solid rgba(26,43,95,0.07)",
          flexWrap: "wrap", alignItems: "center",
        }}>
          <button
            disabled={!isOpen}
            onClick={() => isOpen && alert(`Booking for ${pg.title}!`)}
            style={{
              background: isOpen ? "linear-gradient(135deg,#F5A623,#e8920f)" : "#eee",
              color: isOpen ? "#fff" : "#aaa",
              border: "none", cursor: isOpen ? "pointer" : "not-allowed",
              fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13,
              padding: "9px 22px", borderRadius: 99,
              whiteSpace: "nowrap", flexShrink: 0,
              boxShadow: isOpen ? "0 4px 14px rgba(245,166,35,0.38)" : "none",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => { if (isOpen) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 7px 20px rgba(245,166,35,0.5)"; } }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = isOpen ? "0 4px 14px rgba(245,166,35,0.38)" : "none"; }}
          >
            {isOpen ? "Reserve Now" : "Waitlist"}
          </button>

          <button
            onClick={() => alert(`Visit scheduled for ${pg.title}!`)}
            style={{
              background: "transparent", color: "#1A2B5F",
              border: "1.5px solid rgba(26,43,95,0.2)",
              cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 13,
              padding: "9px 18px", borderRadius: 99,
              whiteSpace: "nowrap", flexShrink: 0,
              transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#1A2B5F"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#1A2B5F"; }}
          >
            Schedule A Visit
          </button>

          <button
            onClick={() => onMapClick(pg)}
            style={{
              marginLeft: "auto",
              background: "transparent", color: "#1A49A8",
              border: "1.5px solid rgba(26,73,168,0.2)",
              cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 12,
              padding: "8px 14px", borderRadius: 99,
              whiteSpace: "nowrap", flexShrink: 0,
              display: "flex", alignItems: "center", gap: 5,
              transition: "all 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(26,73,168,0.07)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1A49A8" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            View on Map
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Our Livings Page ─── */
function OurLivingsPage({ setPage }) {
  const [genderFilter, setGenderFilter] = useState("All Genders");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [sortBy, setSortBy] = useState("Sort by Price");
  const [search, setSearch] = useState("");
  const [mapPg, setMapPg] = useState(null);
  const w = useWindowWidth();
  const isMobile = w < 768;
  const navH = isMobile ? 56 : 96;

  const locations = [
    "All Locations", "Noida", "Faridabad", "Sector 126",
    "Sector 125", "Ballabhgarh", "Sector 12", "Sector 29",
  ];

  const filtered = pgListings
    .filter((pg) => {
      const matchGender = genderFilter === "All Genders" || pg.type === genderFilter;
      const matchLoc = locationFilter === "All Locations" ||
        pg.location.toLowerCase().includes(locationFilter.toLowerCase());
      const matchSearch =
        pg.title.toLowerCase().includes(search.toLowerCase()) ||
        pg.location.toLowerCase().includes(search.toLowerCase());
      return matchGender && matchLoc && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === "Price: Low to High")
        return parseInt(a.beds[0].price.replace(/\D/g, "")) - parseInt(b.beds[0].price.replace(/\D/g, ""));
      if (sortBy === "Price: High to Low")
        return parseInt(b.beds[0].price.replace(/\D/g, "")) - parseInt(a.beds[0].price.replace(/\D/g, ""));
      if (sortBy === "Rating") return b.rating - a.rating;
      return 0;
    });

  const selectStyle = {
    fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#1A2B5F",
    background: "#fff", border: "1.5px solid rgba(26,43,95,0.15)",
    borderRadius: 12, padding: "9px 14px", cursor: "pointer",
    outline: "none", appearance: "none", WebkitAppearance: "none",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%231A2B5F' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat", backgroundPosition: "right 10px center",
    paddingRight: 32, minWidth: isMobile ? "100%" : 160,
    flex: isMobile ? 1 : "none",
  };

  return (
    <>
      {mapPg && <MapModal pg={mapPg} onClose={() => setMapPg(null)} />}

      <div style={{ background: "#f4f7ff", minHeight: "100vh", paddingTop: navH, fontFamily: "'DM Sans',sans-serif" }}>

        {/* ── Hero Banner ── */}
        <div style={{
          background: "linear-gradient(135deg,#e8f0fb 0%,#c8daf7 100%)",
          padding: isMobile ? "28px 18px 24px" : "48px 60px 40px",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: -40, right: -40, width: 260, height: 260,
            borderRadius: "50%", background: "rgba(26,43,95,0.06)", pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", bottom: -60, left: "30%", width: 180, height: 180,
            borderRadius: "50%", background: "rgba(245,166,35,0.08)", pointerEvents: "none",
          }} />

          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16, position: "relative", zIndex: 1 }}>
            <button onClick={() => setPage("home")}
              style={{ background: "transparent", border: "none", color: "#888", fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", padding: 0 }}>
              Home
            </button>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#bbb" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
            <span style={{ color: "#1A49A8", fontSize: 13, fontWeight: 600 }}>Our Livings</span>
          </div>

          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexWrap: "wrap", gap: 20, position: "relative", zIndex: 1,
          }}>
            {/* Left text */}
            <div style={{ flex: 1, minWidth: 240 }}>
              {/* Brand pill */}
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                background: "#fff", borderRadius: 99, padding: "4px 14px 4px 8px",
                marginBottom: 16, boxShadow: "0 2px 8px rgba(26,43,95,0.1)",
              }}>
                <img src="/Logo.jpg" alt="PG Now" style={{ height: 24, width: "auto", objectFit: "contain" }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#1A2B5F", fontFamily: "'Syne',sans-serif" }}>Homes</span>
              </div>

              <h1 style={{
                fontFamily: "'Syne',sans-serif", fontWeight: 800,
                fontSize: isMobile ? 24 : 38, color: "#1A2B5F", lineHeight: 1.2, marginBottom: 10,
              }}>
                PG NOW!{" "}
                <span style={{ color: "#1A49A8" }}>Finest Place</span> to Live
              </h1>

              <p style={{ color: "#666", fontSize: 13, lineHeight: 1.7, maxWidth: 520 }}>
                Paying less and getting the best is probably the best feeling. Joining our family and helping us to make your heart and pocket smile a little more.
              </p>
            </div>

            {/* Right — room image circle */}
            {!isMobile && (
              <div style={{
                width: 210, height: 210, borderRadius: "50%", overflow: "hidden",
                border: "5px solid #fff", boxShadow: "0 8px 40px rgba(26,43,95,0.18)", flexShrink: 0,
              }}>
                <img
                  src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&q=80"
                  alt="PG Room"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            )}
          </div>
        </div>

        {/* ── Sticky Filter Bar ── */}
        <div style={{
          background: "#fff", borderBottom: "1px solid rgba(26,43,95,0.08)",
          padding: isMobile ? "12px 16px" : "14px 40px",
          boxShadow: "0 2px 12px rgba(26,43,95,0.05)",
          position: "sticky", top: navH, zIndex: 50,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            {/* Search */}
            <div style={{
              display: "flex", alignItems: "center",
              background: "#f4f7ff", border: "1.5px solid rgba(26,43,95,0.1)",
              borderRadius: 12, padding: "8px 14px",
              flex: isMobile ? "1 1 100%" : "1",
              minWidth: 180, maxWidth: isMobile ? "100%" : 260, gap: 8,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search PG..."
                style={{
                  border: "none", outline: "none", background: "transparent",
                  fontSize: 13, color: "#1A2B5F", fontFamily: "'DM Sans',sans-serif", width: "100%",
                }}
              />
            </div>

            <select value={genderFilter} onChange={e => setGenderFilter(e.target.value)} style={selectStyle}>
              {["All Genders", "Boys", "Girls"].map(g => <option key={g}>{g}</option>)}
            </select>

            <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)} style={selectStyle}>
              {locations.map(l => <option key={l}>{l}</option>)}
            </select>

            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={selectStyle}>
              {["Sort by Price", "Price: Low to High", "Price: High to Low", "Rating"].map(s => <option key={s}>{s}</option>)}
            </select>

            <span style={{ fontSize: 12, color: "#999", whiteSpace: "nowrap", marginLeft: "auto" }}>
              {filtered.length} PG found
            </span>
          </div>
        </div>

        {/* ── Listings ── */}
        <div style={{
          maxWidth: 900, margin: "0 auto",
          padding: isMobile ? "16px 14px 60px" : "28px 24px 80px",
        }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0" }}>
              <div style={{ fontSize: 48, marginBottom: 14 }}>🏠</div>
              <p style={{ color: "#888", fontSize: 15, fontFamily: "'DM Sans',sans-serif" }}>
                No PG rooms found. Try adjusting your filters.
              </p>
            </div>
          ) : (
            filtered.map((pg, i) => (
              <ListingCard key={pg.id} pg={pg} index={i} isMobile={isMobile} onMapClick={setMapPg} />
            ))
          )}
        </div>
      </div>
    </>
  );
}

/* ─── Home Page ─── */
function HomePage({ setPage }) {
  const [search, setSearch] = useState("");
  const w = useWindowWidth();
  const isMobile = w < 768;
  const isTablet = w >= 768 && w < 1024;
  const colDirs = ["up", "down", "up", "down"];
  const colSpeeds = [18000, 22000, 16000, 20000];
  const navH = isMobile ? 56 : 96;
  const heroH = `calc(100vh - ${navH}px)`;

  return (
    <section style={{
      display: "flex",
      flexDirection: isMobile || isTablet ? "column" : "row",
      height: isMobile || isTablet ? "auto" : heroH,
      minHeight: isMobile || isTablet ? heroH : "unset",
      marginTop: navH,
      background: "#FFF5ED",
      overflow: "hidden",
      position: "relative",
    }}>
      <div style={{ position: "absolute", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle,rgba(245,166,35,0.12) 0%,transparent 70%)", top: -80, left: -80, pointerEvents: "none", animation: "blobAnim 10s ease-in-out infinite" }} />
      <div style={{ position: "absolute", width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(circle,rgba(26,43,95,0.07) 0%,transparent 70%)", bottom: 30, left: 40, pointerEvents: "none", animation: "blobAnim 14s ease-in-out infinite reverse" }} />

      <div style={{
        flex: isMobile || isTablet ? "none" : "0 0 50%",
        width: isMobile || isTablet ? "100%" : "50%",
        height: isMobile || isTablet ? "auto" : "100%",
        padding: isMobile ? "36px 20px 32px" : isTablet ? "48px 48px 36px" : "0 clamp(24px,5vw,80px)",
        display: "flex", flexDirection: "column",
        justifyContent: "center",
        alignItems: isMobile || isTablet ? "center" : "flex-start",
        textAlign: isMobile || isTablet ? "center" : "left",
        position: "relative", zIndex: 2,
      }}>
        <div style={{ maxWidth: isMobile ? "100%" : 520, width: "100%" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(26,43,95,0.06)", color: "#1A2B5F",
            padding: "5px 14px", borderRadius: 99, fontSize: 11, fontWeight: 600,
            marginBottom: 18, border: "1px solid rgba(26,43,95,0.1)",
            animation: "fadeUp 0.6s ease 0.1s both",
          }}>
            <span style={{ width: 6, height: 6, background: "#1ABCA0", borderRadius: "50%", animation: "pulseDot 2s infinite", display: "inline-block" }} />
            Trusted by 500+ residents in Faridabad &amp; Noida
          </div>

          <h1 style={{
            fontFamily: "'Syne',sans-serif", fontWeight: 400, lineHeight: 1.2,
            fontSize: isMobile ? 26 : isTablet ? 34 : "clamp(28px,3.5vw,46px)",
            color: "#1A2B5F", marginBottom: 14,
            animation: "fadeUp 0.7s ease 0.25s both",
          }}>
            Comfortable &amp; Affordable<br />
            PG Rooms Just For you{" "}
            <span style={{ color: "#F5A623", position: "relative", display: "inline-block" }} className="hero-you">
              You!
            </span>
          </h1>

          <p style={{
            color: "#666", fontSize: isMobile ? 14 : 15, lineHeight: 1.65,
            marginBottom: 24, maxWidth: 400,
            margin: isMobile || isTablet ? "0 auto 24px" : "0 0 24px",
            animation: "fadeUp 0.7s ease 0.4s both",
          }}>
            Paying less and getting the best is probably the best feeling. Join our family and let us make your heart and pocket smile.
          </p>

          <div style={{
            display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap",
            justifyContent: isMobile || isTablet ? "center" : "flex-start",
            animation: "fadeUp 0.6s ease 0.55s both",
          }}>
            <button onClick={() => setPage("our-livings")}
              style={{
                background: "#1A2B5F", color: "#fff", border: "none", cursor: "pointer",
                fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 13,
                padding: "11px 24px", borderRadius: 99,
                boxShadow: "0 4px 18px rgba(26,43,95,0.28)", transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(26,43,95,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 18px rgba(26,43,95,0.28)"; }}
            >View Rooms →</button>

            
          </div>

          <div style={{
            display: "flex", alignItems: "center", background: "#fff",
            borderRadius: 14, border: "1.5px solid rgba(26,43,95,0.1)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
            maxWidth: isMobile ? "100%" : 440, overflow: "hidden",
            animation: "fadeUp 0.6s ease 0.7s both",
            margin: isMobile || isTablet ? "0 auto" : "0",
          }}>
            <input
              style={{ flex: 1, border: "none", outline: "none", background: "transparent", padding: "13px 16px", fontSize: 13, color: "#1A2B5F", fontFamily: "'DM Sans',sans-serif" }}
              placeholder="Search PG by location..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button onClick={() => setPage("our-livings")}
              style={{
                background: "#F5A623", color: "#fff", border: "none", cursor: "pointer",
                fontFamily: "'DM Sans',sans-serif", fontWeight: 700, fontSize: 12,
                padding: "10px 16px", margin: 4, borderRadius: 10, whiteSpace: "nowrap",
                boxShadow: "0 2px 12px rgba(245,166,35,0.35)", transition: "transform 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >PG Now</button>
          </div>
        </div>
      </div>

      <div style={{
        flex: 1,
        height: isMobile ? 230 : isTablet ? 290 : "100%",
        display: "flex", gap: 8, overflow: "hidden",
        padding: isMobile ? 0 : "8px 8px 8px 0",
        position: "relative",
      }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 56, height: "100%", background: "linear-gradient(to right,#FFF5ED,transparent)", zIndex: 10, pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 60, background: "linear-gradient(to bottom,#FFF5ED,transparent)", zIndex: 10, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 60, background: "linear-gradient(to top,#FFF5ED,transparent)", zIndex: 10, pointerEvents: "none" }} />

        {colImages.map((imgs, i) => {
          if (isMobile && i >= 2) return null;
          if (isTablet && i >= 3) return null;
          return (
            <div key={i} style={{ flex: 1, overflow: "hidden" }}>
              <ImageColumn images={imgs} direction={colDirs[i]} duration={colSpeeds[i]} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ─── Main App ─── */
export default function App() {
  const [page, setPage] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { height: 100%; }
        html { scroll-behavior: smooth; }
        body {
          overflow-x: hidden;
          font-family: 'DM Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        img { max-width: 100%; display: block; }

        @keyframes blobAnim {
          0%,100% { transform: scale(1) translate(0,0); }
          33%      { transform: scale(1.07) translate(30px,20px); }
          66%      { transform: scale(0.95) translate(-15px,40px); }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(20px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes pulseDot {
          0%,100% { opacity:1; transform:scale(1); }
          50%     { opacity:.4; transform:scale(1.6); }
        }
        @keyframes underlineGrow { to { width:100%; } }

        .hero-you::after {
          content:''; position:absolute; left:0; bottom:-3px; height:3px;
          background:#F5A623; border-radius:99px; width:0;
          animation: underlineGrow 0.9s ease 1.3s forwards;
        }

        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #f0f1f5; }
        ::-webkit-scrollbar-thumb { background: rgba(26,43,95,0.18); border-radius: 99px; }

        button, a { -webkit-tap-highlight-color: transparent; }

        @media (hover: none) and (pointer: coarse) {
          button:hover { transform: none !important; box-shadow: inherit !important; }
        }
      `}</style>

      <Navbar scrolled={scrolled} currentPage={page} setPage={setPage} />
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "our-livings" && <OurLivingsPage setPage={setPage} />}
    </>
  );
}