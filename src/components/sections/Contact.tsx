"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, ArrowRight, Building2, Clock } from "lucide-react";

const contactReasons = [
  "Membership Enquiry",
  "Event Registration",
  "Policy & Advocacy",
  "International Trade",
  "Training & Development",
  "Partnership",
  "Media Enquiry",
  "General",
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedReason, setSelectedReason] = useState("");
  const [formData, setFormData] = useState({ name: "", company: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(37,99,235,0.08) 0%, transparent 70%)",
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
          <div className="section-label mb-4">Get In Touch</div>
          <h2 className="font-extrabold text-white tracking-tight mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}>
            Connect With{" "}
            <span style={{ background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Edinburgh&apos;s Chamber
            </span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#94A3B8" }}>
            Whether you&apos;re exploring membership, seeking business support, or looking to
            partner with Edinburgh&apos;s most influential business network — we&apos;re here.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info — 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 space-y-5"
          >
            {/* HQ Card */}
            <div
              className="p-6 rounded-2xl relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.1) 0%, rgba(15,23,42,0.8) 100%)", border: "1px solid rgba(37,99,235,0.2)" }}
            >
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #2563EB60, transparent)" }} />
              <Building2 size={20} className="mb-4" style={{ color: "#2563EB" }} />
              <h3 className="font-bold text-white mb-1">Edinburgh Chamber HQ</h3>
              <p className="text-sm mb-4" style={{ color: "#64748B" }}>Scotland&apos;s Capital Business Infrastructure</p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin size={15} className="mt-0.5 flex-shrink-0" style={{ color: "#38BDF8" }} />
                  <span className="text-sm" style={{ color: "#94A3B8" }}>
                    Capital House, 2 Festival Square,<br />Edinburgh, EH3 9SR
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={15} className="flex-shrink-0" style={{ color: "#38BDF8" }} />
                  <a href="tel:+441314777000" className="text-sm transition-colors" style={{ color: "#94A3B8" }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#fff")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#94A3B8")}
                  >
                    0131 477 7000
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={15} className="flex-shrink-0" style={{ color: "#38BDF8" }} />
                  <a href="mailto:hello@edinburghchamber.co.uk" className="text-sm transition-colors" style={{ color: "#94A3B8" }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#fff")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#94A3B8")}
                  >
                    hello@edinburghchamber.co.uk
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={15} className="flex-shrink-0" style={{ color: "#38BDF8" }} />
                  <span className="text-sm" style={{ color: "#94A3B8" }}>Mon–Fri, 9:00am – 5:30pm</span>
                </div>
              </div>
            </div>

            {/* Quick contacts */}
            {[
              { label: "Membership Team", email: "membership@edinburghchamber.co.uk", color: "#2563EB" },
              { label: "Events Team", email: "events@edinburghchamber.co.uk", color: "#38BDF8" },
              { label: "Policy Team", email: "policy@edinburghchamber.co.uk", color: "#00E5FF" },
              { label: "Media & Press", email: "press@edinburghchamber.co.uk", color: "#22C55E" },
            ].map((contact) => (
              <div
                key={contact.label}
                className="flex items-center justify-between p-4 rounded-xl group cursor-pointer transition-all duration-200"
                style={{ background: "rgba(15,23,42,0.6)", border: "1px solid rgba(255,255,255,0.06)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${contact.color}25`;
                  (e.currentTarget as HTMLElement).style.transform = "translateX(4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                  (e.currentTarget as HTMLElement).style.transform = "translateX(0)";
                }}
              >
                <div>
                  <div className="text-sm font-semibold text-white">{contact.label}</div>
                  <div className="text-xs" style={{ color: "#475569" }}>{contact.email}</div>
                </div>
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: contact.color }} />
              </div>
            ))}
          </motion.div>

          {/* Form — 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div
              className="p-8 rounded-2xl relative overflow-hidden"
              style={{ background: "rgba(15,23,42,0.7)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.4), transparent)" }} />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "rgba(34,197,94,0.15)", border: "1px solid rgba(34,197,94,0.3)" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13l4 4L19 7" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message Received</h3>
                  <p style={{ color: "#94A3B8" }}>Thank you for reaching out. Our team will be in touch within one business day.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Send A Message</h3>
                    <p className="text-sm mb-6" style={{ color: "#64748B" }}>We respond to all enquiries within one business day.</p>
                  </div>

                  {/* Reason selector */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#64748B" }}>Enquiry Type</label>
                    <div className="flex flex-wrap gap-2">
                      {contactReasons.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setSelectedReason(r)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
                          style={{
                            background: selectedReason === r ? "rgba(37,99,235,0.2)" : "rgba(255,255,255,0.04)",
                            border: `1px solid ${selectedReason === r ? "rgba(37,99,235,0.4)" : "rgba(255,255,255,0.06)"}`,
                            color: selectedReason === r ? "#ffffff" : "#64748B",
                          }}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name + Company */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { key: "name", label: "Full Name", placeholder: "Your name" },
                      { key: "company", label: "Company", placeholder: "Your organisation" },
                    ].map((field) => (
                      <div key={field.key}>
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#64748B" }}>{field.label}</label>
                        <input
                          type="text"
                          placeholder={field.placeholder}
                          value={formData[field.key as keyof typeof formData]}
                          onChange={(e) => setFormData((p) => ({ ...p, [field.key]: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                          style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            color: "#ffffff",
                          }}
                          onFocus={(e) => (e.target as HTMLElement).style.borderColor = "rgba(37,99,235,0.4)"}
                          onBlur={(e) => (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#64748B" }}>Email Address</label>
                    <input
                      type="email"
                      placeholder="your@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#ffffff" }}
                      onFocus={(e) => (e.target as HTMLElement).style.borderColor = "rgba(37,99,235,0.4)"}
                      onBlur={(e) => (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#64748B" }}>Message</label>
                    <textarea
                      rows={4}
                      placeholder="How can we help your business?"
                      value={formData.message}
                      onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-none"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#ffffff" }}
                      onFocus={(e) => (e.target as HTMLElement).style.borderColor = "rgba(37,99,235,0.4)"}
                      onBlur={(e) => (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full flex items-center justify-center gap-2"
                    style={{ padding: "1rem" }}
                  >
                    Send Message <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
