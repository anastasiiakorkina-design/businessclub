"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Clock, TrendingUp } from "lucide-react";

const featured = {
  category: "Cover Story",
  title: "Edinburgh's Decade of Transformation: How Scotland's Capital Became a Global Business Destination",
  excerpt: "From the rise of the tech corridor to the expansion of financial services and a booming life sciences sector, Edinburgh has quietly assembled one of Europe's most compelling business ecosystems. We speak to the leaders who built it.",
  author: "Sarah Mackenzie",
  authorRole: "Editor, Business Comment",
  readTime: "12 min read",
  date: "June 2025",
  issue: "Issue 47 · Summer 2025",
};

const articles = [
  {
    category: "Finance",
    title: "The Fintech Wave: Edinburgh's Answer to London",
    excerpt: "How Edinburgh-born financial technology companies are redefining the UK's fintech landscape from the north.",
    author: "James Robertson",
    readTime: "6 min",
    date: "June 2025",
    color: "#2563EB",
  },
  {
    category: "Leadership",
    title: "C-Suite Conversations: Building Culture in a Hybrid World",
    excerpt: "Five Edinburgh CEOs on the lessons learned — and mistakes made — in building their post-pandemic workplace culture.",
    author: "Claire Thomson",
    readTime: "8 min",
    date: "May 2025",
    color: "#00E5FF",
  },
  {
    category: "Policy",
    title: "What the Spring Budget Means for Edinburgh Business",
    excerpt: "Our policy team breaks down the key announcements and their direct implications for Chamber members.",
    author: "David Murray",
    readTime: "5 min",
    date: "May 2025",
    color: "#F59E0B",
  },
  {
    category: "International Trade",
    title: "The Middle East Opportunity: Edinburgh Businesses Eye Gulf Growth",
    excerpt: "Trade missions, bilateral agreements, and direct investment — how Edinburgh's business community is engaging with the Gulf states.",
    author: "Alison Grant",
    readTime: "7 min",
    date: "April 2025",
    color: "#22C55E",
  },
  {
    category: "Innovation",
    title: "AI in the Boardroom: Practical Applications for Scottish SMEs",
    excerpt: "Beyond the hype — how Edinburgh's mid-market businesses are deploying AI tools with measurable commercial returns.",
    author: "Rory Campbell",
    readTime: "9 min",
    date: "April 2025",
    color: "#A78BFA",
  },
];

export default function BusinessComment() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="media" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 50% 60% at 50% 50%, rgba(37,99,235,0.04) 0%, transparent 70%)",
        }} />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="section-label mb-4">Business Comment</div>
            <h2 className="font-extrabold text-white tracking-tight" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}>
              Edinburgh&apos;s{" "}
              <span style={{ background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Business Intelligence
              </span>{" "}
              Hub
            </h2>
          </div>
          <a href="#" className="btn-outline flex items-center gap-2 self-start">
            All Articles <ArrowRight size={15} />
          </a>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Featured cover story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3 group cursor-pointer"
          >
            <div
              className="h-full p-8 lg:p-10 rounded-2xl relative overflow-hidden transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, rgba(37,99,235,0.12) 0%, rgba(15,23,42,0.9) 60%, rgba(3,7,18,0.9) 100%)",
                border: "1px solid rgba(37,99,235,0.2)",
                minHeight: 400,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(37,99,235,0.4)";
                el.style.boxShadow = "0 20px 50px rgba(0,0,0,0.5), 0 0 40px rgba(37,99,235,0.1)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "rgba(37,99,235,0.2)";
                el.style.boxShadow = "none";
              }}
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #2563EB80, transparent)" }} />

              {/* Magazine-style layout */}
              <div className="flex items-center gap-3 mb-6">
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider"
                  style={{ background: "rgba(37,99,235,0.2)", color: "#38BDF8", border: "1px solid rgba(37,99,235,0.3)" }}
                >
                  {featured.category}
                </span>
                <span className="text-xs" style={{ color: "#475569" }}>{featured.issue}</span>
              </div>

              <h3
                className="font-extrabold text-white leading-tight mb-5"
                style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)", letterSpacing: "-0.02em" }}
              >
                {featured.title}
              </h3>

              <p className="text-base leading-relaxed mb-8" style={{ color: "#94A3B8" }}>
                {featured.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: "rgba(37,99,235,0.3)", color: "#38BDF8" }}
                  >
                    {featured.author.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{featured.author}</div>
                    <div className="text-xs" style={{ color: "#475569" }}>{featured.authorRole}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: "#475569" }}>
                    <Clock size={12} />
                    {featured.readTime}
                  </div>
                  <a
                    href="#"
                    className="flex items-center gap-1.5 text-sm font-semibold transition-colors"
                    style={{ color: "#38BDF8" }}
                  >
                    Read <ArrowRight size={13} />
                  </a>
                </div>
              </div>

              {/* Decorative quote mark */}
              <div
                className="absolute bottom-6 right-8 text-[120px] font-serif leading-none opacity-5 select-none pointer-events-none"
                style={{ color: "#2563EB" }}
              >
                &ldquo;
              </div>
            </div>
          </motion.div>

          {/* Article list */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {articles.map((article, i) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                className="group cursor-pointer p-5 rounded-xl transition-all duration-200"
                style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(255,255,255,0.06)" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `${article.color}25`;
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
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold" style={{ color: article.color }}>{article.category}</span>
                  <span className="text-xs" style={{ color: "#334155" }}>·</span>
                  <span className="text-xs" style={{ color: "#475569" }}>{article.date}</span>
                </div>
                <h4 className="text-sm font-bold text-white mb-1.5 leading-snug group-hover:text-blue-300 transition-colors">
                  {article.title}
                </h4>
                <p className="text-xs leading-relaxed mb-3" style={{ color: "#64748B" }}>
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "#475569" }}>
                    {article.author} · {article.readTime} read
                  </span>
                  <TrendingUp size={12} style={{ color: article.color }} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
