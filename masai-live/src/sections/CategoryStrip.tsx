import CategoryPill from "../components/ui/CategoryPill";

interface CategoryStripProps {
  categories: string[];
  active: string;
  onChange: (cat: string) => void;
}

export default function CategoryStrip({
  categories,
  active,
  onChange,
}: CategoryStripProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((cat) => (
        <CategoryPill
          key={cat}
          label={cat}
          isActive={active === cat}
          onClick={() => onChange(cat)}
        />
      ))}
    </div>
  );
}