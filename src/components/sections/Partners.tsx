"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const partnerCategories = [
  {
    label: "Universities",
    color: "#A78BFA",
    partners: [
      { name: "University of Edinburgh", abbr: "UoE" },
      { name: "Heriot-Watt University", abbr: "HWU" },
      { name: "Edinburgh Napier", abbr: "ENU" },
      { name: "Queen Margaret University", abbr: "QMU" },
    ],
  },
  {
    label: "Government",
    color: "#2563EB",
    partners: [
      { name: "City of Edinburgh Council", abbr: "CEC" },
      { name: "Scottish Government", abbr: "SG" },
      { name: "Scottish Enterprise", abbr: "SE" },
      { name: "Invest Edinburgh", abbr: "IE" },
    ],
  },
  {
    label: "Corporate",
    color: "#38BDF8",
    partners: [
      { name: "Standard Life Aberdeen", abbr: "SLA" },
      { name: "Baillie Gifford", abbr: "BG" },
      { name: "Lloyds Banking Group", abbr: "LBG" },
      { name: "SSE plc", abbr: "SSE" },
    ],
  },
  {
    label: "Innovation",
    color: "#22C55E",
    partners: [
      { name: "Codebase", abbr: "CB" },
      { name: "Edinburgh Futures Institute", abbr: "EFI" },
      { name: "The Data Lab", abbr: "TDL" },
      { name: "BioCity Scotland", abbr: "BCS" },
    ],
  },
];

// Marquee row data — all partners flat
const allPartners = [
  "Standard Life", "Baillie Gifford", "Skyscanner", "University of Edinburgh",
  "SSE", "Lloyds Banking", "Heriot-Watt", "FreeAgent", "Brodies LLP",
  "Edinburgh Airport", "Scottish Enterprise", "Robertson Group", "Nucleus Financial",
  "Codebase", "The Data Lab", "Visit Edinburgh", "RBS Group", "Diageo",
  "Pinsent Masons", "CBRE Scotland", "BT Scotland", "Shepherd+Wedderburn",
];

export default function Partners() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const doubled = [...allPartners, ...allPartners];

  return (
    <section id="partners" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(37,99,235,0.04) 0%, transparent 70%)",
        }} />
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
          <div className="section-label mb-4">Partners & Ecosystem</div>
          <h2 className="font-extrabold text-white tracking-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}>
            Edinburgh&apos;s{" "}
            <span style={{ background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Entire Ecosystem
            </span>{" "}
            — Connected
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#94A3B8" }}>
            Universities, government, corporations, and innovation hubs — all aligned through the Chamber.
          </p>
        </motion.div>

        {/* Category grids */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {partnerCategories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              className="p-6 rounded-2xl"
              style={{
                background: "rgba(15,23,42,0.6)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-5"
                style={{ background: `${cat.color}18`, color: cat.color, border: `1px solid ${cat.color}25` }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: cat.color }} />
                {cat.label}
              </div>

              <div className="space-y-3">
                {cat.partners.map((partner) => (
                  <div
                    key={partner.name}
                    className="flex items-center gap-3 group cursor-pointer"
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all duration-200"
                      style={{
                        background: `${cat.color}15`,
                        border: `1px solid ${cat.color}20`,
                        color: cat.color,
                      }}
                    >
                      {partner.abbr}
                    </div>
                    <span
                      className="text-sm font-medium transition-colors duration-200"
                      style={{ color: "#94A3B8" }}
                      onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#fff")}
                      onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#94A3B8")}
                    >
                      {partner.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="relative overflow-hidden"
        >
          {/* Fades */}
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(90deg, #030712, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(-90deg, #030712, transparent)" }} />

          <div className="flex" style={{ animation: "marquee 40s linear infinite" }}>
            {doubled.map((name, i) => (
              <div
                key={i}
                className="flex-shrink-0 flex items-center mx-4 px-5 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  color: "#64748B",
                }}
              >
                {name}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
