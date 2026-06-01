"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Cpu, Building2, Scale, Heart, GraduationCap, Plane, Palette, Zap, FlaskConical, Banknote, X, ArrowRight
} from "lucide-react";

const industries = [
  {
    id: "technology",
    label: "Technology",
    icon: Cpu,
    color: "#2563EB",
    companies: ["Skyscanner", "FreeAgent", "Administrate", "Float", "Wallet.Services"],
    leaders: 48,
    events: 12,
    description: "Edinburgh's thriving tech scene, from fintech to SaaS and AI innovation.",
  },
  {
    id: "finance",
    label: "Finance",
    icon: Banknote,
    color: "#00E5FF",
    companies: ["Standard Life", "Baillie Gifford", "Nucleus Financial", "Aviva", "Royal Bank"],
    leaders: 62,
    events: 8,
    description: "One of Europe's leading financial centres with centuries of heritage.",
  },
  {
    id: "construction",
    label: "Construction",
    icon: Building2,
    color: "#F59E0B",
    companies: ["Robertson Group", "Balfour Beatty", "Hub South East", "Miller Homes"],
    leaders: 35,
    events: 6,
    description: "Shaping Edinburgh's built environment and infrastructure.",
  },
  {
    id: "legal",
    label: "Legal",
    icon: Scale,
    color: "#A78BFA",
    companies: ["Brodies LLP", "Shepherd+Wedderburn", "Pinsent Masons", "Gillespie Macandrew"],
    leaders: 41,
    events: 5,
    description: "Scotland's leading legal firms driving business confidence.",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    icon: Heart,
    color: "#F43F5E",
    companies: ["NHS Lothian", "Tevogen Bio", "Synpromics", "Epidarex Capital"],
    leaders: 28,
    events: 7,
    description: "World-class healthcare and life sciences research ecosystem.",
  },
  {
    id: "education",
    label: "Education",
    icon: GraduationCap,
    color: "#22C55E",
    companies: ["University of Edinburgh", "Heriot-Watt", "Napier University", "Queen Margaret"],
    leaders: 33,
    events: 9,
    description: "World-ranked universities fuelling innovation and talent.",
  },
  {
    id: "tourism",
    label: "Tourism",
    icon: Plane,
    color: "#38BDF8",
    companies: ["VisitScotland", "Edinburgh Airport", "Hilton Edinburgh", "The Scotsman Hotel"],
    leaders: 29,
    events: 11,
    description: "Edinburgh's £1.5B tourism industry — a global cultural powerhouse.",
  },
  {
    id: "creative",
    label: "Creative",
    icon: Palette,
    color: "#FB923C",
    companies: ["Axis Animation", "Blazing Griffin", "The Bridge PR", "Edinburgh Festivals"],
    leaders: 37,
    events: 14,
    description: "The creative industries powering Edinburgh's cultural economy.",
  },
  {
    id: "energy",
    label: "Energy",
    icon: Zap,
    color: "#FBBF24",
    companies: ["SSE", "OVO Energy", "Renewable Parts", "CBRE Energy"],
    leaders: 22,
    events: 5,
    description: "Leading Scotland's transition to net zero and renewable future.",
  },
  {
    id: "lifesciences",
    label: "Life Sciences",
    icon: FlaskConical,
    color: "#34D399",
    companies: ["Cyclacel", "Wellcome Sanger", "CRUK Scotland", "BioCity Scotland"],
    leaders: 31,
    events: 8,
    description: "Cutting-edge research and biotech innovation hub.",
  },
];

interface IndustryNode {
  industry: typeof industries[0];
  x: number;
  y: number;
  angle: number;
}

export default function EcosystemMap() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<typeof industries[0] | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const nodes: IndustryNode[] = industries.map((industry, i) => {
    const angle = (i / industries.length) * Math.PI * 2 - Math.PI / 2;
    return { industry, x: 50 + 38 * Math.cos(angle), y: 50 + 38 * Math.sin(angle), angle };
  });

  return (
    <section id="ecosystem" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0">
        <div
          style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(37,99,235,0.05) 0%, transparent 70%)",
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
          <div className="section-label mb-4">Business Ecosystem</div>
          <h2
            className="font-extrabold text-white mb-4 tracking-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}
          >
            Edinburgh&apos;s{" "}
            <span style={{
              background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Connected Economy
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#94A3B8" }}>
            Explore the interconnected industries that make Edinburgh one of Europe&apos;s
            most dynamic business cities. Click any sector to discover its network.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Ecosystem Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
            style={{ aspectRatio: "1", maxWidth: 560, margin: "0 auto", width: "100%" }}
          >
            <svg viewBox="0 0 100 100" className="w-full h-full" style={{ overflow: "visible" }}>
              {/* Background circles */}
              {[38, 26, 14].map((r, i) => (
                <circle
                  key={r}
                  cx="50" cy="50" r={r}
                  fill="none"
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="0.3"
                  strokeDasharray={i === 0 ? "1 2" : "none"}
                />
              ))}

              {/* Connection lines */}
              {nodes.map((node) => (
                <line
                  key={node.industry.id}
                  x1="50" y1="50"
                  x2={node.x} y2={node.y}
                  stroke={hovered === node.industry.id || selected?.id === node.industry.id
                    ? node.industry.color
                    : "rgba(255,255,255,0.06)"}
                  strokeWidth={hovered === node.industry.id || selected?.id === node.industry.id ? 0.4 : 0.2}
                  style={{ transition: "all 0.3s" }}
                />
              ))}

              {/* Orbit rings between nodes */}
              {nodes.map((nodeA, i) => {
                const nodeB = nodes[(i + 1) % nodes.length];
                return (
                  <path
                    key={`arc-${i}`}
                    d={`M ${nodeA.x} ${nodeA.y} Q 50 50 ${nodeB.x} ${nodeB.y}`}
                    fill="none"
                    stroke="rgba(37,99,235,0.06)"
                    strokeWidth="0.2"
                  />
                );
              })}

              {/* Center node */}
              <g>
                <circle cx="50" cy="50" r="7" fill="rgba(37,99,235,0.15)" stroke="rgba(37,99,235,0.4)" strokeWidth="0.4" />
                <circle cx="50" cy="50" r="4.5" fill="rgba(15,23,42,0.9)" />
                <circle cx="50" cy="50" r="2.5" fill="#2563EB">
                  <animate attributeName="r" values="2.5;3.5;2.5" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite" />
                </circle>
                <text x="50" y="58" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="2.2" fontWeight="600">ECC</text>
              </g>

              {/* Industry nodes */}
              {nodes.map((node) => {
                const isActive = hovered === node.industry.id || selected?.id === node.industry.id;
                const Icon = node.industry.icon;
                return (
                  <g
                    key={node.industry.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => setSelected(selected?.id === node.industry.id ? null : node.industry)}
                    onMouseEnter={() => setHovered(node.industry.id)}
                    onMouseLeave={() => setHovered(null)}
                  >
                    {/* Outer glow */}
                    <circle
                      cx={node.x} cy={node.y} r={isActive ? 5.5 : 4.5}
                      fill={`${node.industry.color}15`}
                      stroke={isActive ? node.industry.color : "rgba(255,255,255,0.08)"}
                      strokeWidth={isActive ? 0.4 : 0.2}
                      style={{ transition: "all 0.3s" }}
                    />
                    {/* Inner */}
                    <circle
                      cx={node.x} cy={node.y} r={isActive ? 3.2 : 2.8}
                      fill={isActive ? node.industry.color : "rgba(15,23,42,0.95)"}
                      style={{ transition: "all 0.3s" }}
                    />
                    {/* Label */}
                    <text
                      x={node.x + (node.x < 50 ? -6 : node.x === 50 ? 0 : 6)}
                      y={node.y + (node.y < 48 ? -5 : node.y > 52 ? 7 : 0.5)}
                      textAnchor={node.x < 46 ? "end" : node.x > 54 ? "start" : "middle"}
                      fill={isActive ? "#ffffff" : "#64748B"}
                      fontSize="2.8"
                      fontWeight={isActive ? "700" : "500"}
                      style={{ transition: "all 0.3s", userSelect: "none" }}
                    >
                      {node.industry.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </motion.div>

          {/* Detail panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="relative p-8 rounded-2xl"
                  style={{
                    background: "rgba(15,23,42,0.8)",
                    border: `1px solid ${selected.color}30`,
                    backdropFilter: "blur(12px)",
                    boxShadow: `0 20px 40px rgba(0,0,0,0.4), 0 0 40px ${selected.color}10`,
                  }}
                >
                  <button
                    onClick={() => setSelected(null)}
                    className="absolute top-4 right-4 p-1.5 rounded-lg transition-colors"
                    style={{ color: "#64748B", background: "rgba(255,255,255,0.05)" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#fff")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#64748B")}
                  >
                    <X size={16} />
                  </button>

                  <div
                    className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5"
                    style={{ background: `${selected.color}20`, color: selected.color, border: `1px solid ${selected.color}30` }}
                  >
                    <selected.icon size={22} />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">{selected.label}</h3>
                  <p className="mb-6" style={{ color: "#94A3B8" }}>{selected.description}</p>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {[
                      { label: "Companies", value: selected.companies.length + "+" },
                      { label: "Leaders", value: selected.leaders + "+" },
                      { label: "Events/yr", value: selected.events },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="text-center p-3 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
                      >
                        <div className="text-xl font-bold text-white">{item.value}</div>
                        <div className="text-xs mt-0.5" style={{ color: "#64748B" }}>{item.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mb-6">
                    <div className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "#64748B" }}>
                      Key Members
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selected.companies.map((company) => (
                        <span
                          key={company}
                          className="text-xs px-3 py-1.5 rounded-full"
                          style={{ background: `${selected.color}15`, border: `1px solid ${selected.color}25`, color: selected.color }}
                        >
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href="#membership"
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                    style={{ color: selected.color }}
                  >
                    Explore {selected.label} Network <ArrowRight size={14} />
                  </a>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  <h3 className="text-2xl font-bold text-white mb-4">
                    10 Industries.<br />One Ecosystem.
                  </h3>
                  <p className="text-lg leading-relaxed mb-6" style={{ color: "#94A3B8" }}>
                    Edinburgh Chamber connects businesses across every sector of Scotland&apos;s
                    capital — creating the relationships that drive real economic growth.
                  </p>
                  <p className="text-sm" style={{ color: "#475569" }}>
                    ← Click any sector to explore
                  </p>

                  <div className="grid grid-cols-2 gap-3 mt-8">
                    {industries.slice(0, 4).map((ind) => (
                      <button
                        key={ind.id}
                        onClick={() => setSelected(ind)}
                        className="flex items-center gap-3 p-4 rounded-xl text-left transition-all duration-200"
                        style={{
                          background: "rgba(15,23,42,0.6)",
                          border: "1px solid rgba(255,255,255,0.06)",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor = `${ind.color}40`;
                          (e.currentTarget as HTMLElement).style.background = `${ind.color}08`;
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                          (e.currentTarget as HTMLElement).style.background = "rgba(15,23,42,0.6)";
                        }}
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: `${ind.color}20`, color: ind.color }}
                        >
                          <ind.icon size={15} />
                        </div>
                        <span className="text-sm font-medium text-white">{ind.label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
