import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "transition-all duration-200 rounded-btn font-semibold cursor-pointer inline-flex items-center justify-center",
        {
          "bg-brand-orange hover:bg-brand-orangeDark text-white":
            variant === "primary",
          "border border-surface-border text-text-primary hover:border-brand-orange":
            variant === "secondary",
          "text-text-muted hover:text-text-primary bg-transparent":
            variant === "ghost",
        },
        {
          "text-xs px-3 py-1.5": size === "sm",
          "text-sm px-5 py-2.5": size === "md",
          "text-base px-6 py-3": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}