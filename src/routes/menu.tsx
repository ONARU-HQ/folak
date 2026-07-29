import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, MealCard, Button, Badge, type Meal } from "@/components/folak/ui";
import { Search, Filter, Clock } from "lucide-react";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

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

const CATS = ["All", "meal", "soup", "swallow", "drink", "side"] as const;
const CAT_LABELS: Record<string, string> = {
  All: "All", meal: "Meals", soup: "Soups", swallow: "Swallow", drink: "Drinks", side: "Sides",
};

const FALLBACK_IMG = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80";

function Menu() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const [q, setQ] = useState("");

  const { data: meals = [], isLoading } = useQuery({
    queryKey: ["meals"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("meals")
        .select("id, slug, name, description, base_price_kobo, image_url, kind, prep_minutes, is_out_of_stock")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });

  const filtered: Meal[] = useMemo(() => {
    return meals
      .filter((m) => (cat === "All" || m.kind === cat))
      .filter((m) => !q || m.name.toLowerCase().includes(q.toLowerCase()))
      .map((m) => ({
        id: m.slug,
        name: m.name,
        chef: "Folak Kitchen",
        price: Math.round(m.base_price_kobo / 100),
        rating: 4.9,
        minutes: m.prep_minutes,
        image: m.image_url || FALLBACK_IMG,
        tag: m.is_out_of_stock ? "Sold out" : undefined,
      }));
  }, [meals, cat, q]);

  return (
    <PageShell>
      <PageHeader eyebrow={new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" })} title="Today's kitchen." description="Freshly cooked by Folak Kitchen. Small batches, delivered warm across Lagos.">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div className="flex h-12 items-center gap-3 rounded-2xl border border-border bg-card px-4 shadow-soft focus-within:border-primary">
            <Search className="size-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search jollof, egusi, chapman…" className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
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
                {CAT_LABELS[c]}
              </button>
            ))}
          </div>
        </div>
        <div className="py-10">
          <div className="mb-6 flex items-center justify-between">
            <div className="text-sm text-muted-foreground flex items-center gap-2"><Clock className="size-4" /> Fresh · cooked today</div>
            <Badge tone="success">{isLoading ? "Loading…" : `${filtered.length} dishes`}</Badge>
          </div>
          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="surface-card p-0 overflow-hidden">
                  <div className="aspect-[4/5] bg-secondary animate-pulse" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 w-3/4 rounded bg-secondary animate-pulse" />
                    <div className="h-3 w-1/2 rounded bg-secondary animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map(m => <MealCard key={m.id} meal={m} />)}
              {filtered.length === 0 && <div className="col-span-full text-center text-muted-foreground py-16">Nothing here yet — check another category.</div>}
            </div>
          )}
        </div>
      </div>
    </PageShell>
  );
}
