
import { useState, useRef, useEffect } from "react";

const LOCATIONS = ["Bhopal, MP", "Delhi, NCR", "Mumbai, MH", "Bangalore, KA", "Pune, MH"];

const styles = {
  header: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "#ffffff",
    borderBottom: "1px solid #f0f0f0",
    boxShadow: "0 2px 20px rgba(0,0,0,0.08)",
  },
  inner: {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "0 20px",
    height: "68px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
};

// ── Sub-components ────────────────────────────────────────────────────────────

function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0, textDecoration: "none" }}>
      <div style={{
        width: "36px", height: "36px", borderRadius: "10px",
        background: "linear-gradient(135deg, #ff5722, #ff8c42)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "18px", boxShadow: "0 4px 12px rgba(255,87,34,0.3)",
      }}>🍜</div>
      <span style={{
        fontFamily: "'Syne', sans-serif",
        fontSize: "22px", fontWeight: "800",
        background: "linear-gradient(135deg, #ff5722, #ff8c42)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        letterSpacing: "-0.5px",
      }}>swipebite</span>
    </div>
  );
}

function LocationSelector() {
  const [idx, setIdx] = useState(0);
  const [animating, setAnimating] = useState(false);

  const cycle = () => {
    setAnimating(true);
    setTimeout(() => {
      setIdx(i => (i + 1) % LOCATIONS.length);
      setAnimating(false);
    }, 150);
  };

  return (
    <button
      onClick={cycle}
      title="Change delivery location"
      style={{
        display: "flex", alignItems: "center", gap: "6px",
        background: "none",
        border: "1.5px solid #eee",
        borderRadius: "10px",
        padding: "6px 10px",
        cursor: "pointer",
        flexShrink: 0,
        transition: "border-color 0.2s, background 0.2s",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "#ff5722"; e.currentTarget.style.background = "#fff5f2"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "#eee"; e.currentTarget.style.background = "none"; }}
    >
      <span style={{ fontSize: "16px" }}>📍</span>
      <span style={{
        fontSize: "13px", fontWeight: "600",
        fontFamily: "'Syne', sans-serif",
        color: "#222",
        maxWidth: "110px",
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        opacity: animating ? 0 : 1,
        transition: "opacity 0.15s",
      }}>{LOCATIONS[idx]}</span>
      <span style={{ fontSize: "10px", color: "#bbb", marginLeft: "2px" }}>▼</span>
    </button>
  );
}

function SearchBar({ query, onChange, suggestions, onSuggestionClick }) {
  const [focused, setFocused] = useState(false);
  const [showDrop, setShowDrop] = useState(false);
  const wrapRef = useRef(null);

  const visible = showDrop && focused && suggestions.length > 0;

  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setShowDrop(false);
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={wrapRef} style={{ flex: 1, position: "relative", minWidth: 0 }}>
      {/* Input row */}
      <div style={{
        display: "flex", alignItems: "center", gap: "10px",
        background: focused ? "#fff" : "#f7f7f7",
        borderRadius: "12px",
        padding: "10px 16px",
        border: `1.5px solid ${focused ? "#ff5722" : "#eee"}`,
        transition: "border-color 0.2s, background 0.2s, box-shadow 0.2s",
        boxShadow: focused ? "0 0 0 3px rgba(255,87,34,0.1)" : "none",
      }}>
        <span style={{ fontSize: "16px", color: focused ? "#ff5722" : "#aaa", transition: "color 0.2s" }}>🔍</span>
        <input
          value={query}
          onChange={e => { onChange(e.target.value); setShowDrop(true); }}
          onFocus={() => { setFocused(true); setShowDrop(true); }}
          placeholder="Search restaurants or dishes…"
          style={{
            flex: 1, border: "none", outline: "none",
            background: "transparent",
            fontSize: "14px",
            fontFamily: "'DM Sans', sans-serif",
            color: "#222",
          }}
        />
        {query && (
          <button
            onClick={() => { onChange(""); setShowDrop(false); }}
            style={{
              background: "#eee", border: "none", borderRadius: "50%",
              width: "20px", height: "20px", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "12px", color: "#666", flexShrink: 0,
            }}>✕</button>
        )}
      </div>

      {/* Dropdown */}
      {visible && (
        <div style={{
          position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0,
          background: "#fff",
          borderRadius: "14px",
          boxShadow: "0 10px 36px rgba(0,0,0,0.12)",
          border: "1px solid #f0f0f0",
          overflow: "hidden",
          zIndex: 200,
          animation: "fadeSlideDown 0.15s ease",
        }}>
          <div style={{ padding: "8px 0" }}>
            <p style={{
              margin: "0", padding: "6px 16px 2px",
              fontSize: "11px", fontWeight: "700", color: "#bbb",
              fontFamily: "'Syne', sans-serif", letterSpacing: "1px", textTransform: "uppercase",
            }}>Suggestions</p>
            {suggestions.map((s, i) => (
              <div
                key={i}
                onMouseDown={() => { onSuggestionClick(s); setShowDrop(false); }}
                style={{
                  padding: "10px 16px", cursor: "pointer",
                  display: "flex", alignItems: "center", gap: "12px",
                  transition: "background 0.12s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#fff5f2"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <span style={{
                  width: "28px", height: "28px", borderRadius: "8px",
                  background: "#f5f5f5", display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "13px", flexShrink: 0,
                }}>🔍</span>
                <span style={{ fontSize: "14px", fontFamily: "'DM Sans', sans-serif", color: "#333" }}>
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

function ProfileButton() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "relative", flexShrink: 0 }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          background: "none",
          border: "1.5px solid #eee",
          borderRadius: "10px",
          padding: "8px 14px",
          cursor: "pointer",
          display: "flex", alignItems: "center", gap: "7px",
          fontFamily: "'Syne', sans-serif",
          fontSize: "13px", fontWeight: "600", color: "#333",
          transition: "border-color 0.2s, background 0.2s",
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = "#ff5722"; e.currentTarget.style.background = "#fff5f2"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "#eee"; e.currentTarget.style.background = "none"; }}
      >
        <span style={{ fontSize: "16px" }}>👤</span>
        <span>Sign In</span>
      </button>

      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 8px)", right: 0,
          background: "#fff", borderRadius: "14px",
          boxShadow: "0 10px 36px rgba(0,0,0,0.12)",
          border: "1px solid #f0f0f0",
          minWidth: "180px", overflow: "hidden",
          animation: "fadeSlideDown 0.15s ease",
          zIndex: 200,
        }}>
          {["Sign In", "Create Account", "Orders", "Help"].map((item, i) => (
            <div key={i}
              onClick={() => setOpen(false)}
              style={{
                padding: "12px 16px", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#333",
                borderBottom: i < 3 ? "1px solid #f5f5f5" : "none",
                transition: "background 0.12s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "#f9f9f9"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >{item}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function CartButton({ count, total, onClick }) {
  const hasItems = count > 0;
  return (
    <button
      onClick={onClick}
      style={{
        position: "relative",
        background: hasItems
          ? "linear-gradient(135deg, #ff5722, #ff8c42)"
          : "#f7f7f7",
        border: hasItems ? "none" : "1.5px solid #eee",
        borderRadius: "10px",
        padding: "8px 16px",
        cursor: "pointer",
        display: "flex", alignItems: "center", gap: "8px",
        fontFamily: "'Syne', sans-serif",
        fontSize: "14px", fontWeight: "700",
        color: hasItems ? "#fff" : "#999",
        flexShrink: 0,
        transition: "all 0.25s ease",
        boxShadow: hasItems ? "0 4px 14px rgba(255,87,34,0.35)" : "none",
      }}
    >
      <span style={{ fontSize: "16px" }}>🛒</span>
      {hasItems ? (
        <>
          <span>{count} item{count !== 1 ? "s" : ""}</span>
          <span style={{
            borderLeft: "1px solid rgba(255,255,255,0.4)",
            paddingLeft: "8px",
          }}>₹{total}</span>
        </>
      ) : (
        <span>Cart</span>
      )}

      {/* Badge */}
      {hasItems && (
        <span style={{
          position: "absolute", top: "-8px", right: "-8px",
          background: "#1a1a1a", color: "#fff",
          fontSize: "10px", fontWeight: "800",
          width: "20px", height: "20px", borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: "2px solid #fff",
          animation: "popIn 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        }}>{count}</span>
      )}

      <style>{`
        @keyframes popIn {
          from { transform: scale(0); }
          to   { transform: scale(1); }
        }
      `}</style>
    </button>
  );
}

// ── Main Export ───────────────────────────────────────────────────────────────

export default function Header({
  cartCount = 0,
  cartTotal = 0,
  onCartClick = () => {},
  searchQuery = "",
  onSearchChange = () => {},
  suggestions = [],
  onSuggestionClick = () => {},
}) {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <header style={styles.header}>
        <div style={styles.inner}>
          <Logo />
          <LocationSelector />
          <SearchBar
            query={searchQuery}
            onChange={onSearchChange}
            suggestions={suggestions}
            onSuggestionClick={onSuggestionClick}
          />
          <ProfileButton />
          <CartButton count={cartCount} total={cartTotal} onClick={onCartClick} />
        </div>
      </header>
    </>
  );
}