import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, MealCard, MEALS, Button, Badge } from "@/components/folak/ui";
import { Search, Filter, Clock } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/menu")({
  component: Menu,
  head: () => ({
    meta: [
      { title: "Today's Menu — Folak" },
      { name: "description", content: "What our chefs are cooking today. Small-batch, fresh, delivered warm." },
      { property: "og:title", content: "Today's Menu — Folak" },
      { property: "og:description", content: "What our chefs are cooking today across Lagos." },
    ],
  }),
});

const CATS = ["All", "Meals", "Soups", "Swallow", "Drinks", "Sides"] as const;

function Menu() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const filtered = MEALS.filter(m => cat === "All" || m.category === cat.toLowerCase());
  return (
    <PageShell>
      <PageHeader eyebrow="Today · Tuesday 12 Mar" title="Today's kitchen." description="Freshly opened at 8am. Cooking closes at 8pm — or when today's trays run out.">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div className="flex h-12 items-center gap-3 rounded-2xl border border-border bg-card px-4 shadow-soft focus-within:border-primary">
            <Search className="size-4 text-muted-foreground" />
            <input placeholder="Search jollof, egusi, chapman…" className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          </div>
          <Button size="lg" variant="outlined" icon={Filter}>Filter</Button>
        </div>
      </PageHeader>
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="sticky top-16 md:top-20 z-20 -mx-6 md:-mx-8 border-b border-border/60 bg-background/85 px-6 md:px-8 py-4 backdrop-blur-xl">
          <div className="flex gap-2 overflow-x-auto">
            {CATS.map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${cat === c ? "gradient-gold text-primary-foreground shadow-gold" : "border border-border bg-card text-foreground hover:border-primary"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="py-10">
          <div className="mb-6 flex items-center justify-between">
            <div className="text-sm text-muted-foreground flex items-center gap-2"><Clock className="size-4" /> Kitchen closes in 4h 22m</div>
            <Badge tone="success">Fresh · cooked today</Badge>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map(m => <MealCard key={m.id} meal={m} />)}
            {filtered.length === 0 && <div className="col-span-full text-center text-muted-foreground py-16">Nothing in this category today.</div>}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
