

import { useState, useEffect, useRef } from "react";

export const CUISINES = [
  { id: "all",      label: "All",       icon: "🍽️" },
  { id: "pizza",    label: "Pizza",     icon: "🍕" },
  { id: "burger",   label: "Burgers",   icon: "🍔" },
  { id: "sushi",    label: "Sushi",     icon: "🍣" },
  { id: "indian",   label: "Indian",    icon: "🍛" },
  { id: "chinese",  label: "Chinese",   icon: "🥡" },
  { id: "mexican",  label: "Mexican",   icon: "🌮" },
  { id: "italian",  label: "Italian",   icon: "🍝" },
  { id: "thai",     label: "Thai",      icon: "🍜" },
  { id: "desserts", label: "Desserts",  icon: "🍰" },
  { id: "healthy",  label: "Healthy",   icon: "🥗" },
  { id: "bbq",      label: "BBQ",       icon: "🔥" },
];

const SORT_OPTIONS = [
  { value: "",          label: "Sort by" },
  { value: "rating",    label: "⭐ Rating" },
  { value: "delivery",  label: "🕐 Fastest Delivery" },
  { value: "cost_asc",  label: "💰 Cost: Low to High" },
];

// ── Chip ─────────────────────────────────────────────────────────────────────

function Chip({ active, icon, label, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        flexShrink: 0,
        display: "flex", alignItems: "center", gap: "6px",
        padding: "7px 15px",
        borderRadius: "999px",
        border: `2px solid ${active ? "#ff5722" : hov ? "#ffcbb8" : "#eee"}`,
        background: active ? "#fff5f2" : hov ? "#fffaf9" : "#fff",
        color: active ? "#ff5722" : hov ? "#ff8c42" : "#555",
        fontFamily: "'Syne', sans-serif",
        fontSize: "13px", fontWeight: "600",
        cursor: "pointer",
        transition: "all 0.18s ease",
        whiteSpace: "nowrap",
        outline: "none",
        transform: active ? "scale(1.03)" : "scale(1)",
        boxShadow: active ? "0 2px 10px rgba(255,87,34,0.15)" : "none",
      }}
    >
      <span style={{ fontSize: "15px", lineHeight: 1 }}>{icon}</span>
      <span>{label}</span>
    </button>
  );
}

// ── Toggle Pill ───────────────────────────────────────────────────────────────

function TogglePill({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        flexShrink: 0,
        padding: "7px 15px",
        borderRadius: "999px",
        border: `2px solid ${active ? "#ff5722" : "#eee"}`,
        background: active ? "#fff5f2" : "#fff",
        color: active ? "#ff5722" : "#666",
        fontFamily: "'Syne', sans-serif",
        fontSize: "13px", fontWeight: "600",
        cursor: "pointer",
        whiteSpace: "nowrap",
        transition: "all 0.18s ease",
        outline: "none",
        boxShadow: active ? "0 2px 10px rgba(255,87,34,0.15)" : "none",
      }}
    >
      {children}
    </button>
  );
}

// ── Sort Dropdown ─────────────────────────────────────────────────────────────

function SortDropdown({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        flexShrink: 0,
        padding: "7px 14px",
        borderRadius: "999px",
        border: `2px solid ${value ? "#ff5722" : "#eee"}`,
        background: value ? "#fff5f2" : "#fff",
        color: value ? "#ff5722" : "#666",
        fontFamily: "'Syne', sans-serif",
        fontSize: "13px", fontWeight: "600",
        cursor: "pointer",
        outline: "none",
        appearance: "none",
        WebkitAppearance: "none",
        paddingRight: "28px",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23999' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 10px center",
        transition: "border-color 0.18s, background 0.18s",
      }}
    >
      {SORT_OPTIONS.map(o => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

// ── Scroll Shadow Indicators ──────────────────────────────────────────────────

function ScrollFade({ side }) {
  return (
    <div style={{
      position: "absolute",
      top: 0, bottom: 0,
      [side]: 0,
      width: "48px",
      pointerEvents: "none",
      zIndex: 1,
      background: side === "left"
        ? "linear-gradient(to right, rgba(255,255,255,1), rgba(255,255,255,0))"
        : "linear-gradient(to left, rgba(255,255,255,1), rgba(255,255,255,0))",
    }} />
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────

export default function CuisineFilters({
  selected = "all",
  onChange = () => {},
  ratingFilter = false,
  setRatingFilter = () => {},
  sortBy = "",
  setSortBy = () => {},
  cuisines = CUISINES,
}) {
  const [isSticky, setIsSticky] = useState(false);
  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(true);

  const sentinelRef = useRef(null);
  const scrollRef = useRef(null);

  // Sticky detection via IntersectionObserver
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsSticky(!entry.isIntersecting),
      { threshold: 0, rootMargin: "-68px 0px 0px 0px" }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, []);

  // Scroll fade indicators
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeftFade(el.scrollLeft > 8);
    setShowRightFade(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    handleScroll();
  }, []);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* Sentinel element for sticky detection */}
      <div ref={sentinelRef} style={{ height: "1px", pointerEvents: "none" }} />

      <div style={{
        position: "sticky",
        top: "67px",
        zIndex: 90,
        background: "rgba(255,255,255,0.97)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid #f0f0f0",
        transition: "box-shadow 0.3s ease",
        boxShadow: isSticky ? "0 4px 24px rgba(0,0,0,0.07)" : "none",
      }}>
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "12px 20px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}>

          {/* Scrollable chip row */}
          <div style={{ flex: 1, position: "relative", minWidth: 0 }}>
            {showLeftFade && <ScrollFade side="left" />}
            {showRightFade && <ScrollFade side="right" />}

            <div
              ref={scrollRef}
              onScroll={handleScroll}
              style={{
                display: "flex",
                gap: "8px",
                overflowX: "auto",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                paddingBottom: "2px",
              }}
            >
              <style>{`::-webkit-scrollbar { display: none; }`}</style>
              {cuisines.map(c => (
                <Chip
                  key={c.id}
                  active={selected === c.id}
                  icon={c.icon}
                  label={c.label}
                  onClick={() => onChange(c.id)}
                />
              ))}
            </div>
          </div>

          {/* Divider */}
          <div style={{ width: "1px", height: "28px", background: "#eee", flexShrink: 0 }} />

          {/* Utility filters */}
          <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
            <TogglePill active={ratingFilter} onClick={() => setRatingFilter(v => !v)}>
              ⭐ 4.0+
            </TogglePill>
            <SortDropdown value={sortBy} onChange={setSortBy} />
          </div>
        </div>
      </div>
    </>
  );
}