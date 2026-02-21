import { useState, useMemo } from "react";

import { RestaurantList } from "./components/RestaurantCard";
import RestaurantDetail from "./components/RestaurantDetail";
import { RESTAURANTS } from "./data/restaurants";
function App() {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [cart, setCart] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [cuisineFilter, setCuisineFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState(false);
  const [sortBy, setSortBy] = useState("");

  // ─────────────────────────────
  // CART FUNCTIONS
  // ─────────────────────────────

  const addItem = (restaurantId, item) => {
    setCart((prev) => {
      const restCart = prev[restaurantId] || {};
      const existing = restCart[item.id];

      return {
        ...prev,
        [restaurantId]: {
          ...restCart,
          [item.id]: {
            ...item,
            qty: existing ? existing.qty + 1 : 1,
          },
        },
      };
    });
  };

  const removeItem = (restaurantId, itemId) => {
    setCart((prev) => {
      const restCart = prev[restaurantId];
      if (!restCart || !restCart[itemId]) return prev;

      const updatedQty = restCart[itemId].qty - 1;

      if (updatedQty <= 0) {
        const { [itemId]: _, ...remaining } = restCart;
        return {
          ...prev,
          [restaurantId]: remaining,
        };
      }

      return {
        ...prev,
        [restaurantId]: {
          ...restCart,
          [itemId]: {
            ...restCart[itemId],
            qty: updatedQty,
          },
        },
      };
    });
  };

  const getQty = (restaurantId, itemId) => {
    return cart[restaurantId]?.[itemId]?.qty || 0;
  };

  // ─────────────────────────────
  // GLOBAL CART CALCULATIONS
  // ─────────────────────────────

  const totalItems = useMemo(() => {
    return Object.values(cart).reduce(
      (sum, restaurantCart) =>
        sum +
        Object.values(restaurantCart).reduce(
          (innerSum, item) => innerSum + item.qty,
          0
        ),
      0
    );
  }, [cart]);

  const totalPrice = useMemo(() => {
    return Object.values(cart).reduce(
      (sum, restaurantCart) =>
        sum +
        Object.values(restaurantCart).reduce(
          (innerSum, item) => innerSum + item.qty * item.price,
          0
        ),
      0
    );
  }, [cart]);

  // ─────────────────────────────
  // RETURN UI
  // ─────────────────────────────

 return (
    <div style={{ minHeight: "100vh", background: "#fafafa" }}>

      {/* ── Google Fonts ── */}
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 4px; }
      `}</style>

      {/* ────────────────────────────────────────────────────
          COMPONENT 1 — Header
          Props wired: cart badge, search, autocomplete
      ──────────────────────────────────────────────────── */}
      <Header
        cartCount={totalItems}
        cartTotal={totalPrice}
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setShowSuggestions(true);
          if (page === "detail") goHome();   // jump back to listing on search
        }}
        suggestions={suggestions}
        onSuggestionClick={(suggestion) => {
          setSearchQuery(suggestion);
          setShowSuggestions(false);
          setPage("home");
        }}
      />

      {/* ── HOME PAGE ── */}
      {page === "home" && (
        <>
          {/* ────────────────────────────────────────────────────
              COMPONENT 2 — CuisineFilters
              Props wired: filter state + setters
          ──────────────────────────────────────────────────── */}
          <CuisineFilters
            selected={cuisineFilter}
            onChange={(id) => {
              setCuisineFilter(id);
              setSearchQuery("");        // clear search when switching cuisine
            }}
            ratingFilter={ratingFilter}
            setRatingFilter={setRatingFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          {/* Promo banner — only on default view */}
          {!searchQuery && cuisineFilter === "all" && <HeroBanner />}

          {/* ────────────────────────────────────────────────────
              COMPONENT 3 — RestaurantList  (from RestaurantCards.jsx)
              Props wired: data array, filters, click handler
          ──────────────────────────────────────────────────── */}
          <RestaurantList
            restaurants={RESTAURANTS}
            onSelect={goToDetail}
            searchQuery={searchQuery}
            cuisineFilter={cuisineFilter}
            ratingFilter={ratingFilter}
            sortBy={sortBy}
          />
        </>
      )}

      {/* ── DETAIL PAGE ── */}
      {page === "detail" && activeRestaurant && (
        <>
          {/* ────────────────────────────────────────────────────
              COMPONENT 4 — RestaurantDetail
              Props wired: restaurant data, cart callbacks, totals
          ──────────────────────────────────────────────────── */}
          <RestaurantDetail
            restaurant={activeRestaurant}
            onBack={goHome}
            onCartClick={() => setCartOpen(true)}
            addItem={addItem}
            removeItem={removeItem}
            getQty={getQty}
            totalItems={totalItems}
            totalPrice={totalPrice}
          />
        </>
      )}

      {/* ── CART DRAWER (global, shown on any page) ── */}
      {cartOpen && (
        <CartDrawer
          cart={cart}
          totalItems={totalItems}
          totalPrice={totalPrice}
          onAdd={addItem}
          onRemove={removeItem}
          onClose={() => setCartOpen(false)}
        />
      )}

    </div>
  );
}

export default App;