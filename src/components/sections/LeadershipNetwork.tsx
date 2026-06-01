"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Link, ArrowRight, X } from "lucide-react";

const leaders = [
  {
    name: "Liz McAreavey",
    role: "Chief Executive",
    org: "Edinburgh Chamber of Commerce",
    category: "Chamber Leadership",
    initials: "LM",
    color: "#2563EB",
    bio: "Liz has led Edinburgh Chamber since 2017, transforming it into Scotland's most influential business advocacy organisation and growing membership to over 1,000 businesses.",
    connections: 340,
    influence: "High",
  },
  {
    name: "Neil Amner",
    role: "President",
    org: "Edinburgh Chamber of Commerce",
    category: "Chamber Leadership",
    initials: "NA",
    color: "#38BDF8",
    bio: "Neil brings decades of Edinburgh business leadership to the Chamber presidency, championing sustainable growth and international trade development.",
    connections: 280,
    influence: "Very High",
  },
  {
    name: "Iain Duff",
    role: "Managing Director",
    org: "Nucleus Financial",
    category: "Finance",
    initials: "ID",
    color: "#00E5FF",
    bio: "Iain leads one of Edinburgh's fastest-growing fintech companies, a vocal advocate for Edinburgh's position as the UK's second financial centre.",
    connections: 220,
    influence: "High",
  },
  {
    name: "Sarah Boyd",
    role: "VP Engineering",
    org: "Skyscanner",
    category: "Technology",
    initials: "SB",
    color: "#22C55E",
    bio: "Sarah heads engineering at Edinburgh's most iconic tech scale-up, championing diversity in STEM and the development of Edinburgh's tech talent pipeline.",
    connections: 195,
    influence: "High",
  },
  {
    name: "Professor Peter Mathieson",
    role: "Principal & Vice-Chancellor",
    org: "University of Edinburgh",
    category: "Education",
    initials: "PM",
    color: "#A78BFA",
    bio: "Leading the world-top-30 University of Edinburgh, Professor Mathieson bridges academia and industry to develop Edinburgh's innovation ecosystem.",
    connections: 410,
    influence: "Very High",
  },
  {
    name: "Gordon Robertson",
    role: "Group CEO",
    org: "Robertson Group",
    category: "Construction",
    initials: "GR",
    color: "#F59E0B",
    bio: "Gordon leads Scotland's largest privately-owned construction and infrastructure business, a key driver of Edinburgh's built environment transformation.",
    connections: 175,
    influence: "High",
  },
  {
    name: "Nick Scott",
    role: "Managing Partner",
    org: "Brodies LLP",
    category: "Legal",
    initials: "NS",
    color: "#FB923C",
    bio: "Nick leads Scotland's largest independent law firm, deeply embedded in Edinburgh's corporate landscape and a prominent voice on business law reform.",
    connections: 260,
    influence: "Very High",
  },
  {
    name: "Amanda McMillan",
    role: "CEO",
    org: "Edinburgh Airport",
    category: "Transport",
    initials: "AM",
    color: "#34D399",
    bio: "Amanda oversees Scotland's busiest airport, driving international connectivity for Edinburgh businesses and championing the city's global ambitions.",
    connections: 230,
    influence: "High",
  },
];

const categories = ["All", "Chamber Leadership", "Finance", "Technology", "Education", "Legal", "Construction"];

export default function LeadershipNetwork() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLeader, setSelectedLeader] = useState<typeof leaders[0] | null>(null);

  const filtered = selectedCategory === "All" ? leaders : leaders.filter(l => l.category === selectedCategory);

  return (
    <section id="leadership" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 60% 50% at 30% 50%, rgba(37,99,235,0.05) 0%, transparent 70%)",
        }} />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="section-label mb-4">Leadership Network</div>
          <h2 className="font-extrabold text-white tracking-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}>
            The People{" "}
            <span style={{ background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Building Edinburgh
            </span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#94A3B8" }}>
            Edinburgh&apos;s most influential business leaders — connected through the Chamber network.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                background: selectedCategory === cat ? "#2563EB" : "rgba(255,255,255,0.05)",
                border: `1px solid ${selectedCategory === cat ? "#2563EB" : "rgba(255,255,255,0.08)"}`,
                color: selectedCategory === cat ? "#ffffff" : "#94A3B8",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Leader grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((leader, i) => (
            <motion.div
              key={leader.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group cursor-pointer"
              onClick={() => setSelectedLeader(leader)}
            >
              <div
                className="p-5 rounded-xl h-full transition-all duration-200"
                style={{
                  background: "rgba(15,23,42,0.6)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `${leader.color}30`;
                  el.style.background = "rgba(15,23,42,0.9)";
                  el.style.transform = "translateY(-3px)";
                  el.style.boxShadow = `0 12px 30px rgba(0,0,0,0.4), 0 0 15px ${leader.color}10`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.06)";
                  el.style.background = "rgba(15,23,42,0.6)";
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                {/* Avatar */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-extrabold flex-shrink-0 transition-all duration-200"
                    style={{
                      background: `linear-gradient(135deg, ${leader.color}30, ${leader.color}15)`,
                      border: `1px solid ${leader.color}30`,
                      color: leader.color,
                    }}
                  >
                    {leader.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-white text-sm leading-tight truncate">{leader.name}</div>
                    <div className="text-xs truncate" style={{ color: "#64748B" }}>{leader.category}</div>
                  </div>
                </div>

                <div className="text-sm font-semibold text-white mb-0.5 leading-snug">{leader.role}</div>
                <div className="text-xs mb-3" style={{ color: leader.color }}>{leader.org}</div>

                <div className="flex items-center justify-between">
                  <div className="text-xs" style={{ color: "#475569" }}>{leader.connections} connections</div>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: leader.influence === "Very High" ? "#22C55E" : "#F59E0B" }} />
                    <span className="text-xs" style={{ color: "#475569" }}>{leader.influence}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Leader modal */}
        <AnimatePresence>
          {selectedLeader && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6"
              style={{ background: "rgba(3,7,18,0.85)", backdropFilter: "blur(8px)" }}
              onClick={() => setSelectedLeader(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="relative w-full max-w-lg p-8 rounded-2xl"
                style={{
                  background: "rgba(15,23,42,0.98)",
                  border: `1px solid ${selectedLeader.color}30`,
                  boxShadow: `0 30px 60px rgba(0,0,0,0.6), 0 0 40px ${selectedLeader.color}10`,
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedLeader(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg transition-colors"
                  style={{ color: "#64748B", background: "rgba(255,255,255,0.05)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#fff")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#64748B")}
                >
                  <X size={16} />
                </button>

                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-extrabold flex-shrink-0"
                    style={{ background: `${selectedLeader.color}25`, color: selectedLeader.color, border: `1px solid ${selectedLeader.color}30` }}
                  >
                    {selectedLeader.initials}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{selectedLeader.name}</h3>
                    <div className="font-medium" style={{ color: selectedLeader.color }}>{selectedLeader.role}</div>
                    <div className="text-sm" style={{ color: "#64748B" }}>{selectedLeader.org}</div>
                  </div>
                </div>

                <p className="leading-relaxed mb-6" style={{ color: "#94A3B8" }}>{selectedLeader.bio}</p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="p-3 rounded-xl text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="text-2xl font-bold text-white">{selectedLeader.connections}</div>
                    <div className="text-xs" style={{ color: "#64748B" }}>Chamber Connections</div>
                  </div>
                  <div className="p-3 rounded-xl text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="text-2xl font-bold" style={{ color: selectedLeader.color }}>{selectedLeader.influence}</div>
                    <div className="text-xs" style={{ color: "#64748B" }}>Network Influence</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <a href="#" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-colors" style={{ background: "rgba(255,255,255,0.05)", color: "#94A3B8", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <Link size={15} /> Connect
                  </a>
                  <a href="#" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold" style={{ background: selectedLeader.color, color: "#ffffff" }}>
                    View Profile <ArrowRight size={14} />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <a href="#membership" className="btn-outline inline-flex items-center gap-2">
            Join The Network <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
