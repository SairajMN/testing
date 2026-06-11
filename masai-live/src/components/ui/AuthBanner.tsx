import { useNavigate } from "react-router-dom";
import { LockClosedIcon } from "@heroicons/react/24/solid";
import Button from "./Button";

export default function AuthBanner() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto bg-surface-card border border-surface-border rounded-2xl p-10 text-center">
      <LockClosedIcon className="w-10 h-10 text-brand-orange mx-auto mb-4" />
      <h2 className="text-text-primary text-2xl font-bold">
        Sign in to access all live sessions
      </h2>
      <p className="text-text-muted mt-2 mb-6">
        Use your Masai School account to watch, ask questions, and join live
      </p>
      <div className="max-w-xs mx-auto w-full">
        <Button
          variant="primary"
          className="w-full"
          onClick={() => navigate("/auth")}
        >
          Sign In with Masai
        </Button>
      </div>
    </div>
  );
}