const RESTAURANTS = [
  {
    id: 1, name: "Pizzeria Napoli", cuisine: "pizza",
    rating: 4.6, deliveryTime: "25-30 min", cost: "₹300 for two",
    offer: "40% OFF up to ₹80",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&h=400&fit=crop",
    tags: ["Bestseller", "Pure Veg"],
    menu: [
      { category: "Pizzas", items: [
        { id: 101, name: "Margherita",       desc: "Classic tomato, mozzarella, basil",      price: 299, veg: true,  popular: true },
        { id: 102, name: "Pepperoni Blast",  desc: "Loaded pepperoni, chili flakes",         price: 399, veg: false, popular: true },
        { id: 103, name: "BBQ Chicken",      desc: "Smoky BBQ sauce, grilled chicken",       price: 449, veg: false },
        { id: 104, name: "Veggie Supreme",   desc: "Peppers, olives, mushrooms, onions",     price: 349, veg: true  },
      ]},
      { category: "Sides", items: [
        { id: 105, name: "Garlic Bread",     desc: "Crispy with herb butter",                price: 149, veg: true  },
        { id: 106, name: "Cheesy Dips",      desc: "4 dips combo",                           price: 99,  veg: true  },
      ]},
      { category: "Drinks", items: [
        { id: 107, name: "Coke 500ml",       desc: "Chilled",                                price: 60,  veg: true  },
        { id: 108, name: "Fresh Lime Soda",  desc: "Sweet or salted",                        price: 80,  veg: true  },
      ]},
    ],
  },
  {
    id: 2, name: "Burger Factory", cuisine: "burger",
    rating: 4.3, deliveryTime: "20-25 min", cost: "₹250 for two",
    offer: "₹100 OFF on orders above ₹399",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
    tags: ["Trending"],
    menu: [
      { category: "Burgers", items: [
        { id: 201, name: "Classic Smash",        desc: "Double patty, pickles, special sauce",  price: 249, veg: false, popular: true },
        { id: 202, name: "Crispy Chicken",        desc: "Southern fried chicken, coleslaw",      price: 229, veg: false, popular: true },
        { id: 203, name: "Veggie Delight",        desc: "Aloo tikki, mint chutney",              price: 179, veg: true  },
        { id: 204, name: "BBQ Bacon Double",      desc: "Bacon, cheddar, caramelized onions",    price: 349, veg: false },
      ]},
      { category: "Combos", items: [
        { id: 205, name: "Burger + Fries + Drink", desc: "Any burger with medium fries & drink", price: 349, veg: false },
      ]},
    ],
  },
  {
    id: 3, name: "Sakura Sushi", cuisine: "sushi",
    rating: 4.8, deliveryTime: "35-45 min", cost: "₹800 for two",
    offer: "Free delivery",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&h=400&fit=crop",
    tags: ["Premium", "Top Rated"],
    menu: [
      { category: "Rolls", items: [
        { id: 301, name: "Dragon Roll",         desc: "Prawn tempura, avocado, spicy mayo",   price: 599, veg: false, popular: true },
        { id: 302, name: "California Roll",     desc: "Crab, cucumber, tobiko",               price: 499, veg: false },
        { id: 303, name: "Veggie Maki",         desc: "Cucumber, avocado, pickled radish",    price: 399, veg: true  },
      ]},
      { category: "Nigiri", items: [
        { id: 304, name: "Salmon Nigiri (2pc)", desc: "Fresh salmon on vinegared rice",       price: 449, veg: false, popular: true },
        { id: 305, name: "Tuna Nigiri (2pc)",   desc: "Premium bluefin tuna",                 price: 549, veg: false },
      ]},
    ],
  },
  {
    id: 4, name: "Spice Garden", cuisine: "indian",
    rating: 4.5, deliveryTime: "30-40 min", cost: "₹400 for two",
    offer: "20% OFF on first order",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop",
    tags: ["Pure Veg"],
    menu: [
      { category: "Mains", items: [
        { id: 401, name: "Butter Chicken",  desc: "Creamy tomato gravy, tender chicken",  price: 320, veg: false, popular: true },
        { id: 402, name: "Palak Paneer",    desc: "Cottage cheese in spinach gravy",      price: 280, veg: true,  popular: true },
        { id: 403, name: "Dal Makhani",     desc: "Slow cooked black lentils",            price: 220, veg: true  },
      ]},
      { category: "Breads", items: [
        { id: 404, name: "Butter Naan",     desc: "Soft leavened bread",                  price: 60,  veg: true  },
        { id: 405, name: "Laccha Paratha",  desc: "Layered whole wheat",                  price: 70,  veg: true  },
      ]},
    ],
  },
  {
    id: 5, name: "Dragon Palace", cuisine: "chinese",
    rating: 4.2, deliveryTime: "25-35 min", cost: "₹350 for two",
    offer: "Buy 2 Get 1 Free on Dim Sum",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&h=400&fit=crop",
    tags: ["Trending"],
    menu: [
      { category: "Dim Sum", items: [
        { id: 501, name: "Prawn Har Gow (4pc)", desc: "Steamed prawn dumplings",          price: 299, veg: false, popular: true },
        { id: 502, name: "Veg Momos (6pc)",     desc: "Steamed vegetable dumplings",      price: 199, veg: true  },
      ]},
      { category: "Mains", items: [
        { id: 503, name: "Kung Pao Chicken",    desc: "Spicy wok tossed with peanuts",    price: 349, veg: false, popular: true },
        { id: 504, name: "Hakka Noodles",       desc: "Wok tossed egg noodles",           price: 229, veg: true  },
      ]},
    ],
  },
  {
    id: 6, name: "El Rancho", cuisine: "mexican",
    rating: 4.4, deliveryTime: "20-30 min", cost: "₹300 for two",
    offer: "Free nachos on orders above ₹500",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=400&fit=crop",
    tags: ["New"],
    menu: [
      { category: "Tacos", items: [
        { id: 601, name: "Carne Asada Tacos (3pc)", desc: "Grilled beef, pico de gallo, guac", price: 349, veg: false, popular: true },
        { id: 602, name: "Black Bean Tacos (3pc)",  desc: "Spiced beans, slaw, salsa",         price: 249, veg: true  },
      ]},
      { category: "Bowls", items: [
        { id: 603, name: "Burrito Bowl",      desc: "Rice, beans, salsa, sour cream",     price: 299, veg: true,  popular: true },
        { id: 604, name: "Chicken Quesadilla",desc: "Grilled, cheese, jalapeño",          price: 329, veg: false },
      ]},
    ],
  },
  {
    id: 7, name: "Trattoria Roma", cuisine: "italian",
    rating: 4.7, deliveryTime: "35-45 min", cost: "₹600 for two",
    offer: "15% OFF on pasta",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
    tags: ["Premium", "Chef's Special"],
    menu: [
      { category: "Pasta", items: [
        { id: 701, name: "Carbonara",     desc: "Guanciale, egg yolk, pecorino",          price: 499, veg: false, popular: true },
        { id: 702, name: "Arrabbiata",    desc: "Spicy tomato, garlic, basil",            price: 349, veg: true,  popular: true },
        { id: 703, name: "Cacio e Pepe",  desc: "Pecorino, black pepper",                 price: 449, veg: true  },
      ]},
      { category: "Risotto", items: [
        { id: 704, name: "Mushroom Risotto", desc: "Porcini, truffle oil, parmesan",      price: 549, veg: true, popular: true },
      ]},
    ],
  },
  {
    id: 8, name: "Bangkok Bites", cuisine: "thai",
    rating: 4.1, deliveryTime: "30-40 min", cost: "₹400 for two",
    offer: "₹75 OFF on ₹350+",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&h=400&fit=crop",
    tags: ["Spicy Lovers"],
    menu: [
      { category: "Curries", items: [
        { id: 801, name: "Green Curry",            desc: "Coconut milk, Thai basil, vegetables", price: 349, veg: true,  popular: true },
        { id: 802, name: "Red Curry with Chicken", desc: "Rich, spicy red coconut curry",        price: 399, veg: false },
      ]},
      { category: "Noodles", items: [
        { id: 803, name: "Pad Thai",    desc: "Rice noodles, tamarind, peanuts",          price: 299, veg: false, popular: true },
        { id: 804, name: "Pad See Ew",  desc: "Wide rice noodles, broccoli, egg",         price: 319, veg: false },
      ]},
    ],
  },
  {
    id: 9, name: "Sweet Tooth", cuisine: "desserts",
    rating: 4.5, deliveryTime: "15-20 min", cost: "₹200 for two",
    offer: "Free cookie on every order",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&h=400&fit=crop",
    tags: ["Pure Veg", "Bestseller"],
    menu: [
      { category: "Cakes", items: [
        { id: 901, name: "Chocolate Lava Cake", desc: "Warm, gooey chocolate center",     price: 199, veg: true, popular: true },
        { id: 902, name: "Cheesecake Slice",    desc: "New York style, berry coulis",      price: 229, veg: true },
      ]},
      { category: "Ice Cream", items: [
        { id: 903, name: "Sundae Deluxe",          desc: "3 scoops, hot fudge, nuts",     price: 249, veg: true, popular: true },
        { id: 904, name: "Waffles with Ice Cream", desc: "Belgian waffles, vanilla gelato",price: 279, veg: true },
      ]},
    ],
  },
  {
    id: 10, name: "Green Bowl", cuisine: "healthy",
    rating: 4.4, deliveryTime: "20-30 min", cost: "₹350 for two",
    offer: "No sugar added options",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
    tags: ["Healthy", "Keto Friendly"],
    menu: [
      { category: "Bowls", items: [
        { id: 1001, name: "Power Protein Bowl", desc: "Quinoa, grilled tofu, edamame",    price: 349, veg: true, popular: true },
        { id: 1002, name: "Greek Salad Bowl",   desc: "Feta, olives, cucumber, tomato",   price: 299, veg: true },
      ]},
      { category: "Smoothies", items: [
        { id: 1003, name: "Green Detox",  desc: "Spinach, apple, ginger, lemon",          price: 199, veg: true, popular: true },
        { id: 1004, name: "Berry Blast",  desc: "Mixed berries, banana, almond milk",     price: 219, veg: true },
      ]},
    ],
  },
  {
    id: 11, name: "Smoke & Fire BBQ", cuisine: "bbq",
    rating: 4.6, deliveryTime: "40-50 min", cost: "₹700 for two",
    offer: "Free coleslaw with every platter",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop",
    tags: ["Non-Veg", "Premium"],
    menu: [
      { category: "Platters", items: [
        { id: 1101, name: "Pulled Pork Platter",    desc: "Slow-smoked, apple cider slaw",   price: 649, veg: false, popular: true },
        { id: 1102, name: "BBQ Ribs (Half rack)",   desc: "Fall-off-the-bone with BBQ sauce", price: 849, veg: false, popular: true },
      ]},
      { category: "Sandwiches", items: [
        { id: 1103, name: "Brisket Sandwich", desc: "Thick-cut brisket, pickles, onions",    price: 449, veg: false },
      ]},
    ],
  },
  {
    id: 12, name: "The Wrap Studio", cuisine: "burger",
    rating: 4.3, deliveryTime: "20-25 min", cost: "₹280 for two",
    offer: "₹50 OFF on wraps",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600&h=400&fit=crop",
    tags: ["Trending", "Quick Bites"],
    menu: [
      { category: "Wraps", items: [
        { id: 1201, name: "Chicken Caesar Wrap", desc: "Grilled chicken, romaine, parmesan", price: 249, veg: false, popular: true },
        { id: 1202, name: "Falafel Wrap",         desc: "Crispy falafel, hummus, tabbouleh",  price: 199, veg: true,  popular: true },
        { id: 1203, name: "Paneer Tikka Wrap",    desc: "Marinated paneer, mint chutney",     price: 219, veg: true  },
      ]},
    ],
  },
];