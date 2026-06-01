"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Globe, Users, Eye, Shield, TrendingUp, Star, BookOpen, Plane, ArrowRight
} from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Policy Influence",
    description: "Shape Edinburgh's economic policy. Your voice reaches Scottish Parliament, Westminster, and City of Edinburgh Council.",
    stat: "50+ Policy Wins",
    color: "#2563EB",
    size: "large",
  },
  {
    icon: Users,
    title: "Elite Networking",
    description: "Access exclusive executive events, roundtables, and breakfasts with Edinburgh's business leaders.",
    stat: "1,000+ Connections",
    color: "#00E5FF",
    size: "normal",
  },
  {
    icon: Eye,
    title: "Maximum Visibility",
    description: "Feature in our digital platforms, media, and events reaching 120,000+ professionals.",
    stat: "2M+ Annual Reach",
    color: "#38BDF8",
    size: "normal",
  },
  {
    icon: TrendingUp,
    title: "Business Growth",
    description: "Access to procurement opportunities, referral networks, and growth programmes built exclusively for members.",
    stat: "£50M+ Opportunities",
    color: "#22C55E",
    size: "normal",
  },
  {
    icon: Star,
    title: "Thought Leadership",
    description: "Speak at events, contribute to reports, and position your business as an industry authority.",
    stat: "100+ Stages",
    color: "#F59E0B",
    size: "normal",
  },
  {
    icon: BookOpen,
    title: "Training & Development",
    description: "World-class leadership programmes, skills training, and executive education tailored for Scottish business.",
    stat: "200+ Programmes",
    color: "#A78BFA",
    size: "normal",
  },
  {
    icon: Plane,
    title: "International Trade",
    description: "Expert guidance on global trade, export markets, and international partnerships through our global network.",
    stat: "45+ Countries",
    color: "#FB923C",
    size: "normal",
  },
  {
    icon: Globe,
    title: "Global Connections",
    description: "Linked to a worldwide chamber network, opening doors to international markets and partnerships.",
    stat: "World Network",
    color: "#34D399",
    size: "normal",
  },
];

export default function WhyJoin() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why-join" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "radial-gradient(ellipse 50% 60% at 20% 50%, rgba(37,99,235,0.06) 0%, transparent 70%)",
        }} />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="section-label mb-4">Why Join</div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2
              className="font-extrabold text-white tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em", maxWidth: 600 }}
            >
              Everything Your Business{" "}
              <span style={{
                background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Needs to Grow
              </span>
            </h2>
            <a href="#membership" className="btn-outline flex items-center gap-2 whitespace-nowrap self-start lg:self-auto">
              View All Benefits <ArrowRight size={15} />
            </a>
          </div>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Large card - takes 2 columns and 2 rows */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 lg:row-span-2 relative group cursor-default"
          >
            <div
              className="h-full min-h-[300px] p-8 lg:p-10 rounded-2xl overflow-hidden relative transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(15,23,42,0.8) 100%)",
                border: "1px solid rgba(37,99,235,0.2)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(37,99,235,0.4)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 50px rgba(0,0,0,0.5), 0 0 40px rgba(37,99,235,0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(37,99,235,0.2)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Top gradient line */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{
                background: "linear-gradient(90deg, transparent, #2563EB, transparent)"
              }} />

              <div
                className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-8"
                style={{ background: "rgba(37,99,235,0.2)", border: "1px solid rgba(37,99,235,0.4)", color: "#2563EB" }}
              >
                <Shield size={26} />
              </div>

              <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
                Policy<br />Influence
              </h3>
              <p className="text-lg leading-relaxed mb-8" style={{ color: "#94A3B8" }}>
                Shape the decisions that define Edinburgh&apos;s economic future. Your membership
                gives you a seat at the table with Scottish Parliament, Westminster, and
                Edinburgh City Council.
              </p>

              <div className="flex items-center gap-4">
                <div
                  className="px-4 py-2 rounded-xl text-sm font-bold"
                  style={{ background: "rgba(37,99,235,0.2)", border: "1px solid rgba(37,99,235,0.3)", color: "#38BDF8" }}
                >
                  50+ Policy Wins
                </div>
                <div className="text-sm" style={{ color: "#475569" }}>in the last 5 years</div>
              </div>

              {/* Background decoration */}
              <div
                className="absolute bottom-0 right-0 w-64 h-64 opacity-10"
                style={{
                  background: "radial-gradient(circle, #2563EB 0%, transparent 70%)",
                  transform: "translate(30%, 30%)",
                }}
              />
            </div>
          </motion.div>

          {/* Regular cards */}
          {benefits.slice(1).map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: (i + 1) * 0.07 }}
              className="relative group cursor-default"
            >
              <div
                className="h-full min-h-[180px] p-6 rounded-2xl overflow-hidden relative transition-all duration-300"
                style={{
                  background: "rgba(15,23,42,0.6)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `${benefit.color}30`;
                  el.style.background = `rgba(15,23,42,0.8)`;
                  el.style.transform = "translateY(-2px)";
                  el.style.boxShadow = `0 12px 30px rgba(0,0,0,0.4), 0 0 20px ${benefit.color}10`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.06)";
                  el.style.background = "rgba(15,23,42,0.6)";
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                <div
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl mb-4"
                  style={{ background: `${benefit.color}18`, border: `1px solid ${benefit.color}25`, color: benefit.color }}
                >
                  <benefit.icon size={18} />
                </div>

                <h3 className="font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#64748B" }}>
                  {benefit.description}
                </p>

                <div
                  className="text-xs font-semibold px-2.5 py-1 rounded-full inline-block"
                  style={{ background: `${benefit.color}15`, color: benefit.color }}
                >
                  {benefit.stat}
                </div>

                {/* Corner decoration */}
                <div
                  className="absolute bottom-0 right-0 w-20 h-20 rounded-full opacity-5"
                  style={{
                    background: benefit.color,
                    transform: "translate(30%, 30%)",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
