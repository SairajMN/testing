import { motion } from "framer-motion";

export default function LiveBadge() {
  return (
    <div className="absolute top-3 left-3 bg-brand-red text-white text-xs font-bold px-2.5 py-1 rounded-pill flex items-center gap-1.5 z-10">
      <motion.span
        animate={{ opacity: [1, 0.3, 1] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        className="text-[10px]"
      >
        ●
      </motion.span>
      LIVE
    </div>
  );
}