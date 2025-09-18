import { useState, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, Heart, ShoppingCart, Menu, X, Sun, Moon } from "lucide-react";
import { CATEGORIES } from "../data/categories";
import { useTheme } from "../contexts/ThemeContext";
import logo from "../assets/Screenshot 2025-09-15 123543.png";

const nav = [
    { to: "home", label: "Home" },
    { to: "menu", label: "Menu" },
    { to: "about", label: "About" },
    { to: "contact", label: "Contact" },
];

export default function Header({
    query,
    setQuery,
    category,
    setCategory,
    route,
    currentUser,
    onLogout,
    onOpenCart,
    onOpenWishlist,
}) {
    const [open, setOpen] = useState(false);
    const { isDarkMode, toggleTheme } = useTheme();

    return (
        <header className="sticky top-0 z-30 bg-theme-primary/95 backdrop-blur supports-[backdrop-filter]:bg-theme-primary/70 border-b border-theme-primary transition-colors duration-300 pt-[env(safe-area-inset-top)]">
            {/* Top bar */}
            <div className="mx-auto grid max-w-7xl items-center px-4 py-2.5
                      grid-cols-[auto_1fr_auto] md:grid-cols-[1fr_auto_1fr] gap-2 h-20">
                {/* Left: menu + logo */}
                <div className="flex items-center gap-2">
                    <button
                        className="rounded-full p-2 hover:bg-theme-secondary transition-colors duration-200 md:hidden"
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle menu"
                    >
                        {open ? <X size={20} className="text-theme-primary" /> : <Menu size={20} className="text-theme-primary" />}
                    </button>

                    <a href="#home" className="inline-flex items-center">
                        <img
                            src={logo}
                            alt="wahmy logo"
                            className="h-10 w-auto object-contain md:h-20 pt-4"
                            loading="eager"
                            decoding="async"
                        />
                    </a>
                </div>

                {/* Center: search (desktop only) */}
                <div className="hidden md:flex items-center justify-center gap-2">
                    <div className="relative">
                        <Search
                            size={18}
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 opacity-60 text-theme-secondary"
                        />
                        <input
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search..."
                            className="w-80 rounded-full border border-theme-primary bg-theme-primary px-10 py-2 text-sm text-theme-primary placeholder:text-theme-tertiary outline-none focus:ring-2 focus:ring-red-500/30 transition-colors duration-200"
                        />
                    </div>
                    <div className="relative">
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="appearance-none rounded-full border border-theme-primary bg-theme-primary px-4 py-2 pr-8 text-sm text-theme-primary focus:outline-none focus:ring-2 focus:ring-red-500/30 transition-colors duration-200"
                        >
                            {CATEGORIES.map((c) => (
                                <option key={c.id} value={c.id} className="bg-theme-primary text-theme-primary">
                                    {c.label}
                                </option>
                            ))}
                        </select>
                        <ChevronDown
                            size={16}
                            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 opacity-60 text-theme-secondary"
                        />
                    </div>
                </div>

                {/* Right: actions */}
                <div className="flex items-center gap-2 justify-self-end">
                    {/* Theme toggle button */}
                    <button
                        className="rounded-full border border-theme-primary bg-theme-primary p-2 hover:bg-theme-secondary transition-colors duration-200"
                        onClick={toggleTheme}
                        aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                    >
                        {isDarkMode ? (
                            <Sun size={18} className="text-theme-primary" />
                        ) : (
                            <Moon size={18} className="text-theme-primary" />
                        )}
                    </button>
                    
                    {currentUser ? (
                        <div className="hidden md:flex items-center gap-3">
                            <span className="text-sm text-theme-secondary">
                                Welcome, {currentUser.name}
                            </span>
                            <button
                                className="rounded-full bg-neutral-600 px-4 py-2 text-sm text-white hover:bg-neutral-700 transition-colors duration-200"
                                onClick={onLogout}
                            >
                                Logout
                            </button>
                        </div>
                    ) : (
                        <button
                            className="hidden md:inline-flex rounded-full bg-red-600 px-5 py-2 text-sm text-white hover:bg-red-700 transition-colors duration-200"
                            onClick={() => window.location.hash = "#signup"}
                        >
                            Sign Up
                        </button>
                    )}
                    <button
                        className="rounded-full border border-theme-primary bg-theme-primary p-2 hover:bg-theme-secondary transition-colors duration-200"
                        onClick={onOpenWishlist}
                        aria-label="Open wishlist"
                    >
                        <Heart size={18} className="text-theme-primary" />
                    </button>
                    <button
                        className="rounded-full border border-theme-primary bg-theme-primary p-2 hover:bg-theme-secondary transition-colors duration-200"
                        onClick={onOpenCart}
                        aria-label="Open cart"
                    >
                        <ShoppingCart size={18} className="text-theme-primary" />
                    </button>
                </div>
            </div>

            {/* Desktop nav */}
            <div className="hidden md:block">
                <nav className="mx-auto flex max-w-7xl items-center justify-center px-4 pb-3 font-sans text-[15px] text-theme-primary">
                    {nav.map((l, idx) => (
                        <Fragment key={l.to}>
                            <a
                                href={`#${l.to}`}
                                className={`relative px-3 py-1 transition-colors duration-200 ${route === l.to ? "font-bold text-red-600" : "font-normal text-theme-primary"
                                    } hover:font-bold hover:text-red-600`}
                                aria-current={route === l.to ? "page" : undefined}
                            >
                                {l.label}
                            </a>
                            {idx < nav.length - 1 && (
                                <span aria-hidden className="mx-3 inline-block h-4 w-px bg-theme-primary" />
                            )}
                        </Fragment>
                    ))}
                </nav>
            </div>

            {/* Mobile drawer */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden border-t border-theme-primary bg-theme-primary px-4 pb-4 transition-colors duration-300"
                    >
                        <div className="mt-3 flex items-center gap-2">
                            <div className="relative flex-1">
                                <Search
                                    size={18}
                                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 opacity-60 text-theme-secondary"
                                />
                                <input
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search..."
                                    className="w-full rounded-full border border-theme-primary bg-theme-primary px-10 py-2 text-sm text-theme-primary placeholder:text-theme-tertiary outline-none focus:ring-2 focus:ring-red-500/30 transition-colors duration-200"
                                />
                            </div>
                            <div className="relative">
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="appearance-none rounded-full border border-theme-primary bg-theme-primary px-4 py-2 pr-8 text-sm text-theme-primary focus:outline-none focus:ring-2 focus:ring-red-500/30 transition-colors duration-200"
                                >
                                    {CATEGORIES.map((c) => (
                                        <option key={c.id} value={c.id} className="bg-theme-primary text-theme-primary">
                                            {c.label}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown
                                    size={16}
                                    className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 opacity-60 text-theme-secondary"
                                />
                            </div>
                        </div>

                        <nav className="mt-4 grid grid-cols-2 gap-2 text-sm">
                            {nav.map((l) => (
                                <a
                                    key={l.to}
                                    href={`#${l.to}`}
                                    className={`rounded-xl border border-theme-primary bg-theme-primary p-3 text-center transition-colors duration-200 ${route === l.to ? "text-red-600 font-semibold" : "text-theme-primary"
                                        }`}
                                    onClick={() => setOpen(false)}
                                >
                                    {l.label}
                                </a>
                            ))}
                        </nav>
                        
                        {/* Mobile Auth section */}
                        <div className="mt-4">
                            {currentUser ? (
                                <div className="space-y-3">
                                    <div className="rounded-xl bg-theme-secondary p-3 text-center">
                                        <p className="text-sm text-theme-secondary">
                                            Welcome, {currentUser.name}
                                        </p>
                                        <p className="text-xs text-theme-tertiary">
                                            {currentUser.email}
                                        </p>
                                    </div>
                                    <button
                                        className="w-full rounded-xl bg-neutral-600 px-4 py-3 text-sm font-medium text-white hover:bg-neutral-700 transition-colors duration-200"
                                        onClick={() => {
                                            onLogout();
                                            setOpen(false);
                                        }}
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <button
                                    className="w-full rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700 transition-colors duration-200"
                                    onClick={() => {
                                        window.location.hash = "#signup";
                                        setOpen(false);
                                    }}
                                >
                                    Sign Up
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
