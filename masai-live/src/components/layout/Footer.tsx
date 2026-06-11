import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-surface-base border-t border-surface-border py-10 mt-20 relative overflow-hidden">
      {/* ── Subtle top glow ── */}
      <div className="hero-glow animate-pulse-glow w-[600px] h-[150px] bg-brand-orange/5 -top-20 left-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        {/* Row 1 */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 bg-transparent border-none cursor-pointer p-0"
          >
            <span className="text-text-primary font-bold text-xl tracking-tight">
              masai{" "}
            </span>
            <span className="hero-live text-brand-orange text-xl">
              live
            </span>
          </button>
          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate("/")}
              className="text-text-muted hover:text-text-primary text-sm transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              Home
            </button>
            <button
              onClick={() => navigate("/")}
              className="text-text-muted hover:text-text-primary text-sm transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              Schedule
            </button>
            <button
              onClick={() => navigate("/auth")}
              className="text-text-muted hover:text-text-primary text-sm transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              Login
            </button>
          </div>
        </div>

        {/* Row 2 */}
        <div className="mt-6 border-t border-surface-border pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span className="text-text-dim text-sm">
            &copy; 2025 Masai School. All rights reserved.
          </span>
          <span className="text-text-dim text-sm italic">
            Built for learners who ship.
          </span>
        </div>
      </div>
    </footer>
  );
}