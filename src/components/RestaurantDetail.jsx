

import { useState, useEffect, useRef, useCallback } from "react";

// ── Utilities ─────────────────────────────────────────────────────────────────

function ratingColor(v) {
  if (v >= 4.5) return "#00b37e";
  if (v >= 4.0) return "#f5a623";
  return "#e25c5c";
}

// ── VegDot ────────────────────────────────────────────────────────────────────

function VegDot({ veg }) {
  const color = veg ? "#00b37e" : "#e25c5c";
  return (
    <span title={veg ? "Vegetarian" : "Non-vegetarian"} style={{
      width: "15px", height: "15px",
      border: `2px solid ${color}`,
      borderRadius: "3px",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}>
      <span style={{
        width: "7px", height: "7px",
        borderRadius: "50%",
        background: color,
      }} />
    </span>
  );
}

// ── QtyControl ────────────────────────────────────────────────────────────────

function QtyControl({ qty, onAdd, onRemove, size = "md" }) {
  const dim = size === "sm"
    ? { btn: "24px", font: "13px", gap: "8px" }
    : { btn: "32px", font: "16px", gap: "10px" };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: dim.gap }}>
      <button
        onClick={onRemove}
        aria-label="Remove one"
        style={{
          width: dim.btn, height: dim.btn, borderRadius: "8px",
          border: "2px solid #ff5722", background: "transparent",
          color: "#ff5722", fontWeight: "800", fontSize: dim.font,
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          transition: "background 0.15s",
          lineHeight: 1,
        }}
        onMouseEnter={e => e.currentTarget.style.background = "#fff5f2"}
        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
      >−</button>

      <span style={{
        fontWeight: "700", fontSize: dim.font,
        minWidth: "18px", textAlign: "center",
        fontFamily: "'Syne', sans-serif",
      }}>{qty}</span>

      <button
        onClick={onAdd}
        aria-label="Add one"
        style={{
          width: dim.btn, height: dim.btn, borderRadius: "8px",
          border: "2px solid #ff5722", background: "#ff5722",
          color: "#fff", fontWeight: "800", fontSize: dim.font,
          cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          transition: "opacity 0.15s",
          lineHeight: 1,
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
        onMouseLeave={e => e.currentTarget.style.opacity = "1"}
      >+</button>
    </div>
  );
}

// ── DishCard ──────────────────────────────────────────────────────────────────

export function DishCard({ item, restaurantId, addItem, removeItem, getQty }) {
  const qty = getQty(restaurantId, item.id);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(restaurantId, item);
    setAdded(true);
    setTimeout(() => setAdded(false), 600);
  };

  // Random emoji based on item id for illustration
  const emoji = item.veg
    ? ["🥗", "🥘", "🌿", "🫕", "🥦"][item.id % 5]
    : ["🍗", "🥩", "🍖", "🦐", "🐟"][item.id % 5];

  return (
    <div style={{
      display: "flex",
      gap: "16px",
      alignItems: "flex-start",
      padding: "18px 0",
      borderBottom: "1px solid #f5f5f5",
      transition: "background 0.15s",
    }}>
      {/* ── Text side ── */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {/* Indicators row */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <VegDot veg={item.veg} />
          {item.popular && (
            <span style={{
              fontSize: "10px", fontWeight: "700", color: "#ff5722",
              background: "#fff5f2",
              borderRadius: "4px", padding: "2px 7px",
              fontFamily: "'Syne', sans-serif", letterSpacing: "0.5px",
            }}>★ BESTSELLER</span>
          )}
        </div>

        {/* Name */}
        <h4 style={{
          margin: "0 0 5px",
          fontFamily: "'Syne', sans-serif",
          fontSize: "15px", fontWeight: "700",
          color: "#1a1a1a", lineHeight: "1.3",
        }}>{item.name}</h4>

        {/* Description */}
        <p style={{
          margin: "0 0 10px",
          fontSize: "13px", color: "#999",
          fontFamily: "'DM Sans', sans-serif",
          lineHeight: "1.55",
        }}>{item.desc}</p>

        {/* Price */}
        <p style={{
          margin: 0,
          fontFamily: "'Syne', sans-serif",
          fontSize: "16px", fontWeight: "700",
          color: "#1a1a1a",
        }}>₹{item.price}</p>
      </div>

      {/* ── Image + button side ── */}
      <div style={{
        flexShrink: 0,
        display: "flex", flexDirection: "column",
        alignItems: "center", gap: "8px",
      }}>
        {/* Dish image placeholder */}
        <div style={{
          width: "96px", height: "96px",
          borderRadius: "12px", overflow: "hidden",
          background: `hsl(${(item.id * 43) % 360}, 35%, 90%)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "36px",
          border: "1px solid rgba(0,0,0,0.05)",
          position: "relative",
        }}>
          {emoji}
          {added && (
            <div style={{
              position: "absolute", inset: 0,
              background: "rgba(255,87,34,0.15)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "20px",
              animation: "fadeOut 0.6s ease forwards",
            }}>✓</div>
          )}
        </div>

        {/* ADD / Qty control */}
        {qty === 0 ? (
          <button
            onClick={handleAdd}
            style={{
              width: "96px", padding: "7px 0",
              background: "#fff",
              border: "2px solid #ff5722",
              borderRadius: "10px",
              color: "#ff5722",
              fontFamily: "'Syne', sans-serif",
              fontSize: "14px", fontWeight: "800",
              cursor: "pointer",
              letterSpacing: "0.5px",
              transition: "background 0.15s, color 0.15s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#ff5722"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#fff"; e.currentTarget.style.color = "#ff5722"; }}
          >ADD</button>
        ) : (
          <QtyControl
            qty={qty}
            onAdd={() => addItem(restaurantId, item)}
            onRemove={() => removeItem(restaurantId, item.id)}
            size="sm"
          />
        )}
      </div>

      <style>{`
        @keyframes fadeOut {
          0%   { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// ── CategoryTabs ──────────────────────────────────────────────────────────────

function CategoryTabs({ categories, active, onSelect }) {
  return (
    <div style={{
      position: "sticky", top: "67px", zIndex: 80,
      background: "#fff",
      paddingTop: "12px", paddingBottom: "12px",
      marginBottom: "4px",
      display: "flex", gap: "8px",
      overflowX: "auto",
      scrollbarWidth: "none",
      borderBottom: "1px solid #f5f5f5",
    }}>
      <style>{`::-webkit-scrollbar { display: none; }`}</style>
      {categories.map(cat => {
        const isActive = active === cat.category;
        return (
          <button key={cat.category} onClick={() => onSelect(cat.category)} style={{
            flexShrink: 0,
            padding: "7px 16px",
            borderRadius: "999px",
            border: `2px solid ${isActive ? "#ff5722" : "#eee"}`,
            background: isActive ? "#fff5f2" : "#fff",
            color: isActive ? "#ff5722" : "#666",
            fontFamily: "'Syne', sans-serif",
            fontSize: "13px", fontWeight: "600",
            cursor: "pointer",
            transition: "all 0.18s ease",
            boxShadow: isActive ? "0 2px 10px rgba(255,87,34,0.12)" : "none",
            outline: "none",
          }}>
            {cat.category}
            <span style={{ opacity: 0.55, marginLeft: "4px", fontSize: "12px" }}>
              ({cat.items.length})
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ── CartSidebar ───────────────────────────────────────────────────────────────

export function CartSidebar({ totalItems, totalPrice, onCartClick }) {
  return (
    <aside style={{
      width: "300px",
      flexShrink: 0,
      position: "sticky",
      top: "88px",
      alignSelf: "flex-start",
      background: "#fff",
      borderRadius: "16px",
      border: "1.5px solid #f0f0f0",
      boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
      overflow: "hidden",
    }}>
      {/* Header strip */}
      <div style={{
        padding: "14px 20px",
        background: "linear-gradient(135deg, #fff5f2, #fff)",
        borderBottom: "1px solid #f5f5f5",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <h3 style={{ margin: 0, fontFamily: "'Syne', sans-serif", fontSize: "16px", fontWeight: "800", color: "#1a1a1a" }}>
          Cart
        </h3>
        {totalItems > 0 && (
          <span style={{
            background: "#ff5722", color: "#fff",
            fontFamily: "'Syne', sans-serif", fontSize: "12px", fontWeight: "700",
            padding: "2px 9px", borderRadius: "999px",
          }}>{totalItems} item{totalItems !== 1 ? "s" : ""}</span>
        )}
      </div>

      <div style={{ padding: "16px 20px" }}>
        {totalItems === 0 ? (
          <div style={{ textAlign: "center", padding: "28px 0" }}>
            <div style={{ fontSize: "40px", marginBottom: "10px" }}>🛒</div>
            <p style={{
              margin: 0, fontSize: "13px",
              color: "#bbb", fontFamily: "'DM Sans', sans-serif", lineHeight: "1.5",
            }}>
              Add dishes from the menu to get started
            </p>
          </div>
        ) : (
          <>
            {/* Bill rows */}
            {[
              { label: "Subtotal", val: `₹${totalPrice}`, dim: false },
              { label: "Delivery Fee", val: "FREE", dim: true, green: true },
              { label: "Taxes & Fees", val: `₹${Math.round(totalPrice * 0.05)}`, dim: false },
            ].map(row => (
              <div key={row.label} style={{
                display: "flex", justifyContent: "space-between",
                marginBottom: "8px",
              }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#999" }}>{row.label}</span>
                <span style={{
                  fontFamily: "'Syne', sans-serif", fontSize: "13px",
                  fontWeight: "700",
                  color: row.green ? "#00b37e" : "#1a1a1a",
                }}>{row.val}</span>
              </div>
            ))}

            {/* Divider */}
            <div style={{ borderTop: "1.5px dashed #eee", margin: "12px 0", paddingTop: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "14px", fontWeight: "800", color: "#1a1a1a" }}>Total</span>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: "14px", fontWeight: "800", color: "#1a1a1a" }}>
                  ₹{totalPrice + Math.round(totalPrice * 0.05)}
                </span>
              </div>
            </div>

            <button onClick={onCartClick} style={{
              width: "100%", padding: "14px",
              background: "linear-gradient(135deg, #ff5722, #ff8c42)",
              border: "none", borderRadius: "12px",
              color: "#fff",
              fontFamily: "'Syne', sans-serif",
              fontSize: "15px", fontWeight: "800",
              cursor: "pointer",
              boxShadow: "0 4px 16px rgba(255,87,34,0.3)",
              marginTop: "4px",
              transition: "opacity 0.15s",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
              onMouseLeave={e => e.currentTarget.style.opacity = "1"}
            >
              Proceed to Checkout →
            </button>
          </>
        )}
      </div>

      {/* Guarantee strip */}
      <div style={{
        padding: "10px 20px",
        background: "#f9f9f9",
        borderTop: "1px solid #f0f0f0",
        fontSize: "11px", color: "#bbb",
        fontFamily: "'DM Sans', sans-serif",
        textAlign: "center",
      }}>
        🔒 Secure checkout · ⚡ Fast delivery
      </div>
    </aside>
  );
}

// ── CartFloatingPill ──────────────────────────────────────────────────────────

export function CartFloatingPill({ totalItems, totalPrice, onClick }) {
  if (totalItems === 0) return null;
  return (
    <div style={{
      position: "fixed",
      bottom: "24px",
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 200,
    }}>
      <button onClick={onClick} style={{
        padding: "14px 28px",
        background: "linear-gradient(135deg, #ff5722, #ff8c42)",
        border: "none", borderRadius: "999px",
        color: "#fff",
        fontFamily: "'Syne', sans-serif",
        fontSize: "15px", fontWeight: "800",
        cursor: "pointer",
        whiteSpace: "nowrap",
        boxShadow: "0 8px 28px rgba(255,87,34,0.45)",
        animation: "popUp 0.3s cubic-bezier(0.34,1.56,0.64,1)",
        display: "flex", alignItems: "center", gap: "10px",
      }}>
        <span>🛒</span>
        <span>{totalItems} item{totalItems !== 1 ? "s" : ""}</span>
        <span style={{ borderLeft: "1px solid rgba(255,255,255,0.4)", paddingLeft: "10px" }}>₹{totalPrice}</span>
      </button>
      <style>{`
        @keyframes popUp {
          from { transform: translateX(-50%) translateY(20px); opacity: 0; }
          to   { transform: translateX(-50%) translateY(0);    opacity: 1; }
        }
      `}</style>
    </div>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────

function Hero({ restaurant, onBack }) {
  return (
    <div style={{ position: "relative", height: "300px", overflow: "hidden" }}>
      <img
        src={restaurant.image}
        alt={restaurant.name}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
      {/* Gradient */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.3) 55%, transparent 100%)",
      }} />

      {/* Back button */}
      <button onClick={onBack} style={{
        position: "absolute", top: "20px", left: "20px",
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        border: "none", borderRadius: "10px",
        padding: "8px 16px",
        cursor: "pointer",
        fontFamily: "'Syne', sans-serif",
        fontSize: "13px", fontWeight: "700",
        color: "#1a1a1a",
        display: "flex", alignItems: "center", gap: "6px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
      }}>
        ← Back
      </button>

      {/* Info block */}
      <div style={{ position: "absolute", bottom: "24px", left: "24px", right: "24px" }}>
        <h1 style={{
          margin: "0 0 10px",
          color: "#fff",
          fontFamily: "'Syne', sans-serif",
          fontSize: "30px", fontWeight: "800",
          textShadow: "0 2px 8px rgba(0,0,0,0.3)",
        }}>
          {restaurant.name}
        </h1>

        <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
          {/* Rating badge */}
          <span style={{
            background: ratingColor(restaurant.rating),
            color: "#fff",
            fontSize: "13px", fontWeight: "700",
            padding: "4px 10px",
            borderRadius: "8px",
            fontFamily: "'Syne', sans-serif",
          }}>★ {restaurant.rating}</span>

          <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "13px", fontFamily: "'DM Sans', sans-serif" }}>
            🕐 {restaurant.deliveryTime}
          </span>
          <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "13px", fontFamily: "'DM Sans', sans-serif" }}>
            💰 {restaurant.cost}
          </span>
        </div>

        {restaurant.offer && (
          <div style={{ marginTop: "10px" }}>
            <span style={{
              background: "#ff5722",
              color: "#fff",
              fontSize: "12px", fontWeight: "700",
              padding: "4px 12px",
              borderRadius: "6px",
              fontFamily: "'Syne', sans-serif",
              letterSpacing: "0.3px",
            }}>🏷️ {restaurant.offer}</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ── RestaurantDetail (main export) ────────────────────────────────────────────

export default function RestaurantDetail({
  restaurant,
  onBack = () => {},
  onCartClick = () => {},
  addItem = () => {},
  removeItem = () => {},
  getQty = () => 0,
  totalItems = 0,
  totalPrice = 0,
}) {
  const [activeCategory, setActiveCategory] = useState(restaurant.menu[0]?.category || "");
  const categoryRefs = useRef({});
  const scrollLock = useRef(false);

  // ── Scroll spy ────────────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      if (scrollLock.current) return;
      for (const cat of restaurant.menu) {
        const el = categoryRefs.current[cat.category];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 180) setActiveCategory(cat.category);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [restaurant]);

  const scrollToCategory = useCallback((cat) => {
    setActiveCategory(cat);
    scrollLock.current = true;
    categoryRefs.current[cat]?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => { scrollLock.current = false; }, 800);
  }, []);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      <div style={{ minHeight: "100vh", background: "#fafafa" }}>
        {/* Hero section */}
        <Hero restaurant={restaurant} onBack={onBack} />

        {/* Body */}
        <div style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 20px 80px",
          display: "flex",
          gap: "32px",
          alignItems: "flex-start",
        }}>
          {/* ── Menu column ── */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Sticky category tabs */}
            <CategoryTabs
              categories={restaurant.menu}
              active={activeCategory}
              onSelect={scrollToCategory}
            />

            {/* Menu sections */}
            {restaurant.menu.map(cat => (
              <section
                key={cat.category}
                ref={el => categoryRefs.current[cat.category] = el}
                style={{ scrollMarginTop: "140px" }}
              >
                {/* Category heading */}
                <div style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "10px",
                  margin: "28px 0 4px",
                  paddingBottom: "12px",
                  borderBottom: "2.5px solid #f0f0f0",
                }}>
                  <h3 style={{
                    margin: 0,
                    fontFamily: "'Syne', sans-serif",
                    fontSize: "19px", fontWeight: "800",
                    color: "#1a1a1a",
                  }}>{cat.category}</h3>
                  <span style={{
                    fontSize: "13px", color: "#bbb",
                    fontFamily: "'DM Sans', sans-serif",
                  }}>{cat.items.length} item{cat.items.length !== 1 ? "s" : ""}</span>
                </div>

                {cat.items.map(item => (
                  <DishCard
                    key={item.id}
                    item={item}
                    restaurantId={restaurant.id}
                    addItem={addItem}
                    removeItem={removeItem}
                    getQty={getQty}
                  />
                ))}
              </section>
            ))}
          </div>

          {/* ── Cart sidebar (desktop only) ── */}
          <CartSidebar
            totalItems={totalItems}
            totalPrice={totalPrice}
            onCartClick={onCartClick}
          />
        </div>

        {/* Mobile floating pill */}
        <CartFloatingPill
          totalItems={totalItems}
          totalPrice={totalPrice}
          onClick={onCartClick}
        />
      </div>
    </>
  );
}