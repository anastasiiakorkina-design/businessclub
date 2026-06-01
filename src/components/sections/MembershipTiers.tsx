"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, ArrowRight, Zap, Building2, Star } from "lucide-react";

const tiers = [
  {
    id: "member",
    name: "Member",
    icon: Zap,
    price: "£395",
    period: "per year",
    description: "Everything a growing Edinburgh business needs to connect, influence, and grow.",
    color: "#38BDF8",
    popular: false,
    features: [
      "Full Chamber membership status",
      "Access to 100+ annual events",
      "Member directory listing",
      "Business Comment magazine",
      "Monthly policy briefings",
      "Networking breakfasts & lunches",
      "Training programme access",
      "International trade guidance",
      "Online member portal",
      "PR & media opportunities",
    ],
  },
  {
    id: "corporate",
    name: "Corporate",
    icon: Building2,
    price: "£1,495",
    period: "per year",
    description: "For established Edinburgh businesses seeking maximum influence, visibility, and leadership positioning.",
    color: "#2563EB",
    popular: true,
    features: [
      "Everything in Member, plus:",
      "5 named staff memberships",
      "Priority event access & reservations",
      "Executive roundtable invitations",
      "Featured in business directory",
      "Policy consultation participation",
      "Thought leadership opportunities",
      "Chamber report contributions",
      "Brand visibility in publications",
      "Dedicated account manager",
      "Board meeting observer rights",
      "Economic briefing access",
    ],
  },
  {
    id: "partner",
    name: "Partner",
    icon: Star,
    price: "Bespoke",
    period: "partnership",
    description: "Strategic partnerships for organisations committed to shaping Edinburgh's long-term economic vision.",
    color: "#F59E0B",
    popular: false,
    features: [
      "Everything in Corporate, plus:",
      "Unlimited staff memberships",
      "Co-branded event opportunities",
      "Summit headline sponsorship",
      "Board-level engagement",
      "Policy co-authoring rights",
      "Annual business awards presence",
      "CEO-level advisory circle",
      "Custom activation packages",
      "International trade partnership",
      "Direct government access",
      "Custom reporting & analytics",
    ],
  },
];

const comparisonFeatures = [
  { label: "Annual Events Access", values: ["100+", "100+ Priority", "All + Sponsored"] },
  { label: "Staff Memberships", values: ["1", "5", "Unlimited"] },
  { label: "Policy Influence", values: ["Briefings", "Participation", "Co-authoring"] },
  { label: "Brand Visibility", values: ["Directory", "Featured", "Premium + Branded"] },
  { label: "Executive Access", values: ["Standard", "Roundtables", "Board Level"] },
  { label: "Account Support", values: ["Self-serve", "Dedicated", "Strategic Partner"] },
];

export default function MembershipTiers() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [showComparison, setShowComparison] = useState(false);

  return (
    <section id="membership" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(37,99,235,0.07) 0%, transparent 70%)",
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
          <div className="section-label mb-4">Membership</div>
          <h2 className="font-extrabold text-white tracking-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}>
            Your Seat at Edinburgh&apos;s{" "}
            <span style={{ background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Business Table
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#94A3B8" }}>
            Choose the membership that matches your ambition. Every tier unlocks access to
            Scotland&apos;s most influential business network.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative ${tier.popular ? "md:-mt-4 md:mb-0" : ""}`}
            >
              {tier.popular && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 px-4 py-1 rounded-full text-xs font-bold whitespace-nowrap"
                  style={{ background: "#2563EB", color: "#ffffff", boxShadow: "0 0 20px rgba(37,99,235,0.5)" }}
                >
                  Most Popular
                </div>
              )}

              <div
                className="h-full p-7 rounded-2xl flex flex-col relative overflow-hidden transition-all duration-300"
                style={{
                  background: tier.popular
                    ? "linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(15,23,42,0.95) 100%)"
                    : "rgba(15,23,42,0.6)",
                  border: `1px solid ${tier.popular ? "rgba(37,99,235,0.4)" : "rgba(255,255,255,0.06)"}`,
                  boxShadow: tier.popular ? "0 20px 60px rgba(37,99,235,0.15)" : "none",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translateY(-4px)";
                  if (!tier.popular) {
                    el.style.borderColor = `${tier.color}30`;
                    el.style.boxShadow = `0 20px 40px rgba(0,0,0,0.4), 0 0 20px ${tier.color}10`;
                  }
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "translateY(0)";
                  if (!tier.popular) {
                    el.style.borderColor = "rgba(255,255,255,0.06)";
                    el.style.boxShadow = "none";
                  }
                }}
              >
                {/* Top highlight */}
                <div className="absolute top-0 left-0 right-0 h-px" style={{
                  background: `linear-gradient(90deg, transparent, ${tier.color}80, transparent)`
                }} />

                {/* Icon + name */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${tier.color}20`, border: `1px solid ${tier.color}30`, color: tier.color }}>
                    <tier.icon size={18} />
                  </div>
                  <span className="text-lg font-bold text-white">{tier.name}</span>
                </div>

                {/* Price */}
                <div className="mb-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-white tracking-tight">{tier.price}</span>
                    {tier.price !== "Bespoke" && (
                      <span className="text-sm" style={{ color: "#64748B" }}>{tier.period}</span>
                    )}
                  </div>
                  {tier.price === "Bespoke" && (
                    <span className="text-sm" style={{ color: "#64748B" }}>Custom {tier.period} package</span>
                  )}
                </div>

                <p className="text-sm leading-relaxed mb-6" style={{ color: "#94A3B8" }}>{tier.description}</p>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold mb-6 transition-all duration-200 ${tier.popular ? "btn-primary" : "btn-outline"}`}
                  style={tier.popular ? {} : { borderColor: `${tier.color}40`, color: tier.color }}
                  onMouseEnter={(e) => {
                    if (!tier.popular) (e.currentTarget as HTMLElement).style.background = `${tier.color}10`;
                  }}
                  onMouseLeave={(e) => {
                    if (!tier.popular) (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {tier.price === "Bespoke" ? "Discuss Partnership" : "Get Started"}
                  <ArrowRight size={14} />
                </a>

                {/* Features */}
                <div className="flex-1 space-y-2.5">
                  {tier.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5">
                      <Check size={14} className="mt-0.5 flex-shrink-0" style={{ color: tier.color }} />
                      <span className="text-sm" style={{ color: feature.includes("plus:") ? "#94A3B8" : "#cbd5e1", fontStyle: feature.includes("plus:") ? "italic" : "normal" }}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mb-8"
        >
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="text-sm font-medium transition-colors"
            style={{ color: "#94A3B8" }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#fff")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#94A3B8")}
          >
            {showComparison ? "Hide" : "Show"} full comparison table ↓
          </button>
        </motion.div>

        {/* Comparison table */}
        {showComparison && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <th className="text-left p-4" style={{ color: "#64748B" }}>Feature</th>
                  {tiers.map((t) => (
                    <th key={t.id} className="p-4 text-center" style={{ color: t.color }}>{t.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, i) => (
                  <tr key={row.label} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <td className="p-4" style={{ color: "#94A3B8" }}>{row.label}</td>
                    {row.values.map((v, j) => (
                      <td key={j} className="p-4 text-center font-medium text-white">{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </div>
    </section>
  );
}
