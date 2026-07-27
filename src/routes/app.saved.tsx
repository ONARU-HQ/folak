import { createFileRoute, Link } from "@tanstack/react-router";
import { AppBackBar } from "@/components/folak/app-shell";
import { MEALS } from "@/components/folak/ui";
import { Heart, Plus, Star } from "lucide-react";

export const Route = createFileRoute("/app/saved")({
  component: Saved,
  head: () => ({
    meta: [
      { title: "Saved meals — Folak" },
      { name: "description", content: "Your saved Folak meals, always one tap away." },
      { property: "og:title", content: "Saved meals — Folak" },
      { property: "og:description", content: "Your saved Folak meals." },
    ],
  }),
});

function Saved() {
  const items = [...MEALS, ...MEALS.slice(0, 2)];
  return (
    <>
      <AppBackBar title="Saved meals" />
      <div className="px-5 pb-8">
        <div className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
          <Heart className="size-4 fill-primary text-primary" /> {items.length} favourites
        </div>
        <div className="grid grid-cols-2 gap-3">
          {items.map((m, i) => (
            <Link
              key={`${m.id}-${i}`}
              to="/app/meal/$id"
              params={{ id: m.id }}
              className="surface-card overflow-hidden p-0"
            >
              <div className="relative">
                <img src={m.image} alt={m.name} loading="lazy" className="aspect-square w-full object-cover" />
                <button
                  aria-label="Unsave"
                  className="absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-cream/90 text-primary backdrop-blur"
                >
                  <Heart className="size-4 fill-primary" />
                </button>
                <button
                  aria-label="Add"
                  className="absolute bottom-2 right-2 grid size-9 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold"
                >
                  <Plus className="size-4" />
                </button>
              </div>
              <div className="p-3">
                <div className="truncate text-sm font-medium">{m.name}</div>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Star className="size-3 fill-primary text-primary" /> {m.rating}
                  </span>
                  <span className="font-display tabular-nums">₦{m.price.toLocaleString()}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
