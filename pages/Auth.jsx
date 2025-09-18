import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthPage({ onLogin }) {
  const [tab, setTab] = useState("signup"); // "signup" | "login"
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load existing users from localStorage
  const getUsers = () => {
    const users = localStorage.getItem("wahmy_users");
    return users ? JSON.parse(users) : [];
  };

  // Save users to localStorage
  const saveUsers = (users) => {
    localStorage.setItem("wahmy_users", JSON.stringify(users));
  };

  // Get current user from localStorage
  const getCurrentUser = () => {
    const user = localStorage.getItem("wahmy_current_user");
    return user ? JSON.parse(user) : null;
  };

  // Set current user in localStorage
  const setCurrentUser = (user) => {
    if (user) {
      localStorage.setItem("wahmy_current_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("wahmy_current_user");
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-extrabold text-red-700">Welcome to Frosty</h1>
        <p className="text-sm text-neutral-600">Create an account or log in</p>
      </div>

      {/* Tabs */}
      <div className="mx-auto mb-6 grid w-full grid-cols-2 rounded-full bg-neutral-100 p-1">
        <button
          onClick={() => setTab("signup")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            tab === "signup" ? "bg-white text-red-700 shadow" : "text-neutral-700"
          }`}
        >
          Sign Up
        </button>
        <button
          onClick={() => setTab("login")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            tab === "login" ? "bg-white text-red-700 shadow" : "text-neutral-700"
          }`}
        >
          Login
        </button>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        {/* Error Message */}
        {error && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-700">
            {error}
          </div>
        )}
        
        {/* Success Message */}
        {success && (
          <div className="mb-4 rounded-xl bg-green-50 border border-green-200 p-3 text-sm text-green-700">
            {success}
          </div>
        )}
        
        <AnimatePresence mode="wait">
          {tab === "signup" ? (
            <motion.form
              key="signup"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                setError("");
                setSuccess("");
                
                const fd = new FormData(e.currentTarget);
                const payload = Object.fromEntries(fd.entries());
                
                // Check if user already exists
                const users = getUsers();
                const existingUser = users.find(user => user.email === payload.email);
                
                if (existingUser) {
                  setError("User with this email already exists. Please log in instead.");
                  return;
                }
                
                // Create new user
                const newUser = {
                  id: Date.now().toString(),
                  name: payload.name,
                  email: payload.email,
                  password: payload.password, // In real app, hash this
                  createdAt: new Date().toISOString()
                };
                
                // Save user to localStorage
                users.push(newUser);
                saveUsers(users);
                
                // Set as current user
                setCurrentUser(newUser);
                
                setSuccess("Account created successfully! You are now logged in.");
                
                // Call onLogin callback if provided
                if (onLogin) {
                  onLogin(newUser);
                }
                
                // Redirect to home after successful signup
                setTimeout(() => {
                  window.location.hash = "#home";
                }, 1500);
              }}
            >
              <input
                name="name"
                placeholder="Full name"
                className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500/30"
                required
              />
              <input
                name="email"
                type="email"
                placeholder="Email"
                className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500/30"
                required
              />
              <input
                name="password"
                type="password"
                placeholder="Password"
                className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500/30"
                minLength={6}
                required
              />
              <button
                type="submit"
                className="mt-2 rounded-xl bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
              >
                Create account
              </button>
              <p className="text-center text-sm text-neutral-600">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setTab("login")}
                  className="font-medium text-red-700 hover:underline"
                >
                  Log in
                </button>
              </p>
            </motion.form>
          ) : (
            <motion.form
              key="login"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                setError("");
                setSuccess("");
                
                const fd = new FormData(e.currentTarget);
                const payload = Object.fromEntries(fd.entries());
                
                // Find user by email
                const users = getUsers();
                const user = users.find(u => u.email === payload.email);
                
                if (!user) {
                  setError("No account found with this email address.");
                  return;
                }
                
                // Check password (in real app, compare hashed passwords)
                if (user.password !== payload.password) {
                  setError("Incorrect password. Please try again.");
                  return;
                }
                
                // Set as current user
                setCurrentUser(user);
                
                setSuccess("Welcome back! You are now logged in.");
                
                // Call onLogin callback if provided
                if (onLogin) {
                  onLogin(user);
                }
                
                // Redirect to home after successful login
                setTimeout(() => {
                  window.location.hash = "#home";
                }, 1500);
              }}
            >
              <input
                name="email"
                type="email"
                placeholder="Email"
                className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500/30"
                required
              />
              <input
                name="password"
                type="password"
                placeholder="Password"
                className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-red-500/30"
                required
              />
              <button
                type="submit"
                className="mt-2 rounded-xl bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
              >
                Login
              </button>
              <p className="text-center text-sm text-neutral-600">
                New here?{" "}
                <button
                  type="button"
                  onClick={() => setTab("signup")}
                  className="font-medium text-red-700 hover:underline"
                >
                  Create account
                </button>
              </p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Optional: social auth placeholders */}
      <div className="mt-6 text-center">
        <button className="rounded-full border px-4 py-2 text-sm">Continue with Google (demo)</button>
      </div>
    </section>
  );
}
