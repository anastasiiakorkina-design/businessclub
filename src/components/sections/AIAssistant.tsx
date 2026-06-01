"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Sparkles, ArrowRight } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const suggestions = [
  "How do I become a member?",
  "What events are coming up?",
  "Tell me about policy influence",
  "International trade support",
  "What training programmes are available?",
  "How can I connect with other businesses?",
];

const responses: Record<string, string> = {
  "How do I become a member?": "Becoming an Edinburgh Chamber member is straightforward. We offer three tiers:\n\n• **Member** (£395/yr) — ideal for growing businesses\n• **Corporate** (£1,495/yr) — for established organisations seeking maximum influence\n• **Partner** (Bespoke) — strategic partnerships for major institutions\n\nAll memberships include access to 100+ annual events, our policy network, and the business directory. You can apply online or contact our membership team at hello@edinburghchamber.co.uk — we'll typically be in touch within 24 hours.",
  "What events are coming up?": "We have several major events coming up this summer:\n\n📅 **Edinburgh Business Summit 2025** — 12 June, EICC (600 attendees)\n☕ **Executive Breakfast: Future of Finance** — 19 June, The Scotsman Hotel\n🏆 **Edinburgh Business Awards 2025** — 4 July, Assembly Rooms\n💼 **Tech & Innovation Roundtable** — 26 June, Codebase\n\nAll events are listed in our full calendar. Corporate and Partner members receive priority booking — some executive events book out within hours of release.",
  "Tell me about policy influence": "Policy is one of the Chamber's most powerful offerings. We actively engage with:\n\n🏛️ **Scottish Parliament** — regular briefings, consultation responses, and MSP engagement\n🇬🇧 **Westminster** — representing Edinburgh business interests on UK-wide policy\n🏙️ **City of Edinburgh Council** — planning, infrastructure, and local economic strategy\n\nCurrent active campaigns include the £1.3B City Region Deal Phase II, Net Zero Business Transition Fund (£200M), and the Edinburgh Tech Corridor initiative. Corporate members can directly participate in consultation processes.",
  "International trade support": "Our International Trade team helps Edinburgh businesses access global markets:\n\n🌍 We support businesses in **45+ countries** with practical guidance\n📋 **Export documentation** and customs support\n🤝 **Trade missions** to key markets including USA, UAE, Germany, and Singapore\n📊 **Market intelligence** reports for priority sectors\n\nPost-Brexit, we've invested significantly in helping members navigate new trade frameworks. Whether you're a first-time exporter or scaling existing international operations, our team can help. Book a free trade consultation through the member portal.",
  "What training programmes are available?": "The Chamber runs 200+ training and development programmes annually:\n\n👔 **Leadership Development** — Executive programmes for senior leaders\n📈 **Business Growth Academy** — For ambitious SMEs scaling their operations\n🌐 **International Trade Masterclasses** — Export skills and market entry\n💻 **Digital & Tech Skills** — Practical AI, data, and digital transformation training\n🤝 **Networking Skills** — Making the most of your Chamber membership\n\nProgrammes range from half-day workshops to multi-month leadership journeys. Members receive priority booking and discounted rates. View the full calendar in your member portal.",
  "How can I connect with other businesses?": "Connection is at the heart of everything we do. Here are your best routes:\n\n📅 **Events** — 100+ annually, from intimate executive breakfasts to the 600-person Business Summit\n🌐 **Member Directory** — Searchable database of 1,000+ Edinburgh businesses\n💬 **Member Portal** — Direct messaging and introduction requests\n🍽️ **Roundtables** — Sector-specific closed discussions for Corporate+ members\n📬 **Introductions Service** — Our team can personally facilitate connections\n\nThe most successful members combine regular event attendance with proactive use of the directory and introductions service. Our Business Development Manager can create a personalised networking plan for you.",
};

function TypingIndicator() {
  return (
    <div className="flex gap-1.5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: "#2563EB" }}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

export default function AIAssistant() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm the Edinburgh Chamber AI Assistant. I can help you with membership, events, policy, international trade, training, and anything else about Edinburgh's business community. What can I help you with today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response delay
    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 600));

    const responseKey = Object.keys(responses).find((k) =>
      text.toLowerCase().includes(k.toLowerCase().split(" ")[0]) ||
      text.toLowerCase().includes(k.toLowerCase().split(" ")[1] || "")
    );

    const response = responseKey
      ? responses[responseKey]
      : "That's a great question about Edinburgh's business ecosystem. For the most accurate and personalised answer, I'd recommend speaking directly with our membership team. You can reach us at hello@edinburghchamber.co.uk or call 0131 477 7000. Alternatively, explore our website sections on Membership, Events, and Policy for detailed information.";

    setIsTyping(false);
    setMessages((prev) => [...prev, { role: "assistant", content: response }]);
  };

  const formatMessage = (content: string) => {
    return content.split("\n").map((line, i) => {
      if (line.startsWith("**") && line.endsWith("**")) {
        return <div key={i} className="font-bold text-white mb-1">{line.replace(/\*\*/g, "")}</div>;
      }
      if (line.includes("**")) {
        const parts = line.split("**");
        return (
          <div key={i} className="mb-1">
            {parts.map((part, j) => j % 2 === 0 ? <span key={j}>{part}</span> : <strong key={j} className="text-white font-semibold">{part}</strong>)}
          </div>
        );
      }
      if (line.startsWith("•") || line.startsWith("📅") || line.startsWith("☕") || line.startsWith("🏆") || line.startsWith("💼") || line.startsWith("🏛️") || line.startsWith("🇬🇧") || line.startsWith("🏙️") || line.startsWith("🌍") || line.startsWith("📋") || line.startsWith("🤝") || line.startsWith("📊") || line.startsWith("👔") || line.startsWith("📈") || line.startsWith("🌐") || line.startsWith("💻") || line.startsWith("📅") || line.startsWith("💬") || line.startsWith("🍽️") || line.startsWith("📬")) {
        return <div key={i} className="mb-1 pl-1">{line}</div>;
      }
      if (line === "") return <div key={i} className="h-2" />;
      return <div key={i} className="mb-1">{line}</div>;
    });
  };

  return (
    <section id="ai-assistant" className="relative py-32 overflow-hidden" style={{ background: "#030712" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(37,99,235,0.06) 0%, transparent 70%)",
        }} />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — info */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="section-label mb-4">AI Business Assistant</div>
            <h2 className="font-extrabold text-white tracking-tight mb-5" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.025em" }}>
              Your Edinburgh Business{" "}
              <span style={{ background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Intelligence
              </span>
            </h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: "#94A3B8" }}>
              Get instant answers about membership, events, policy campaigns, international trade
              support, training programmes, and everything the Chamber has to offer.
            </p>

            <div className="space-y-3 mb-8">
              {[
                { label: "Membership queries", desc: "Tiers, benefits, pricing, applications" },
                { label: "Events & networking", desc: "Upcoming events, registration, details" },
                { label: "Policy & advocacy", desc: "Current campaigns and consultation access" },
                { label: "Business support", desc: "Trade, training, growth programmes" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0" style={{ background: "rgba(37,99,235,0.2)", border: "1px solid rgba(37,99,235,0.3)" }}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#2563EB" }} />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-white">{item.label}</span>
                    <span className="text-sm" style={{ color: "#64748B" }}> — {item.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  className="text-xs px-3 py-2 rounded-lg transition-all duration-200 flex items-center gap-1.5"
                  style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.2)", color: "#38BDF8" }}
                  onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.background = "rgba(37,99,235,0.2)"}
                  onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.background = "rgba(37,99,235,0.1)"}
                  onClick={() => sendMessage(s)}
                >
                  <ArrowRight size={10} /> {s}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right — Chat interface */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div
              className="rounded-2xl overflow-hidden flex flex-col"
              style={{
                background: "rgba(15,23,42,0.8)",
                border: "1px solid rgba(255,255,255,0.06)",
                height: 520,
                boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
              }}
            >
              {/* Chat header */}
              <div
                className="flex items-center gap-3 px-5 py-4 border-b"
                style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.06)" }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(37,99,235,0.2)", border: "1px solid rgba(37,99,235,0.3)" }}
                >
                  <Bot size={18} style={{ color: "#38BDF8" }} />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">ECC Assistant</div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs" style={{ color: "#64748B" }}>Online · Powered by AI</span>
                  </div>
                </div>
                <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium" style={{ background: "rgba(37,99,235,0.1)", color: "#38BDF8", border: "1px solid rgba(37,99,235,0.2)" }}>
                  <Sparkles size={11} /> AI
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(37,99,235,0.3) transparent" }}>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: msg.role === "assistant" ? "rgba(37,99,235,0.2)" : "rgba(255,255,255,0.08)",
                        border: `1px solid ${msg.role === "assistant" ? "rgba(37,99,235,0.3)" : "rgba(255,255,255,0.1)"}`,
                      }}
                    >
                      {msg.role === "assistant" ? (
                        <Bot size={14} style={{ color: "#38BDF8" }} />
                      ) : (
                        <User size={14} style={{ color: "#94A3B8" }} />
                      )}
                    </div>
                    <div
                      className="max-w-[82%] px-4 py-3 rounded-xl text-sm leading-relaxed"
                      style={{
                        background: msg.role === "assistant" ? "rgba(255,255,255,0.04)" : "rgba(37,99,235,0.15)",
                        border: `1px solid ${msg.role === "assistant" ? "rgba(255,255,255,0.06)" : "rgba(37,99,235,0.2)"}`,
                        color: "#cbd5e1",
                      }}
                    >
                      {formatMessage(msg.content)}
                    </div>
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-3"
                  >
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(37,99,235,0.2)", border: "1px solid rgba(37,99,235,0.3)" }}>
                      <Bot size={14} style={{ color: "#38BDF8" }} />
                    </div>
                    <div className="px-4 py-2 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                      <TypingIndicator />
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick suggestions */}
              <div className="px-4 py-2 overflow-x-auto flex gap-2" style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                {suggestions.slice(0, 4).map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", color: "#64748B" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "rgba(37,99,235,0.1)";
                      (e.currentTarget as HTMLElement).style.color = "#38BDF8";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(37,99,235,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                      (e.currentTarget as HTMLElement).style.color = "#64748B";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="p-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <form
                  onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
                  className="flex gap-3"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about membership, events, policy..."
                    className="flex-1 px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#ffffff",
                    }}
                    onFocus={(e) => (e.target as HTMLElement).style.borderColor = "rgba(37,99,235,0.4)"}
                    onBlur={(e) => (e.target as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"}
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isTyping}
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200"
                    style={{
                      background: input.trim() && !isTyping ? "#2563EB" : "rgba(255,255,255,0.05)",
                      color: input.trim() && !isTyping ? "#ffffff" : "#475569",
                    }}
                  >
                    <Send size={15} />
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
