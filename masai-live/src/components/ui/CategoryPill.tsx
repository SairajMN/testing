import clsx from "clsx";

interface CategoryPillProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export default function CategoryPill({
  label,
  isActive,
  onClick,
}: CategoryPillProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "whitespace-nowrap px-4 py-2 rounded-pill text-sm font-medium transition-all duration-150 cursor-pointer shrink-0",
        isActive
          ? "bg-brand-orange text-white"
          : "bg-surface-elevated border border-surface-border text-text-muted hover:border-brand-orange hover:text-text-primary"
      )}
    >
      {label}
    </button>
  );
}