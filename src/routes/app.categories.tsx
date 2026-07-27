import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppBackBar } from "@/components/folak/app-shell";
import { MEALS, IMG } from "@/components/folak/ui";
import { Star, Clock, Plus } from "lucide-react";

export const Route = createFileRoute("/app/categories")({
  component: Categories,
  head: () => ({
    meta: [
      { title: "Categories — Folak" },
      { name: "description", content: "Browse rice, soups, swallow, grills and drinks from the Folak Kitchen." },
      { property: "og:title", content: "Categories — Folak" },
      { property: "og:description", content: "Browse the full Folak menu by category." },
    ],
  }),
});

const CATS = [
  { key: "all", l: "All", img: IMG.hero },
  { key: "meals", l: "Rice & Mains", img: IMG.hero },
  { key: "soups", l: "Soups", img: IMG.egusi },
  { key: "swallow", l: "Swallow", img: IMG.swallow },
  { key: "grills", l: "Grills", img: IMG.suya },
  { key: "drinks", l: "Drinks", img: IMG.chapman },
] as const;

function Categories() {
  const [active, setActive] = useState<string>("all");
  const items = active === "all" ? MEALS : MEALS.filter((m) => (active === "grills" ? m.id === "suya" : m.category === active));
  return (
    <>
      <AppBackBar title="Categories" />

      {/* Segmented cards */}
      <div className="scrollbar-none flex gap-3 overflow-x-auto px-5 pb-2">
        {CATS.map((c) => {
          const on = active === c.key;
          return (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className={`relative shrink-0 overflow-hidden rounded-2xl transition-all ${on ? "ring-2 ring-primary" : ""}`}
              style={{ width: 104, height: 124 }}
            >
              <img src={c.img} alt="" className="size-full object-cover" loading="lazy" />
              <div className={`absolute inset-0 ${on ? "bg-primary/30" : "bg-black/40"}`} />
              <div className="absolute inset-x-0 bottom-0 p-3 text-left text-sm font-semibold text-cream">
                {c.l}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 px-5">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-display text-xl font-medium">
            {CATS.find((c) => c.key === active)?.l}
          </h2>
          <span className="text-xs text-muted-foreground">{items.length} dishes</span>
        </div>
        <div className="grid grid-cols-2 gap-3 pb-8">
          {items.map((m) => (
            <Link
              key={m.id}
              to="/app/meal/$id"
              params={{ id: m.id }}
              className="surface-card overflow-hidden p-0"
            >
              <div className="relative">
                <img src={m.image} alt={m.name} loading="lazy" className="aspect-square w-full object-cover" />
                <button
                  aria-label="Add"
                  className="absolute bottom-2 right-2 grid size-9 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold"
                >
                  <Plus className="size-4" />
                </button>
              </div>
              <div className="p-3">
                <div className="truncate text-sm font-medium">{m.name}</div>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Star className="size-3 fill-primary text-primary" /> {m.rating}
                  <span>·</span>
                  <Clock className="size-3" /> {m.minutes}m
                </div>
                <div className="mt-1.5 font-display text-sm tabular-nums">₦{m.price.toLocaleString()}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
