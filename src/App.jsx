import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Drawer from "./components/Drawer";
import Home from "../pages/Home";
import MenuPage from "../pages/Menu";
import AboutPage from "../pages/About";
import ContactPage from "../pages/Contact";
import AuthPage from "../pages/Auth";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import { PRODUCTS as RAW_PRODUCTS } from "./data/products";
import useMiniRouter from "./hooks/useMiniRouter";

export default function App() {
  const { route } = useMiniRouter("home");

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [currentUser, setCurrentUser] = useState(null);

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);

  // Load current user from localStorage on app start
  React.useEffect(() => {
    const user = localStorage.getItem("wahmy_current_user");
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  // Load user's cart and wishlist from localStorage
  React.useEffect(() => {
    if (currentUser) {
      const userCart = localStorage.getItem(`wahmy_cart_${currentUser.id}`);
      const userWishlist = localStorage.getItem(`wahmy_wishlist_${currentUser.id}`);
      
      if (userCart) {
        setCart(JSON.parse(userCart));
      }
      if (userWishlist) {
        setWishlist(JSON.parse(userWishlist));
      }
    } else {
      // Clear cart and wishlist when user logs out
      setCart([]);
      setWishlist([]);
    }
  }, [currentUser]);

  // Save cart and wishlist to localStorage when they change
  React.useEffect(() => {
    if (currentUser && cart.length >= 0) {
      localStorage.setItem(`wahmy_cart_${currentUser.id}`, JSON.stringify(cart));
    }
  }, [cart, currentUser]);

  React.useEffect(() => {
    if (currentUser && wishlist.length >= 0) {
      localStorage.setItem(`wahmy_wishlist_${currentUser.id}`, JSON.stringify(wishlist));
    }
  }, [wishlist, currentUser]);

  // Handle user login
  const handleLogin = (user) => {
    setCurrentUser(user);
  };

  // Handle user logout
  const handleLogout = () => {
    localStorage.removeItem("wahmy_current_user");
    setCurrentUser(null);
    window.location.hash = "#home";
  };

  const PRODUCTS = Array.isArray(RAW_PRODUCTS) ? RAW_PRODUCTS : [];

  const filtered = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesQuery =
        (item.title || "").toLowerCase().includes(query.toLowerCase()) ||
        (item.desc || "").toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "all" || item.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category, PRODUCTS]);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: (i.qty || 1) + 1 } : i
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleWishlist = (item) => {
    setWishlist((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) return prev.filter((i) => i.id !== item.id);
      return [...prev, item];
    });
    setWishOpen(true);
  };

  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  const validRoutes = new Set(["home", "menu", "about", "contact", "signup"]);
  const current = validRoutes.has(route) ? route : "home";

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-theme-primary transition-colors duration-300">
        <ErrorBoundary>
        <Header
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
          route={current}
          currentUser={currentUser}
          onLogout={handleLogout}
          onOpenCart={() => setCartOpen(true)}
          onOpenWishlist={() => setWishOpen(true)}
        />

        <main className="mx-auto max-w-7xl px-4 py-6 bg-theme-primary transition-colors duration-300">
          <AnimatePresence mode="wait">
            {current === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Home
                  filtered={filtered}
                  onAddToCart={addToCart}
                  onToggleWishlist={toggleWishlist}
                  wishlist={wishlist}
                />
              </motion.div>
            )}

            {current === "menu" && (
              <motion.div
                key="menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <MenuPage
                  filtered={filtered}
                  onAddToCart={addToCart}
                  onToggleWishlist={toggleWishlist}
                  wishlist={wishlist}
                />
              </motion.div>
            )}

            {current === "about" && (
              <motion.div
                key="about"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <AboutPage />
              </motion.div>
            )}

            {current === "contact" && (
              <motion.div
                key="contact"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ContactPage />
              </motion.div>
            )}

            {current === "signup" && (
              <motion.div
                key="signup"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <AuthPage onLogin={handleLogin} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Drawer title="Cart" open={cartOpen} onClose={() => setCartOpen(false)}>
          {cart.length ? (
            <Totals items={cart} onRemove={removeFromCart} />
          ) : (
            <EmptyMessage message="Your cart is empty." />
          )}
        </Drawer>

        <Drawer
          title="Wishlist"
          open={wishOpen}
          onClose={() => setWishOpen(false)}
        >
          {wishlist.length ? (
            <WishlistContent wishlist={wishlist} onRemove={removeFromWishlist} />
          ) : (
            <EmptyMessage message="Your wishlist is empty." />
          )}
        </Drawer>

        <Footer />
        </ErrorBoundary>
      </div>
    </ThemeProvider>
  );
}

function EmptyMessage({ message }) {
  const { isDarkMode } = useTheme();
  return (
    <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
      {message}
    </p>
  );
}

function WishlistContent({ wishlist, onRemove }) {
  const { isDarkMode } = useTheme();
  return (
    <div className="space-y-3">
      <ul className="space-y-2">
        {wishlist.map((it) => (
          <li
            key={it.id}
            className={`flex items-center gap-3 rounded-xl border p-3 ${
              isDarkMode 
                ? 'border-red-800 bg-red-900/10' 
                : 'border-red-200 bg-red-50'
            }`}
          >
            <img
              src={it.img}
              alt={it.title}
              className="h-12 w-12 rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className={`text-sm font-medium ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>{it.title}</div>
              <div className={`text-xs ${
                isDarkMode ? 'text-red-400' : 'text-red-600'
              }`}>
                EGP {it.price}
              </div>
            </div>
            <button
              onClick={() => onRemove(it.id)}
              className={`rounded-full p-2 transition-colors duration-200 ${
                isDarkMode 
                  ? 'text-red-400 hover:bg-red-900/20' 
                  : 'text-red-600 hover:bg-red-100'
              }`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Totals({ items, onRemove }) {
  const { isDarkMode } = useTheme();
  const total = items.reduce((acc, it) => acc + it.price * (it.qty || 1), 0);
  return (
    <div className="space-y-3">
      <ul className="space-y-2">
        {items.map((it) => (
          <li
            key={it.id}
            className={`flex items-center gap-3 rounded-xl border p-3 ${
              isDarkMode 
                ? 'border-red-800 bg-red-900/10' 
                : 'border-red-200 bg-red-50'
            }`}
          >
            <img
              src={it.img}
              alt={it.title}
              className="h-12 w-12 rounded-lg object-cover"
            />
            <div className="flex-1">
              <div className={`text-sm font-medium ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>{it.title}</div>
              <div className={`text-xs ${
                isDarkMode ? 'text-red-400' : 'text-red-600'
              }`}>EGP {it.price}</div>
            </div>
            <button
              onClick={() => onRemove(it.id)}
              className={`rounded-full p-2 transition-colors duration-200 ${
                isDarkMode 
                  ? 'text-red-400 hover:bg-red-900/20' 
                  : 'text-red-600 hover:bg-red-100'
              }`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className={`flex items-center justify-between border-t pt-3 font-semibold ${
        isDarkMode 
          ? 'border-red-800 text-white' 
          : 'border-red-200 text-gray-900'
      }`}>
        <span>Total</span>
        <span className={isDarkMode ? 'text-red-400' : 'text-red-600'}>EGP {total}</span>
      </div>
      <button className={`w-full rounded-xl px-4 py-2 text-white transition-colors duration-200 ${
        isDarkMode 
          ? 'bg-red-500 hover:bg-red-600' 
          : 'bg-red-600 hover:bg-red-700'
      }`}>
        Checkout
      </button>
    </div>
  );
}
