"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

const navItems = [
  {
    label: "Membership",
    href: "#membership",
    children: [
      { label: "Why Join", href: "#why-join" },
      { label: "Membership Tiers", href: "#membership-tiers" },
      { label: "Member Directory", href: "#members" },
      { label: "Member Stories", href: "#stories" },
    ],
  },
  {
    label: "Events",
    href: "#events",
    children: [
      { label: "Upcoming Events", href: "#events" },
      { label: "Annual Summit", href: "#events" },
      { label: "Business Awards", href: "#events" },
      { label: "Networking", href: "#events" },
    ],
  },
  {
    label: "Intelligence",
    href: "#intelligence",
    children: [
      { label: "Business Insights", href: "#intelligence" },
      { label: "Economic Data", href: "#intelligence" },
      { label: "Policy Reports", href: "#policy" },
      { label: "Business Comment", href: "#media" },
    ],
  },
  {
    label: "Policy",
    href: "#policy",
  },
  {
    label: "About",
    href: "#leadership",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(3, 7, 18, 0.95)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(255,255,255,0.06)"
            : "1px solid transparent",
        }}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="relative">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #2563EB 0%, #1d4ed8 100%)",
                    boxShadow: "0 0 20px rgba(37,99,235,0.4)",
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
                    <path d="M12 2v15M2 7l10 5 10-5" stroke="white" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <div>
                <div className="font-bold text-white text-sm leading-tight tracking-tight">
                  Edinburgh Chamber
                </div>
                <div className="text-[10px] font-medium tracking-[0.15em] uppercase" style={{ color: "#94A3B8" }}>
                  of Commerce
                </div>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={item.href}
                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200"
                    style={{ color: "#94A3B8" }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "#ffffff";
                    }}
                    onMouseLeave={(e) => {
                      if (activeDropdown !== item.label) {
                        (e.target as HTMLElement).style.color = "#94A3B8";
                      }
                    }}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        size={13}
                        className="transition-transform duration-200"
                        style={{
                          transform: activeDropdown === item.label ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                      />
                    )}
                  </a>

                  {item.children && (
                    <AnimatePresence>
                      {activeDropdown === item.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.97 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-1 w-52 rounded-xl overflow-hidden"
                          style={{
                            background: "rgba(15, 23, 42, 0.98)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                            backdropFilter: "blur(20px)",
                          }}
                        >
                          <div className="p-2">
                            {item.children.map((child) => (
                              <a
                                key={child.label}
                                href={child.href}
                                className="block px-3 py-2.5 text-sm rounded-lg transition-all duration-150"
                                style={{ color: "#94A3B8" }}
                                onMouseEnter={(e) => {
                                  const el = e.currentTarget;
                                  el.style.color = "#ffffff";
                                  el.style.background = "rgba(37,99,235,0.1)";
                                }}
                                onMouseLeave={(e) => {
                                  const el = e.currentTarget;
                                  el.style.color = "#94A3B8";
                                  el.style.background = "transparent";
                                }}
                              >
                                {child.label}
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="#membership"
                className="text-sm font-medium px-4 py-2 transition-colors duration-200"
                style={{ color: "#94A3B8" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#fff")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#94A3B8")}
              >
                Sign In
              </a>
              <a
                href="#membership"
                className="btn-primary text-sm"
              >
                Become A Member
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-lg"
              style={{ color: "#94A3B8" }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-40 w-80"
            style={{
              background: "rgba(3, 7, 18, 0.98)",
              backdropFilter: "blur(20px)",
              borderLeft: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div className="pt-24 px-6">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="block py-4 text-lg font-semibold border-b"
                  style={{
                    color: "#ffffff",
                    borderColor: "rgba(255,255,255,0.06)",
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#membership"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="btn-primary block text-center mt-6"
                onClick={() => setMobileOpen(false)}
              >
                Become A Member
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
