import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../hooks/useAuth";
import Button from "../ui/Button";

export default function Navbar() {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface-base/90 backdrop-blur-md border-b border-surface-border h-16">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-1.5 bg-transparent border-none cursor-pointer p-0"
        >
          <span className="text-text-primary font-bold text-xl tracking-tight">
            masai{" "}
          </span>
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="text-brand-red text-[10px]"
          >
            ●
          </motion.span>
          <span className="hero-live text-brand-orange text-xl">
            live
          </span>
        </button>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {isAuthenticated && user ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-brand-orange text-white text-xs font-bold flex items-center justify-center">
                {(user as { name?: string }).name?.charAt(0) || "U"}
              </div>
              <span className="text-text-primary text-sm font-medium hidden sm:inline">
                {(user as { name?: string }).name || "User"}
              </span>
            </div>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate("/auth")}
            >
              Login / Sign Up
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}