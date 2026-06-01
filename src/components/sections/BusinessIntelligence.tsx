"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, TrendingDown, Minus, Activity, BarChart2, Globe, ArrowRight } from "lucide-react";

const metrics = [
  { label: "Business Confidence Index", value: 68.4, change: +3.2, unit: "/100", color: "#22C55E", trend: "up" },
  { label: "GDP Growth (Edinburgh)", value: 2.8, change: +0.4, unit: "%", color: "#38BDF8", trend: "up" },
  { label: "SME Sentiment", value: 71, change: -1.1, unit: "%", color: "#F59E0B", trend: "down" },
  { label: "FDI Inflows", value: 1.24, change: +0.18, unit: "B", prefix: "£", color: "#2563EB", trend: "up" },
  { label: "Employment Rate", value: 74.3, change: +0.8, unit: "%", color: "#22C55E", trend: "up" },
  { label: "Export Activity", value: 43, change: 0, unit: "%", color: "#94A3B8", trend: "flat" },
];

const sectorData = [
  { sector: "Technology", growth: 14.2, color: "#2563EB", width: 90 },
  { sector: "Finance", growth: 8.7, color: "#00E5FF", width: 70 },
  { sector: "Life Sciences", growth: 11.3, color: "#22C55E", width: 80 },
  { sector: "Tourism", growth: 9.1, color: "#38BDF8", width: 72 },
  { sector: "Creative", growth: 6.4, color: "#A78BFA", width: 55 },
  { sector: "Construction", growth: 4.8, color: "#F59E0B", width: 44 },
];

// Simple sparkline component using SVG
function Sparkline({ color, positive }: { color: string; positive: boolean }) {
  const points = positive
    ? [30, 25, 28, 20, 22, 15, 18, 10, 12, 5]
    : [5, 8, 6, 14, 10, 16, 12, 20, 18, 24];

  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;

  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * 80;
    const y = 24 - ((p - min) / range) * 24;
    return `${x},${y}`;
  });

  return (
    <svg width="80" height="28" viewBox="0 0 80 28">
      <polyline
        points={coords.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
      />
      <circle
        cx={coords[coords.length - 1].split(",")[0]}
        cy={coords[coords.length - 1].split(",")[1]}
        r="2.5"
        fill={color}
      />
    </svg>
  );
}

function AnimatedValue({ value, prefix = "", unit = "" }: { value: number; prefix?: string; unit?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const dur = 1500;
    const start = Date.now();
    const timer = setInterval(() => {
      const p = Math.min((Date.now() - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value * 10) / 10);
      if (p === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}{value < 10 ? display.toFixed(1) : Math.floor(display)}{unit}
    </span>
  );
}

export default function BusinessIntelligence() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState<"overview" | "sectors" | "sentiment">("overview");

  return (
    <section id="intelligence" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      {/* Bloomberg-style terminal header accent */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.4), transparent)" }} />

      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="section-label">Business Intelligence</div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.2)" }}>
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-medium" style={{ color: "#22C55E" }}>Live Data</span>
              </div>
            </div>
            <h2 className="font-extrabold text-white tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}>
              Edinburgh Business{" "}
              <span style={{ background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Dashboard
              </span>
            </h2>
          </div>
          <div className="flex gap-2">
            {(["overview", "sectors", "sentiment"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all duration-200"
                style={{
                  background: activeTab === tab ? "rgba(37,99,235,0.2)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${activeTab === tab ? "rgba(37,99,235,0.4)" : "rgba(255,255,255,0.06)"}`,
                  color: activeTab === tab ? "#ffffff" : "#94A3B8",
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Terminal-style panel */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          {/* Terminal bar */}
          <div
            className="flex items-center gap-2 px-5 py-3 border-b"
            style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.06)" }}
          >
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: "#F43F5E" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#F59E0B" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "#22C55E" }} />
            </div>
            <div className="flex-1 flex items-center justify-center">
              <span className="text-xs font-mono" style={{ color: "#475569" }}>
                ECC_INTELLIGENCE_TERMINAL — Edinburgh Business Data Q2 2025
              </span>
            </div>
            <Activity size={14} style={{ color: "#2563EB" }} className="animate-pulse" />
          </div>

          <div className="p-6 lg:p-8">
            {/* Key Metrics grid */}
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                  {metrics.map((m, i) => (
                    <motion.div
                      key={m.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: i * 0.07 }}
                      className="p-5 rounded-xl transition-all duration-200 group cursor-default"
                      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.borderColor = `${m.color}30`;
                        el.style.background = "rgba(255,255,255,0.05)";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.borderColor = "rgba(255,255,255,0.06)";
                        el.style.background = "rgba(255,255,255,0.03)";
                      }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-xs font-medium" style={{ color: "#64748B" }}>{m.label}</span>
                        <Sparkline color={m.color} positive={m.trend === "up"} />
                      </div>
                      <div className="text-2xl font-extrabold text-white mb-1 font-mono">
                        <AnimatedValue value={m.value} prefix={m.prefix} unit={m.unit} />
                      </div>
                      <div className="flex items-center gap-1 text-xs">
                        {m.trend === "up" ? (
                          <TrendingUp size={12} style={{ color: "#22C55E" }} />
                        ) : m.trend === "down" ? (
                          <TrendingDown size={12} style={{ color: "#F43F5E" }} />
                        ) : (
                          <Minus size={12} style={{ color: "#94A3B8" }} />
                        )}
                        <span style={{ color: m.trend === "up" ? "#22C55E" : m.trend === "down" ? "#F43F5E" : "#94A3B8" }}>
                          {m.change > 0 ? "+" : ""}{m.change}{m.unit}
                        </span>
                        <span style={{ color: "#475569" }}>vs last quarter</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom row */}
                <div className="grid lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-2 p-5 rounded-xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <div className="flex items-center gap-2 mb-4">
                      <BarChart2 size={16} style={{ color: "#2563EB" }} />
                      <span className="text-sm font-semibold text-white">Sector Growth YoY (%)</span>
                    </div>
                    <div className="space-y-3">
                      {sectorData.map((s, i) => (
                        <motion.div
                          key={s.sector}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.4 + i * 0.07 }}
                        >
                          <div className="flex items-center justify-between text-sm mb-1.5">
                            <span style={{ color: "#94A3B8" }}>{s.sector}</span>
                            <span className="font-bold font-mono" style={{ color: s.color }}>+{s.growth}%</span>
                          </div>
                          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                            <motion.div
                              initial={{ width: 0 }}
                              animate={inView ? { width: `${s.width}%` } : {}}
                              transition={{ duration: 1, delay: 0.5 + i * 0.07, ease: "easeOut" }}
                              className="h-full rounded-full"
                              style={{ background: `linear-gradient(90deg, ${s.color}80, ${s.color})` }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 rounded-xl flex flex-col justify-between" style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.1), rgba(15,23,42,0.6))", border: "1px solid rgba(37,99,235,0.15)" }}>
                    <div>
                      <Globe size={18} className="mb-3" style={{ color: "#2563EB" }} />
                      <div className="text-sm font-semibold text-white mb-1">International Trade</div>
                      <div className="text-3xl font-extrabold text-white mb-1">£4.2B</div>
                      <div className="text-xs mb-4" style={{ color: "#64748B" }}>Edinburgh export value 2024</div>
                    </div>
                    <a href="#" className="text-sm font-semibold flex items-center gap-2" style={{ color: "#38BDF8" }}>
                      Full Report <ArrowRight size={13} />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "sectors" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
                <div className="grid md:grid-cols-2 gap-4">
                  {sectorData.map((s, i) => (
                    <div key={s.sector} className="p-5 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold text-white">{s.sector}</span>
                        <span className="font-bold text-lg font-mono" style={{ color: s.color }}>+{s.growth}%</span>
                      </div>
                      <div className="h-2 rounded-full overflow-hidden mb-3" style={{ background: "rgba(255,255,255,0.05)" }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${s.width}%` }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className="h-full rounded-full"
                          style={{ background: `linear-gradient(90deg, ${s.color}60, ${s.color})` }}
                        />
                      </div>
                      <div className="text-xs" style={{ color: "#475569" }}>Year-on-year growth · Edinburgh market</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "sentiment" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="space-y-4">
                <div className="text-center py-8">
                  <div className="text-7xl font-extrabold mb-2" style={{
                    background: "linear-gradient(135deg, #22C55E, #38BDF8)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  }}>68.4</div>
                  <div className="font-semibold text-white mb-1">Business Confidence Index</div>
                  <div className="text-sm" style={{ color: "#64748B" }}>Q2 2025 · Based on 340 member responses</div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Optimistic", value: "64%", color: "#22C55E" },
                    { label: "Neutral", value: "21%", color: "#94A3B8" },
                    { label: "Cautious", value: "15%", color: "#F59E0B" },
                  ].map((s) => (
                    <div key={s.label} className="p-4 rounded-xl text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                      <div className="text-2xl font-bold mb-1" style={{ color: s.color }}>{s.value}</div>
                      <div className="text-xs" style={{ color: "#64748B" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
