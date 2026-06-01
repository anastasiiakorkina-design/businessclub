"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Quote, ArrowRight, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";

const stories = [
  {
    company: "FreeAgent",
    sector: "Technology",
    logo: "FA",
    color: "#2563EB",
    headline: "From Edinburgh Startup to £53M Acquisition",
    summary: "FreeAgent joined the Chamber in their early days and used the network to access enterprise clients, policy connections, and the leadership talent that drove their growth to a landmark acquisition by RBS.",
    metrics: [
      { label: "Revenue Growth", value: "400%", period: "over 5 years" },
      { label: "Team Size", value: "200+", period: "employees" },
      { label: "Acquisition", value: "£53M", period: "by NatWest Group" },
    ],
    quote: "The Chamber's network opened doors we didn't even know existed. The connections we made led directly to some of our biggest enterprise contracts.",
    author: "Ed Molyneux",
    role: "CEO & Co-Founder, FreeAgent",
  },
  {
    company: "Baillie Gifford",
    sector: "Finance",
    logo: "BG",
    color: "#00E5FF",
    headline: "Shaping Scotland's Investment Landscape",
    summary: "As one of Edinburgh's most iconic investment firms, Baillie Gifford uses their Chamber membership to engage with emerging businesses, talent pipelines, and economic policy that affects global investment.",
    metrics: [
      { label: "Assets Managed", value: "£230B+", period: "globally" },
      { label: "Staff", value: "1,500+", period: "worldwide" },
      { label: "Edinburgh Presence", value: "100+", period: "years" },
    ],
    quote: "Edinburgh Chamber gives us the connection to the real economy — the businesses building Scotland's future. That relationship is invaluable for a firm like ours.",
    author: "Andrew Telfer",
    role: "Managing Partner, Baillie Gifford",
  },
  {
    company: "Brodies LLP",
    sector: "Legal",
    logo: "BR",
    color: "#A78BFA",
    headline: "Scotland's Fastest-Growing Law Firm",
    summary: "Brodies leveraged Chamber connections to expand their corporate practice, win major infrastructure mandates, and position themselves as the go-to legal partner for Edinburgh's growing tech sector.",
    metrics: [
      { label: "Revenue Growth", value: "35%", period: "3-year CAGR" },
      { label: "Partners", value: "80+", period: "across Scotland" },
      { label: "Rankings", value: "Tier 1", period: "Legal 500 Scotland" },
    ],
    quote: "The Chamber's policy work directly impacts our clients. Being part of that conversation puts us at the forefront of Scottish business — exactly where we need to be.",
    author: "Nick Scott",
    role: "Managing Partner, Brodies LLP",
  },
];

export default function MemberStories() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  const story = stories[active];

  return (
    <section id="stories" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 50% 60% at 30% 50%, rgba(37,99,235,0.05) 0%, transparent 70%)",
        }} />
        <div
          style={{
            position: "absolute", inset: 0,
            backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-label mb-4">Member Stories</div>
          <h2
            className="font-extrabold text-white tracking-tight mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}
          >
            Real Businesses.{" "}
            <span style={{
              background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Real Results.
            </span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#94A3B8" }}>
            Edinburgh businesses that grew their reach, influence, and revenue through Chamber membership.
          </p>
        </motion.div>

        {/* Story selector */}
        <div className="flex justify-center gap-3 mb-10">
          {stories.map((s, i) => (
            <button
              key={s.company}
              onClick={() => setActive(i)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: active === i ? `${s.color}15` : "rgba(255,255,255,0.04)",
                border: `1px solid ${active === i ? s.color + "40" : "rgba(255,255,255,0.08)"}`,
                color: active === i ? "#ffffff" : "#94A3B8",
              }}
            >
              <div
                className="w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center flex-shrink-0"
                style={{ background: active === i ? s.color : "rgba(255,255,255,0.1)", color: "#ffffff" }}
              >
                {s.logo}
              </div>
              <span className="hidden sm:block">{s.company}</span>
            </button>
          ))}
        </div>

        {/* Main story card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="relative grid lg:grid-cols-5 gap-6"
          >
            {/* Left — story */}
            <div
              className="lg:col-span-3 p-8 lg:p-10 rounded-2xl relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${story.color}10 0%, rgba(15,23,42,0.8) 100%)`,
                border: `1px solid ${story.color}20`,
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-px" style={{
                background: `linear-gradient(90deg, transparent, ${story.color}60, transparent)`
              }} />

              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-12 h-12 rounded-2xl text-sm font-bold flex items-center justify-center flex-shrink-0"
                  style={{ background: story.color, color: "#ffffff" }}
                >
                  {story.logo}
                </div>
                <div>
                  <div className="font-bold text-white">{story.company}</div>
                  <div className="text-sm" style={{ color: story.color }}>{story.sector}</div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 leading-snug">
                {story.headline}
              </h3>

              <p className="leading-relaxed mb-8" style={{ color: "#94A3B8" }}>
                {story.summary}
              </p>

              {/* Quote */}
              <div
                className="p-6 rounded-xl relative"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <Quote size={20} className="mb-3 opacity-40" style={{ color: story.color }} />
                <p className="italic leading-relaxed mb-4" style={{ color: "#cbd5e1" }}>
                  &ldquo;{story.quote}&rdquo;
                </p>
                <div>
                  <div className="font-semibold text-white text-sm">{story.author}</div>
                  <div className="text-xs" style={{ color: "#64748B" }}>{story.role}</div>
                </div>
              </div>
            </div>

            {/* Right — metrics */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div
                className="p-6 rounded-2xl text-center"
                style={{ background: "rgba(15,23,42,0.7)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div className="section-label mb-3">Growth Metrics</div>
                <div className="space-y-5">
                  {story.metrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <div
                        className="text-4xl font-extrabold mb-1 tracking-tight"
                        style={{
                          background: `linear-gradient(135deg, #ffffff, ${story.color})`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }}
                      >
                        {metric.value}
                      </div>
                      <div className="font-medium text-white text-sm">{metric.label}</div>
                      <div className="text-xs" style={{ color: "#475569" }}>{metric.period}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="flex-1 p-6 rounded-2xl flex flex-col justify-between"
                style={{ background: "rgba(15,23,42,0.5)", border: "1px solid rgba(255,255,255,0.04)" }}
              >
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp size={16} style={{ color: story.color }} />
                    <span className="text-sm font-semibold text-white">Chamber Impact</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "#64748B" }}>
                    Through access to executive networking, policy engagement, and business development
                    support, {story.company} used their membership to unlock opportunities unavailable elsewhere.
                  </p>
                </div>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-semibold mt-4 transition-colors"
                  style={{ color: story.color }}
                >
                  Read Full Case Study <ArrowRight size={14} />
                </a>
              </div>

              {/* Navigation */}
              <div className="flex gap-2">
                <button
                  onClick={() => setActive((active - 1 + stories.length) % stories.length)}
                  className="flex-1 py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", color: "#94A3B8" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLElement).style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                    (e.currentTarget as HTMLElement).style.color = "#94A3B8";
                  }}
                >
                  <ChevronLeft size={16} /> Previous
                </button>
                <button
                  onClick={() => setActive((active + 1) % stories.length)}
                  className="flex-1 py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-medium transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", color: "#94A3B8" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLElement).style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                    (e.currentTarget as HTMLElement).style.color = "#94A3B8";
                  }}
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
