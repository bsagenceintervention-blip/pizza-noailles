import type { MenuItem } from "@/data/menu";

export function MenuSection({
  title,
  accent = "gold",
  items,
  columns = 2,
}: {
  title: string;
  accent?: "gold" | "green" | "red";
  items: MenuItem[];
  columns?: 1 | 2;
}) {
  const accentClass =
    accent === "green" ? "text-italy-green" : accent === "red" ? "text-italy-red" : "text-gold";

  return (
    <section className="card-slate p-6 sm:p-8">
      <h2 className={`mb-1 text-3xl sm:text-4xl ${accentClass}`}>{title}</h2>
      <div className="tricolore-bar mb-6 h-0.5 w-24 rounded-full" />
      <ul className={`grid gap-x-10 gap-y-5 ${columns === 2 ? "md:grid-cols-2" : ""}`}>
        {items.map((item) => (
          <li key={item.name + item.price}>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg tracking-wider text-foreground">
                {item.name}
              </span>
              <span className="flex-1 border-b border-dotted border-border" />
              <span className="font-display text-lg text-gold">{item.price}</span>
            </div>
            {item.description && (
              <p className="mt-0.5 text-sm text-muted-foreground">{item.description}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
