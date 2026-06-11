import { motion } from "framer-motion";
import Button from "../components/ui/Button";

const headlineLines = ["Every session is a build.", "Every build is shipped."];

export default function HeroSection() {
  return (
    <section className="relative py-28 px-6 text-center max-w-4xl mx-auto overflow-hidden">
      {/* ── Background glow orbs ── */}
      <div className="hero-glow animate-float-slow animate-pulse-glow w-[600px] h-[600px] bg-brand-orange/15 -top-40 left-1/2 -translate-x-1/2" />
      <div className="hero-glow animate-float-slower w-[400px] h-[400px] bg-brand-red/10 top-20 -left-40" />
      <div className="hero-glow animate-float-slow w-[300px] h-[300px] bg-brand-orange/8 top-10 -right-32" />

      {/* ── Dot grid pattern ── */}
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />

      {/* ── Content (above background) ── */}
      <div className="relative z-10">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-surface-elevated border border-surface-border rounded-pill px-4 py-1.5 mb-6"
        >
          <span className="text-brand-red text-xs">●</span>
          <span className="text-text-muted text-xs font-semibold uppercase tracking-widest">
            Live Sessions
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-black text-text-primary leading-tight mb-0">
          {headlineLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (i + 1), duration: 0.6, ease: "easeOut" }}
            >
              {line === "shipped." ? (
                <>
                  Every build is{" "}
                  <span className="hero-live text-brand-orange">shipped.</span>
                </>
              ) : (
                line
              )}
            </motion.div>
          ))}
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-xl text-text-muted mt-6 max-w-xl mx-auto"
        >
          No theory. Just builds, breakdowns, and proof of work.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex gap-4 justify-center mt-10"
        >
          <Button
            variant="primary"
            size="lg"
            onClick={() => {
              const el = document.getElementById("sessions");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Watch Live
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => {
              const el = document.getElementById("sessions");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View Schedule
          </Button>
        </motion.div>
      </div>
    </section>
  );
}