"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

const SocialLinkedIn = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);
const SocialX = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
const SocialIG = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const socials = [
  { Icon: SocialLinkedIn, href: "#", label: "LinkedIn" },
  { Icon: SocialX, href: "#", label: "X" },
  { Icon: SocialIG, href: "#", label: "Instagram" },
];

const footerLinks = {
  Membership: [
    { label: "Why Join", href: "#why-join" },
    { label: "Member Benefits", href: "#why-join" },
    { label: "Membership Tiers", href: "#membership" },
    { label: "Apply Now", href: "#contact" },
    { label: "Member Directory", href: "#" },
    { label: "Member Portal", href: "#" },
  ],
  Events: [
    { label: "Upcoming Events", href: "#events" },
    { label: "Business Summit", href: "#events" },
    { label: "Business Awards", href: "#events" },
    { label: "Executive Breakfasts", href: "#events" },
    { label: "Networking Events", href: "#events" },
    { label: "Training Calendar", href: "#" },
  ],
  Intelligence: [
    { label: "Business Dashboard", href: "#intelligence" },
    { label: "Economic Reports", href: "#policy" },
    { label: "Policy Campaigns", href: "#policy" },
    { label: "Business Comment", href: "#media" },
    { label: "SME Confidence Index", href: "#" },
    { label: "Sector Analysis", href: "#intelligence" },
  ],
  About: [
    { label: "About the Chamber", href: "#" },
    { label: "Board & Leadership", href: "#leadership" },
    { label: "Our Partners", href: "#partners" },
    { label: "AI Assistant", href: "#ai-assistant" },
    { label: "Media & Press", href: "#" },
    { label: "Contact Us", href: "#contact" },
  ],
};


export default function Footer() {
  return (
    <footer className="relative overflow-hidden" style={{ background: "#030712", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      {/* Top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.4), rgba(0,229,255,0.2), transparent)" }} />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Newsletter strip */}
        <div
          className="py-10 my-10 px-8 lg:px-12 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-6"
          style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.12) 0%, rgba(0,229,255,0.05) 100%)", border: "1px solid rgba(37,99,235,0.15)" }}
        >
          <div>
            <div className="font-bold text-white text-xl mb-1">Edinburgh Business Intelligence</div>
            <div style={{ color: "#94A3B8" }}>Weekly insights, events, and policy updates for Edinburgh&apos;s business community.</div>
          </div>
          <div className="flex gap-3 w-full lg:w-auto">
            <input
              type="email"
              placeholder="your@company.com"
              className="flex-1 lg:w-64 px-4 py-3 rounded-xl text-sm outline-none"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#ffffff" }}
              onFocus={(e) => (e.target as HTMLElement).style.borderColor = "rgba(37,99,235,0.4)"}
              onBlur={(e) => (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"}
            />
            <button className="btn-primary flex items-center gap-2 whitespace-nowrap" style={{ padding: "0.75rem 1.5rem" }}>
              Subscribe <Mail size={14} />
            </button>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 py-12 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <div className="text-xs font-bold uppercase tracking-[0.15em] mb-5" style={{ color: "#475569" }}>
                {category}
              </div>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors duration-200"
                      style={{ color: "#64748B" }}
                      onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#ffffff")}
                      onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#64748B")}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="py-8 flex flex-col md:flex-row items-center justify-between gap-5 border-t"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
        >
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #2563EB, #1d4ed8)", boxShadow: "0 0 20px rgba(37,99,235,0.3)" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
                <path d="M12 2v15M2 7l10 5 10-5" stroke="white" strokeWidth="2" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-white">Edinburgh Chamber of Commerce</div>
              <div className="text-xs" style={{ color: "#475569" }}>Established 1786 · Scotland&apos;s Capital Business Network</div>
            </div>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", color: "#64748B" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(37,99,235,0.15)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(37,99,235,0.3)";
                  (e.currentTarget as HTMLElement).style.color = "#38BDF8";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                  (e.currentTarget as HTMLElement).style.color = "#64748B";
                }}
              >
                <Icon />
              </a>
            ))}
          </div>

          {/* Legal */}
          <div className="flex items-center gap-4 text-xs" style={{ color: "#334155" }}>
            <a href="#" className="transition-colors hover:text-white">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-white">Terms of Use</a>
            <a href="#" className="transition-colors hover:text-white">Accessibility</a>
            <span>© 2025 Edinburgh Chamber</span>
          </div>
        </div>

        {/* Watermark */}
        <div className="text-center pb-6">
          <span className="text-xs" style={{ color: "#1e293b" }}>
            Where Edinburgh&apos;s Future Gets Built
          </span>
        </div>
      </div>
    </footer>
  );
}
