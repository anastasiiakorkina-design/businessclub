"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Users, Calendar, Briefcase } from "lucide-react";

interface StatItem {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  color: string;
}

const stats: StatItem[] = [
  {
    value: 1000,
    suffix: "+",
    label: "Member Organisations",
    sublabel: "Across every sector of Edinburgh's economy",
    icon: <Briefcase size={20} />,
    color: "#2563EB",
  },
  {
    value: 120,
    suffix: "K+",
    label: "Employees Represented",
    sublabel: "The workforce shaping Scotland's capital",
    icon: <Users size={20} />,
    color: "#00E5FF",
  },
  {
    value: 100,
    suffix: "+",
    label: "Annual Events",
    sublabel: "Summits, roundtables, and networking sessions",
    icon: <Calendar size={20} />,
    color: "#38BDF8",
  },
  {
    value: 2.3,
    suffix: "B",
    prefix: "£",
    label: "Economic Influence",
    sublabel: "Combined member turnover across Edinburgh",
    icon: <TrendingUp size={20} />,
    color: "#22C55E",
  },
];

function AnimatedCounter({ value, suffix, prefix = "" }: { value: number; suffix: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value * 10) / 10);
      if (progress === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <div ref={ref} className="font-extrabold tracking-tight" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", letterSpacing: "-0.03em" }}>
      <span style={{
        background: "linear-gradient(135deg, #ffffff 0%, #38BDF8 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}>
        {prefix}{value < 10 ? count.toFixed(1) : Math.floor(count)}{suffix}
      </span>
    </div>
  );
}

export default function ImpactNumbers() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="impact" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      {/* Background */}
      <div className="absolute inset-0">
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(37,99,235,0.07) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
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
          className="text-center mb-20"
        >
          <div className="section-label mb-4">Impact In Numbers</div>
          <h2
            className="font-extrabold text-white mb-4 tracking-tight"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}
          >
            The Scale of Edinburgh&apos;s{" "}
            <span style={{
              background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Business Community
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#94A3B8" }}>
            Representing the full spectrum of Edinburgh&apos;s economy — from ambitious startups to
            Scotland&apos;s largest corporations.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative group"
            >
              <div
                className="relative p-8 rounded-2xl overflow-hidden transition-all duration-300 group-hover:-translate-y-1"
                style={{
                  background: "rgba(15, 23, 42, 0.6)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  backdropFilter: "blur(12px)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = `${stat.color}40`;
                  el.style.boxShadow = `0 20px 40px rgba(0,0,0,0.4), 0 0 30px ${stat.color}15`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(255,255,255,0.06)";
                  el.style.boxShadow = "none";
                }}
              >
                {/* Top glow line */}
                <div
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${stat.color}60, transparent)`,
                  }}
                />

                {/* Icon */}
                <div
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl mb-6"
                  style={{
                    background: `${stat.color}18`,
                    border: `1px solid ${stat.color}30`,
                    color: stat.color,
                  }}
                >
                  {stat.icon}
                </div>

                {/* Counter */}
                <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />

                {/* Label */}
                <div className="font-semibold text-white mt-2 mb-2">{stat.label}</div>
                <div className="text-sm leading-relaxed" style={{ color: "#64748B" }}>
                  {stat.sublabel}
                </div>

                {/* Background decoration */}
                <div
                  className="absolute bottom-0 right-0 w-32 h-32 rounded-full opacity-5 transform translate-x-8 translate-y-8"
                  style={{ background: stat.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            background: "linear-gradient(135deg, rgba(37,99,235,0.1) 0%, rgba(0,229,255,0.05) 100%)",
            border: "1px solid rgba(37,99,235,0.2)",
          }}
        >
          <div>
            <div className="font-bold text-white text-xl mb-1">
              Join Scotland&apos;s Most Influential Business Network
            </div>
            <div style={{ color: "#94A3B8" }}>
              Established in 1786. Building Edinburgh&apos;s future since day one.
            </div>
          </div>
          <a
            href="#membership"
            className="btn-primary whitespace-nowrap"
            style={{ padding: "0.875rem 2rem" }}
          >
            Explore Membership
          </a>
        </motion.div>
      </div>
    </section>
  );
}
