"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FileText, ArrowRight, ExternalLink, TrendingUp, Users, Building } from "lucide-react";

const campaigns = [
  {
    title: "City Region Deal — Phase II",
    status: "Active",
    statusColor: "#22C55E",
    description: "Lobbying for £1.3B investment in Edinburgh & South East Scotland for infrastructure, innovation, and skills.",
    progress: 72,
    partners: ["Scottish Government", "City of Edinburgh Council", "UK Government"],
    impact: "£1.3B",
    impactLabel: "Investment Target",
    category: "Infrastructure",
  },
  {
    title: "Net Zero Business Transition Fund",
    status: "Active",
    statusColor: "#22C55E",
    description: "Advocating for dedicated government funding to support Edinburgh businesses transitioning to net zero operations.",
    progress: 55,
    partners: ["Scottish Enterprise", "Zero Waste Scotland", "SSE"],
    impact: "£200M",
    impactLabel: "Funding Sought",
    category: "Sustainability",
  },
  {
    title: "Edinburgh Tech Corridor",
    status: "Progressing",
    statusColor: "#F59E0B",
    description: "Establishing Edinburgh as a recognised global tech hub with tax incentives, talent pipelines, and innovation zones.",
    progress: 40,
    partners: ["University of Edinburgh", "Scottish Enterprise", "Tech Nation"],
    impact: "10,000",
    impactLabel: "Tech Jobs Target",
    category: "Technology",
  },
  {
    title: "International Trade Pathways",
    status: "Active",
    statusColor: "#22C55E",
    description: "Post-Brexit trade facilitation, reducing barriers for Edinburgh SMEs accessing European and global markets.",
    progress: 68,
    partners: ["Department for Business & Trade", "Scottish Development International"],
    impact: "45+",
    impactLabel: "Markets Supported",
    category: "Trade",
  },
];

const reports = [
  {
    title: "Edinburgh Economic Outlook 2025",
    type: "Annual Report",
    date: "March 2025",
    pages: 84,
    downloads: "3,200+",
    color: "#2563EB",
  },
  {
    title: "SME Confidence Index Q1 2025",
    type: "Quarterly Survey",
    date: "April 2025",
    pages: 32,
    downloads: "1,800+",
    color: "#00E5FF",
  },
  {
    title: "Edinburgh Skills Gap Report",
    type: "Policy Brief",
    date: "February 2025",
    pages: 48,
    downloads: "2,400+",
    color: "#38BDF8",
  },
];

export default function PolicyInfluence() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCampaign, setActiveCampaign] = useState(0);

  const campaign = campaigns[activeCampaign];

  return (
    <section id="policy" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(37,99,235,0.06) 0%, transparent 70%)",
        }} />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="section-label mb-4">Policy & Influence</div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-extrabold text-white tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em", maxWidth: 600 }}>
              Shaping Edinburgh&apos;s{" "}
              <span style={{ background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Economic Future
              </span>
            </h2>
            <p className="text-lg max-w-md" style={{ color: "#94A3B8" }}>
              We don&apos;t just represent business. We drive the decisions that define Edinburgh&apos;s growth.
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Campaigns — left 2 cols */}
          <div className="lg:col-span-2 space-y-4">
            {/* Campaign tabs */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {campaigns.map((c, i) => (
                <motion.button
                  key={c.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setActiveCampaign(i)}
                  className="text-left p-4 rounded-xl transition-all duration-200"
                  style={{
                    background: activeCampaign === i ? "rgba(37,99,235,0.15)" : "rgba(15,23,42,0.6)",
                    border: `1px solid ${activeCampaign === i ? "rgba(37,99,235,0.4)" : "rgba(255,255,255,0.06)"}`,
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: `${c.statusColor}20`, color: c.statusColor }}>
                      {c.status}
                    </span>
                    <span className="text-xs" style={{ color: "#475569" }}>{c.category}</span>
                  </div>
                  <div className="text-sm font-semibold text-white leading-snug">{c.title}</div>
                </motion.button>
              ))}
            </div>

            {/* Campaign detail */}
            <motion.div
              key={activeCampaign}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="p-8 rounded-2xl relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(37,99,235,0.1) 0%, rgba(15,23,42,0.8) 100%)",
                border: "1px solid rgba(37,99,235,0.2)",
              }}
            >
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #2563EB60, transparent)" }} />

              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="text-xl font-bold text-white">{campaign.title}</h3>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full flex-shrink-0" style={{ background: `${campaign.statusColor}20`, color: campaign.statusColor }}>
                  ● {campaign.status}
                </span>
              </div>

              <p className="leading-relaxed mb-6" style={{ color: "#94A3B8" }}>{campaign.description}</p>

              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span style={{ color: "#64748B" }}>Campaign Progress</span>
                  <span className="font-bold text-white">{campaign.progress}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${campaign.progress}%` } : {}}
                    transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: "linear-gradient(90deg, #2563EB, #00E5FF)" }}
                  />
                </div>
              </div>

              {/* Impact + Partners */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="text-3xl font-extrabold text-white mb-1">{campaign.impact}</div>
                  <div className="text-xs" style={{ color: "#64748B" }}>{campaign.impactLabel}</div>
                </div>
                <div className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <Users size={14} style={{ color: "#38BDF8" }} />
                    <span className="text-xs font-semibold" style={{ color: "#64748B" }}>Key Partners</span>
                  </div>
                  {campaign.partners.slice(0, 2).map((p) => (
                    <div key={p} className="text-xs text-white mb-1">{p}</div>
                  ))}
                  {campaign.partners.length > 2 && (
                    <div className="text-xs" style={{ color: "#475569" }}>+{campaign.partners.length - 2} more</div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Reports — right col */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-white">Research & Reports</h3>
              <a href="#" className="text-sm flex items-center gap-1" style={{ color: "#2563EB" }}>
                All Reports <ArrowRight size={13} />
              </a>
            </div>

            {reports.map((report, i) => (
              <motion.div
                key={report.title}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="group p-5 rounded-xl cursor-pointer transition-all duration-200"
                style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(255,255,255,0.06)" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `${report.color}30`;
                  el.style.background = "rgba(15,23,42,0.9)";
                  el.style.transform = "translateX(4px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.06)";
                  el.style.background = "rgba(15,23,42,0.6)";
                  el.style.transform = "translateX(0)";
                }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${report.color}20`, color: report.color }}>
                    <FileText size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-white leading-snug mb-1">{report.title}</div>
                    <div className="text-xs mb-2" style={{ color: "#475569" }}>{report.type} · {report.date}</div>
                    <div className="flex items-center gap-3 text-xs" style={{ color: "#64748B" }}>
                      <span>{report.pages} pages</span>
                      <span>·</span>
                      <span>{report.downloads} downloads</span>
                    </div>
                  </div>
                  <ExternalLink size={14} className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: report.color }} />
                </div>
              </motion.div>
            ))}

            {/* Government engagement stat */}
            <div
              className="p-5 rounded-xl mt-4"
              style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.1) 0%, rgba(15,23,42,0.6) 100%)", border: "1px solid rgba(37,99,235,0.15)" }}
            >
              <Building size={18} className="mb-3" style={{ color: "#2563EB" }} />
              <div className="text-2xl font-extrabold text-white mb-1">24</div>
              <div className="text-sm font-semibold text-white mb-1">Government Engagements</div>
              <div className="text-xs" style={{ color: "#64748B" }}>Parliamentary appearances, ministerial meetings, and council consultations in the last 12 months.</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
