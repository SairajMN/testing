import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";

export default function AuthPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Stub: no real auth
    navigate("/");
  };

  return (
    <div className="bg-surface-base min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* ── Background glow orbs ── */}
      <div className="hero-glow animate-float-slow animate-pulse-glow w-[500px] h-[500px] bg-brand-orange/10 top-1/4 left-1/4" />
      <div className="hero-glow animate-float-slower w-[400px] h-[400px] bg-brand-red/8 bottom-1/4 right-1/4" />

      {/* ── Dot grid ── */}
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      {/* ── Card ── */}
      <div className="bg-surface-card/80 backdrop-blur-xl border border-surface-border rounded-2xl p-10 w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center">
          <span className="text-text-primary font-bold text-xl tracking-tight">
            masai{" "}
          </span>
          <span className="hero-live text-brand-orange text-xl">
            live
          </span>
        </div>

        <h1 className="text-2xl font-bold mt-6 text-text-primary text-center">
          Welcome back
        </h1>
        <p className="text-text-muted text-sm mt-1 mb-8 text-center">
          Sign in to continue to Masai Live
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-surface-elevated border border-surface-border rounded-lg px-4 py-3 w-full text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:outline-none transition-colors"
          />
          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-surface-elevated border border-surface-border rounded-lg px-4 py-3 w-full text-text-primary placeholder:text-text-muted focus:border-brand-orange focus:outline-none transition-colors"
          />
          {/* Sign In */}
          <Button variant="primary" className="w-full mt-4">
            Sign In
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-surface-border" />
          <span className="text-text-muted text-xs">or</span>
          <div className="flex-1 h-px bg-surface-border" />
        </div>

        {/* Google Button */}
        <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
          {/* Google G icon */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2l3.57-2.77c-1.89-1.49-4.32-2.58-7.02-2.58-4.97 0-9.18 3.4-10.69 8.03-1.44 2.77-2.3 5.83-2.3 8.83 0 .88.1 1.74.22 2.57 1.88-1.27 3.28-3.2 3.28-5.55 0-1.82-.74-3.49-2.03-4.77l.05-.04z" fill="#EA4335" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.39 1 3.52 3.65 1.72 7.58l3.67 2.85c.86-2.59 3.31-5.05 6.61-5.05z" fill="#34A853" />
            <path d="M5.57 14.06c-.58-1.72-.58-3.55 0-5.27L1.9 6.03C.72 8.54.72 11.46 1.9 13.97l3.67 1.91z" fill="#FBBC05" />
          </svg>
          Continue with Google
        </Button>

        {/* Link */}
        <p className="text-center mt-6 text-sm">
          <button
            onClick={() => navigate("/")}
            className="text-brand-orange hover:underline bg-transparent border-none cursor-pointer text-sm p-0"
          >
            Don't have an account? Join Masai
          </button>
        </p>
      </div>
    </div>
  );
}