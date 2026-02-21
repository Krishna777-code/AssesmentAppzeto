

import { useState, useEffect } from "react";

// ── Shared helpers ────────────────────────────────────────────────────────────

function ratingColor(v) {
  if (v >= 4.5) return "#00b37e";
  if (v >= 4.0) return "#f5a623";
  return "#e25c5c";
}

// ── SkeletonCard ──────────────────────────────────────────────────────────────

export function SkeletonCard() {
  return (
    <div style={{
      background: "#fff",
      borderRadius: "16px",
      overflow: "hidden",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    }}>
      <style>{`
        @keyframes shimmer {
          0%   { background-position: -400px 0; }
          100% { background-position: 400px 0; }
        }
        .sk {
          background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
          background-size: 800px 100%;
          animation: shimmer 1.4s ease infinite;
        }
      `}</style>

      {/* Image placeholder */}
      <div className="sk" style={{ height: "180px" }} />

      <div style={{ padding: "14px" }}>
        {/* Name */}
        <div className="sk" style={{ height: "18px", borderRadius: "6px", marginBottom: "10px", width: "65%" }} />
        {/* Cuisine */}
        <div className="sk" style={{ height: "13px", borderRadius: "6px", marginBottom: "10px", width: "45%" }} />
        {/* Meta row */}
        <div style={{ display: "flex", gap: "12px" }}>
          <div className="sk" style={{ height: "12px", borderRadius: "6px", flex: 1 }} />
          <div className="sk" style={{ height: "12px", borderRadius: "6px", flex: 1 }} />
        </div>
        {/* Offer strip */}
        <div className="sk" style={{ height: "28px", borderRadius: "8px", marginTop: "12px", width: "85%" }} />
      </div>
    </div>
  );
}

// ── RatingBadge ───────────────────────────────────────────────────────────────

function RatingBadge({ value }) {
  return (
    <span style={{
      background: ratingColor(value),
      color: "#fff",
      fontSize: "12px",
      fontWeight: "700",
      padding: "3px 8px",
      borderRadius: "7px",
      display: "inline-flex",
      alignItems: "center",
      gap: "3px",
      fontFamily: "'Syne', sans-serif",
      letterSpacing: "0.2px",
    }}>
      ★ {value}
    </span>
  );
}

// ── Tag ───────────────────────────────────────────────────────────────────────

function Tag({ label }) {
  const special = label === "Top Rated" || label === "Premium";
  return (
    <span style={{
      background: special ? "rgba(255,87,34,0.9)" : "rgba(255,255,255,0.92)",
      backdropFilter: "blur(6px)",
      color: special ? "#fff" : "#333",
      borderRadius: "999px",
      padding: "3px 9px",
      fontSize: "11px",
      fontWeight: "700",
      fontFamily: "'Syne', sans-serif",
      letterSpacing: "0.2px",
    }}>{label}</span>
  );
}

// ── RestaurantCard ────────────────────────────────────────────────────────────

export function RestaurantCard({ restaurant, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onClick={() => onClick?.(restaurant)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: hovered
          ? "0 14px 40px rgba(0,0,0,0.13)"
          : "0 2px 12px rgba(0,0,0,0.06)",
        cursor: "pointer",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        outline: "none",
        border: "1px solid transparent",
      }}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === "Enter" && onClick?.(restaurant)}
      aria-label={`Open ${restaurant.name}`}
    >
      {/* ── Image ── */}
      <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
        <img
          src={restaurant.image}
          alt={restaurant.name}
          loading="lazy"
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transform: hovered ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.45s ease",
            display: "block",
          }}
        />

        {/* Gradient overlay for offer text */}
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)",
          opacity: restaurant.offer ? 1 : 0.4,
        }} />

        {/* Tags — top right */}
        <div style={{
          position: "absolute", top: "10px", right: "10px",
          display: "flex", flexDirection: "column", gap: "5px", alignItems: "flex-end",
        }}>
          {restaurant.tags?.map(tag => <Tag key={tag} label={tag} />)}
        </div>

        {/* Offer strip — bottom */}
        {restaurant.offer && (
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            padding: "10px 14px 10px",
          }}>
            <span style={{
              color: "#fff",
              fontSize: "12px",
              fontWeight: "700",
              fontFamily: "'Syne', sans-serif",
              letterSpacing: "0.2px",
              display: "flex", alignItems: "center", gap: "5px",
            }}>
              <span style={{
                background: "#ff5722",
                borderRadius: "4px",
                padding: "2px 6px",
                fontSize: "10px",
              }}>OFFER</span>
              {restaurant.offer}
            </span>
          </div>
        )}
      </div>

      {/* ── Content ── */}
      <div style={{ padding: "14px" }}>
        {/* Name + Rating */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "8px",
          marginBottom: "6px",
        }}>
          <h3 style={{
            margin: 0,
            fontSize: "16px",
            fontWeight: "700",
            fontFamily: "'Syne', sans-serif",
            color: "#1a1a1a",
            lineHeight: "1.3",
          }}>
            {restaurant.name}
          </h3>
          <RatingBadge value={restaurant.rating} />
        </div>

        {/* Cuisine */}
        <p style={{
          margin: "0 0 10px",
          fontSize: "13px",
          color: "#999",
          fontFamily: "'DM Sans', sans-serif",
          textTransform: "capitalize",
        }}>
          {restaurant.cuisine}
        </p>

        {/* Delivery info */}
        <div style={{
          display: "flex",
          gap: "0",
          fontSize: "12px",
          color: "#777",
          fontFamily: "'DM Sans', sans-serif",
          borderTop: "1px dashed #f0f0f0",
          paddingTop: "10px",
        }}>
          <span style={{ flex: 1, display: "flex", alignItems: "center", gap: "4px" }}>
            🕐 {restaurant.deliveryTime}
          </span>
          <span style={{
            width: "1px", background: "#eee", margin: "0 10px",
          }} />
          <span style={{ flex: 1, display: "flex", alignItems: "center", gap: "4px" }}>
            💰 {restaurant.cost}
          </span>
        </div>
      </div>
    </article>
  );
}

// ── Empty State ───────────────────────────────────────────────────────────────

function EmptyState({ query }) {
  return (
    <div style={{
      gridColumn: "1 / -1",
      textAlign: "center",
      padding: "80px 20px",
      color: "#bbb",
    }}>
      <div style={{ fontSize: "56px", marginBottom: "16px" }}>🍽️</div>
      <h3 style={{
        margin: "0 0 8px",
        fontFamily: "'Syne', sans-serif",
        fontSize: "20px",
        color: "#555",
      }}>
        {query ? `No results for "${query}"` : "No restaurants found"}
      </h3>
      <p style={{ margin: 0, fontFamily: "'DM Sans', sans-serif", fontSize: "14px" }}>
        Try adjusting your filters or search for something else.
      </p>
    </div>
  );
}

// ── Section Header ────────────────────────────────────────────────────────────

function SectionHeader({ title, count, loading }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2 style={{
        margin: "0 0 4px",
        fontSize: "24px",
        fontWeight: "800",
        fontFamily: "'Syne', sans-serif",
        color: "#1a1a1a",
      }}>
        {title}
      </h2>
      <p style={{
        margin: 0,
        fontSize: "13px",
        color: "#aaa",
        fontFamily: "'DM Sans', sans-serif",
      }}>
        {loading ? "Finding the best places near you…" : `${count} restaurant${count !== 1 ? "s" : ""} available`}
      </p>
    </div>
  );
}

// ── RestaurantList ────────────────────────────────────────────────────────────

export function RestaurantList({
  restaurants = [],
  onSelect = () => {},
  searchQuery = "",
  cuisineFilter = "all",
  ratingFilter = false,
  sortBy = "",
  loading: forcedLoading,
}) {
  const [loading, setLoading] = useState(true);

  // Simulate async load when cuisine filter changes
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, [cuisineFilter]);

  // ── Filter ──────────────────────────────────────────────────────────────────
  let filtered = [...restaurants];

  if (cuisineFilter !== "all") {
    filtered = filtered.filter(r => r.cuisine === cuisineFilter);
  }
  if (ratingFilter) {
    filtered = filtered.filter(r => r.rating >= 4.0);
  }
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.cuisine.toLowerCase().includes(q) ||
      r.menu?.some(cat => cat.items?.some(item => item.name.toLowerCase().includes(q)))
    );
  }

  // ── Sort ────────────────────────────────────────────────────────────────────
  if (sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "delivery") {
    filtered.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
  } else if (sortBy === "cost_asc") {
    filtered.sort((a, b) => {
      const cost = str => parseInt(str.replace(/[^\d]/g, "")) || 0;
      return cost(a.cost) - cost(b.cost);
    });
  }

  const isLoading = forcedLoading ?? loading;

  // Title logic
  const sectionTitle = searchQuery
    ? `Results for "${searchQuery}"`
    : cuisineFilter !== "all"
      ? `${cuisineFilter.charAt(0).toUpperCase() + cuisineFilter.slice(1)} Restaurants`
      : "All Restaurants";

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "24px 20px 48px" }}>
        <SectionHeader title={sectionTitle} count={filtered.length} loading={isLoading} />

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(272px, 1fr))",
          gap: "20px",
        }}>
          {isLoading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : filtered.length === 0
              ? <EmptyState query={searchQuery} />
              : filtered.map(r => (
                <RestaurantCard key={r.id} restaurant={r} onClick={onSelect} />
              ))
          }
        </div>
      </section>
    </>
  );
}

// Default export is the single card for convenience
export default RestaurantCard;