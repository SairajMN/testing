import { motion, AnimatePresence } from "framer-motion";
import type { Session } from "../data/sessions";
import { categories } from "../data/categories";
import CategoryStrip from "./CategoryStrip";
import SessionCard from "../components/ui/SessionCard";

interface SessionsGridProps {
  sessions: Session[];
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}

export default function SessionsGrid({
  sessions,
  activeCategory,
  onCategoryChange,
}: SessionsGridProps) {
  const filtered =
    activeCategory === "All"
      ? sessions
      : sessions.filter((s) => s.category === activeCategory);

  return (
    <section id="sessions" className="py-20 px-6 max-w-7xl mx-auto relative overflow-hidden">
      {/* ── Subtle glow behind sessions � area strtoupper — */}
      <div className="hero-glow animate-pulse-glow w-[600px] h-[300px] bg-brand-orange/5 -top-20 right-0 pointer-events-none" />
      <div className="hero-glow animate-float-slower w-[400px] h-[200px] bg-brand-red/5 bottom-20 left-0 pointer-events-none" />
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-text-primary text-2xl font-bold">
          Upcoming Sessions
        </h2>
        <span className="text-text-muted text-sm">
          {filtered.length} session{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Category Strip */}
      <CategoryStrip
        categories={categories}
        active={activeCategory}
        onChange={onCategoryChange}
      />

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((session, index) => (
            <motion.div
              key={session.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.08, duration: 0.3 }}
            >
              <SessionCard session={session} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}