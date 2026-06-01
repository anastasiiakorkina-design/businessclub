"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  connections: number[];
  pulsePhase: number;
  color: string;
}

function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number>(0);
  const nodesRef = useRef<Node[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      initNodes();
    };

    const colors = ["#2563EB", "#38BDF8", "#00E5FF", "#2563EB", "#38BDF8"];

    const initNodes = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const count = Math.min(50, Math.floor((w * h) / 15000));

      nodesRef.current = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.5 + 1,
        connections: [],
        pulsePhase: Math.random() * Math.PI * 2,
        color: colors[i % colors.length],
      }));
    };

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const nodes = nodesRef.current;
      const t = Date.now() / 1000;

      ctx.clearRect(0, 0, w, h);

      // Edinburgh skyline silhouette
      ctx.save();
      ctx.globalAlpha = 0.04;
      ctx.fillStyle = "#38BDF8";

      // Very subtle city skyline shapes at bottom
      const skylineY = h * 0.82;
      ctx.beginPath();
      ctx.moveTo(0, h);

      // Castle hill
      ctx.lineTo(w * 0.05, h);
      ctx.lineTo(w * 0.05, skylineY + 60);
      ctx.lineTo(w * 0.07, skylineY + 60);
      ctx.lineTo(w * 0.07, skylineY + 40);
      ctx.lineTo(w * 0.09, skylineY + 40);
      ctx.lineTo(w * 0.09, skylineY + 20);
      ctx.lineTo(w * 0.11, skylineY + 20);
      ctx.lineTo(w * 0.11, skylineY);
      ctx.lineTo(w * 0.13, skylineY);
      ctx.lineTo(w * 0.13, skylineY + 30);
      ctx.lineTo(w * 0.18, skylineY + 30);
      ctx.lineTo(w * 0.18, skylineY + 50);
      ctx.lineTo(w * 0.25, skylineY + 50);
      ctx.lineTo(w * 0.25, skylineY + 40);
      ctx.lineTo(w * 0.30, skylineY + 40);
      ctx.lineTo(w * 0.30, skylineY + 55);
      ctx.lineTo(w * 0.40, skylineY + 55);
      ctx.lineTo(w * 0.40, skylineY + 35);
      ctx.lineTo(w * 0.43, skylineY + 35);
      ctx.lineTo(w * 0.43, skylineY + 15);
      ctx.lineTo(w * 0.46, skylineY + 15);
      ctx.lineTo(w * 0.46, skylineY + 35);
      ctx.lineTo(w * 0.55, skylineY + 35);
      ctx.lineTo(w * 0.55, skylineY + 50);
      ctx.lineTo(w * 0.65, skylineY + 50);
      ctx.lineTo(w * 0.65, skylineY + 30);
      ctx.lineTo(w * 0.70, skylineY + 30);
      ctx.lineTo(w * 0.70, skylineY + 50);
      ctx.lineTo(w * 0.80, skylineY + 50);
      ctx.lineTo(w * 0.80, skylineY + 40);
      ctx.lineTo(w * 0.85, skylineY + 40);
      ctx.lineTo(w * 0.85, skylineY + 55);
      ctx.lineTo(w, skylineY + 55);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Update and draw nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > w) node.vx *= -1;
        if (node.y < 0 || node.y > h) node.vy *= -1;
        node.x = Math.max(0, Math.min(w, node.x));
        node.y = Math.max(0, Math.min(h, node.y));
      });

      // Draw connections
      const maxDist = 180;
      nodes.forEach((nodeA, i) => {
        nodes.forEach((nodeB, j) => {
          if (j <= i) return;
          const dx = nodeA.x - nodeB.x;
          const dy = nodeA.y - nodeB.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.25;
            const gradient = ctx.createLinearGradient(nodeA.x, nodeA.y, nodeB.x, nodeB.y);
            gradient.addColorStop(0, `rgba(37, 99, 235, ${alpha})`);
            gradient.addColorStop(0.5, `rgba(0, 229, 255, ${alpha * 0.7})`);
            gradient.addColorStop(1, `rgba(56, 189, 248, ${alpha})`);

            ctx.beginPath();
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.8;
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.stroke();

            // Animated pulse along connections
            const pulsePos = (Math.sin(t * 1.5 + i * 0.3) + 1) / 2;
            const px = nodeA.x + (nodeB.x - nodeA.x) * pulsePos;
            const py = nodeA.y + (nodeB.y - nodeA.y) * pulsePos;

            if (alpha > 0.1) {
              ctx.beginPath();
              ctx.arc(px, py, 1.5, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(0, 229, 255, ${alpha * 2})`;
              ctx.fill();
            }
          }
        });
      });

      // Draw nodes
      nodes.forEach((node) => {
        const pulse = Math.sin(t * 2 + node.pulsePhase) * 0.5 + 0.5;

        // Glow
        const grd = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 8);
        grd.addColorStop(0, `rgba(37, 99, 235, ${0.3 * pulse})`);
        grd.addColorStop(1, "rgba(37, 99, 235, 0)");
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 8, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Node core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.globalAlpha = 0.9;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animFrameRef.current = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.8 }}
    />
  );
}

const stats = [
  { value: "1,000+", label: "Member Organisations" },
  { value: "120K+", label: "Employees Represented" },
  { value: "100+", label: "Annual Events" },
  { value: "£2.3B", label: "Economic Influence" },
];

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden" style={{ background: "#030712" }}>
      {/* Network canvas background */}
      {mounted && <NetworkCanvas />}

      {/* Gradient overlays */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(37,99,235,0.2) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 40% at 80% 50%, rgba(0,229,255,0.07) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #030712, transparent)",
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-[1400px] mx-auto w-full px-6 lg:px-10 pt-32 pb-24">
        <div className="max-w-4xl">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(37,99,235,0.15)", border: "1px solid rgba(37,99,235,0.3)" }}>
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "#38BDF8" }}>
                Scotland&apos;s Capital Business Network
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold leading-[1.03] tracking-tight mb-6 text-white"
            style={{
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              letterSpacing: "-0.03em",
            }}
          >
            Connecting The Businesses{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #38BDF8 0%, #2563EB 50%, #00E5FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Building Edinburgh&apos;s Future
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl"
            style={{ color: "#94A3B8" }}
          >
            Scotland&apos;s most influential business community. Connecting leaders, ideas,
            opportunities, and growth across Edinburgh and beyond.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <a
              href="#membership"
              className="btn-primary flex items-center gap-2 text-base"
              style={{ padding: "1rem 2rem" }}
            >
              Become A Member
              <ArrowRight size={16} />
            </a>
            <a
              href="#ecosystem"
              className="btn-outline flex items-center gap-2 text-base"
              style={{ padding: "1rem 2rem" }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.1)" }}
              >
                <Play size={10} fill="currentColor" />
              </div>
              Explore The Network
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="relative"
              >
                <div
                  className="text-3xl lg:text-4xl font-extrabold mb-1 tracking-tight"
                  style={{
                    background: "linear-gradient(135deg, #ffffff 0%, #38BDF8 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-xs font-medium tracking-wide" style={{ color: "#94A3B8" }}>
                  {stat.label}
                </div>
                <div
                  className="absolute bottom-0 left-0 h-px w-8 mt-2"
                  style={{ background: "linear-gradient(90deg, #2563EB, transparent)" }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="relative z-10 flex justify-center pb-8"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: "#475569" }}>
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8"
            style={{ background: "linear-gradient(to bottom, rgba(37,99,235,0.6), transparent)" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
