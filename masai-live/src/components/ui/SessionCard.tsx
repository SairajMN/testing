import { motion } from "framer-motion";
import { PlayIcon } from "@heroicons/react/24/solid";
import type { Session } from "../../data/sessions";
import LiveBadge from "./LiveBadge";

interface SessionCardProps {
  session: Session;
  onClick?: () => void;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  }) + ", " + d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export default function SessionCard({ session, onClick }: SessionCardProps) {
  return (
    <motion.article
      whileHover={{
        y: -4,
        borderColor: "rgba(255,87,34,0.6)",
        boxShadow: "0 8px 32px rgba(255,87,34,0.15)",
      }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onClick={onClick}
      className="bg-surface-card border border-surface-border rounded-card overflow-hidden cursor-pointer group flex flex-col"
      style={{ borderRadius: "12px" }}
    >
      {/* Thumbnail */}
      <div
        className="h-44 relative flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${session.thumbnailGradient[0]}, ${session.thumbnailGradient[1]})`,
        }}
      >
        {session.isLive && <LiveBadge />}
        <motion.div
          whileHover={{ scale: 1 }}
          className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-100 scale-90 group-hover:opacity-100 opacity-80 transition-all duration-300"
        >
          <PlayIcon className="w-6 h-6 text-surface-base ml-0.5" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <span className="text-brand-orange text-xs font-semibold uppercase tracking-wider">
          {session.category}
        </span>
        <h3 className="text-text-primary font-semibold text-base leading-snug line-clamp-2">
          {session.title}
        </h3>
        <p className="text-text-muted text-sm line-clamp-2">
          {session.description}
        </p>

        {/* Bottom row */}
        <div className="mt-auto pt-3 border-t border-surface-border flex items-center justify-between">
          <div className="flex items-center">
            <div
              className="w-8 h-8 text-white text-xs font-bold flex items-center justify-center rounded-full shrink-0"
              style={{ backgroundColor: session.instructor.color }}
            >
              {session.instructor.avatarInitials}
            </div>
            <span className="text-text-muted text-sm ml-2">
              {session.instructor.name}
            </span>
          </div>
          <span className="text-brand-orange text-xs font-medium shrink-0 ml-2">
            {formatDate(session.scheduledAt)}
          </span>
        </div>
      </div>
    </motion.article>
  );
}