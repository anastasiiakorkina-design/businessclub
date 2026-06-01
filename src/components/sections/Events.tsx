"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Users, Clock } from "lucide-react";

const categories = ["All", "Summit", "Networking", "Awards", "Breakfast", "Roundtable", "Training"];

const events = [
  {
    id: 1,
    title: "Edinburgh Business Summit 2025",
    category: "Summit",
    date: "12 June 2025",
    time: "09:00 – 17:00",
    venue: "Edinburgh International Conference Centre",
    attendees: 600,
    description: "Scotland's premier business gathering. A full day of keynotes, panels, and networking with Edinburgh's most influential leaders.",
    featured: true,
    color: "#2563EB",
    tag: "Flagship Event",
  },
  {
    id: 2,
    title: "Executive Breakfast: Future of Finance",
    category: "Breakfast",
    date: "19 June 2025",
    time: "07:30 – 09:30",
    venue: "The Scotsman Hotel, Edinburgh",
    attendees: 45,
    description: "An intimate breakfast discussion with Edinburgh's leading finance executives on the future of the sector.",
    featured: false,
    color: "#00E5FF",
    tag: "Members Only",
  },
  {
    id: 3,
    title: "Edinburgh Business Awards 2025",
    category: "Awards",
    date: "04 July 2025",
    time: "18:30 – 23:00",
    venue: "The Assembly Rooms, Edinburgh",
    attendees: 400,
    description: "Celebrating the businesses and individuals driving Edinburgh's economic success. Scotland's most prestigious business awards evening.",
    featured: true,
    color: "#F59E0B",
    tag: "Annual Awards",
  },
  {
    id: 4,
    title: "Tech & Innovation Roundtable",
    category: "Roundtable",
    date: "26 June 2025",
    time: "12:00 – 14:00",
    venue: "Codebase, Edinburgh",
    attendees: 25,
    description: "A closed-door roundtable for Edinburgh's tech leaders to share challenges, opportunities, and shape the sector's policy agenda.",
    featured: false,
    color: "#38BDF8",
    tag: "Invite Only",
  },
  {
    id: 5,
    title: "International Trade Masterclass",
    category: "Training",
    date: "03 July 2025",
    time: "09:00 – 16:00",
    venue: "Chamber HQ, Edinburgh",
    attendees: 30,
    description: "Expert-led training on export markets, international contracts, and global growth strategies for ambitious Edinburgh businesses.",
    featured: false,
    color: "#22C55E",
    tag: "Training",
  },
  {
    id: 6,
    title: "New Member Networking Evening",
    category: "Networking",
    date: "10 July 2025",
    time: "18:00 – 20:30",
    venue: "Tigerlily, Edinburgh",
    attendees: 150,
    description: "The perfect first step for new members. Meet fellow Edinburgh businesses in a relaxed, high-quality setting.",
    featured: false,
    color: "#A78BFA",
    tag: "Open to All",
  },
];

export default function Events() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? events
    : events.filter((e) => e.category === activeCategory);

  return (
    <section id="events" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 60% 50% at 80% 30%, rgba(37,99,235,0.06) 0%, transparent 70%)",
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
            <div className="section-label mb-4">Events Calendar</div>
            <h2
              className="font-extrabold text-white tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}
            >
              Where Business{" "}
              <span style={{
                background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Happens
              </span>
            </h2>
          </div>
          <a href="#" className="btn-outline flex items-center gap-2 self-start">
            Full Calendar <Calendar size={15} />
          </a>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                background: activeCategory === cat ? "#2563EB" : "rgba(255,255,255,0.05)",
                border: `1px solid ${activeCategory === cat ? "#2563EB" : "rgba(255,255,255,0.08)"}`,
                color: activeCategory === cat ? "#ffffff" : "#94A3B8",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Events grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative group cursor-pointer ${event.featured ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <div
                className="h-full p-6 rounded-2xl overflow-hidden transition-all duration-300"
                style={{
                  background: event.featured
                    ? `linear-gradient(135deg, ${event.color}12 0%, rgba(15,23,42,0.8) 100%)`
                    : "rgba(15,23,42,0.6)",
                  border: `1px solid ${event.featured ? event.color + "25" : "rgba(255,255,255,0.06)"}`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `${event.color}40`;
                  el.style.transform = "translateY(-2px)";
                  el.style.boxShadow = `0 16px 40px rgba(0,0,0,0.4), 0 0 20px ${event.color}10`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = event.featured ? `${event.color}25` : "rgba(255,255,255,0.06)";
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                {/* Top line */}
                <div className="absolute top-0 left-0 right-0 h-px" style={{
                  background: `linear-gradient(90deg, transparent, ${event.color}60, transparent)`
                }} />

                {/* Tags */}
                <div className="flex items-center gap-2 mb-5">
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ background: `${event.color}20`, color: event.color }}
                  >
                    {event.category}
                  </span>
                  {event.featured && (
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: "rgba(255,255,255,0.08)", color: "#ffffff" }}
                    >
                      {event.tag}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white mb-3 leading-snug">
                  {event.title}
                </h3>

                <p className="text-sm leading-relaxed mb-5" style={{ color: "#64748B" }}>
                  {event.description}
                </p>

                <div className="space-y-2 mb-5">
                  <div className="flex items-center gap-2 text-sm" style={{ color: "#94A3B8" }}>
                    <Calendar size={13} style={{ color: event.color }} />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-sm" style={{ color: "#94A3B8" }}>
                    <Clock size={13} style={{ color: event.color }} />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-2 text-sm" style={{ color: "#94A3B8" }}>
                    <MapPin size={13} style={{ color: event.color }} />
                    {event.venue}
                  </div>
                  <div className="flex items-center gap-2 text-sm" style={{ color: "#94A3B8" }}>
                    <Users size={13} style={{ color: event.color }} />
                    {event.attendees} attendees
                  </div>
                </div>

                <button
                  className="flex items-center gap-2 text-sm font-semibold transition-all duration-200"
                  style={{ color: event.color }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.gap = "10px";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.gap = "8px";
                  }}
                >
                  Register Now <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
