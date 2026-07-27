import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppBackBar } from "@/components/folak/app-shell";
import { MEALS } from "@/components/folak/ui";
import { Search, X, TrendingUp, Clock } from "lucide-react";

export const Route = createFileRoute("/app/search")({
  component: SearchScreen,
  head: () => ({
    meta: [
      { title: "Search — Folak" },
      { name: "description", content: "Find your Folak favourites instantly." },
      { property: "og:title", content: "Search — Folak" },
      { property: "og:description", content: "Find your Folak favourites instantly." },
    ],
  }),
});

const RECENT = ["Party jollof", "Egusi", "Chapman"];
const TRENDING = ["Suya platter", "Small chops", "Pounded yam", "Efo riro"];

function SearchScreen() {
  const [q, setQ] = useState("");
  const results = useMemo(
    () =>
      q.trim().length === 0
        ? []
        : MEALS.filter((m) => m.name.toLowerCase().includes(q.toLowerCase())),
    [q],
  );
  return (
    <>
      <AppBackBar title="Search" />
      <div className="px-5">
        <label className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-soft focus-within:border-primary">
          <Search className="size-5 text-muted-foreground" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Jollof, egusi, suya…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {q && (
            <button onClick={() => setQ("")} aria-label="Clear" className="grid size-7 place-items-center rounded-full bg-secondary">
              <X className="size-3.5" />
            </button>
          )}
        </label>

        {results.length === 0 ? (
          <>
            <section className="mt-7">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                <Clock className="size-3.5" /> Recent
              </div>
              <div className="flex flex-wrap gap-2">
                {RECENT.map((r) => (
                  <button
                    key={r}
                    onClick={() => setQ(r)}
                    className="rounded-full border border-border bg-card px-4 py-2 text-sm hover:border-primary hover:text-primary"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </section>
            <section className="mt-7">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                <TrendingUp className="size-3.5" /> Trending
              </div>
              <div className="flex flex-wrap gap-2">
                {TRENDING.map((r) => (
                  <button
                    key={r}
                    onClick={() => setQ(r)}
                    className="rounded-full bg-primary-soft px-4 py-2 text-sm font-medium text-primary"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </section>
            <section className="mt-7 mb-8">
              <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Popular now
              </div>
              <div className="grid grid-cols-2 gap-3">
                {MEALS.slice(0, 4).map((m) => (
                  <Link
                    key={m.id}
                    to="/app/meal/$id"
                    params={{ id: m.id }}
                    className="surface-card overflow-hidden p-0"
                  >
                    <img src={m.image} alt={m.name} loading="lazy" className="aspect-square w-full object-cover" />
                    <div className="p-3">
                      <div className="truncate text-sm font-medium">{m.name}</div>
                      <div className="mt-0.5 text-xs text-muted-foreground">₦{m.price.toLocaleString()}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </>
        ) : (
          <section className="mt-5 space-y-3 pb-8">
            {results.map((m) => (
              <Link
                key={m.id}
                to="/app/meal/$id"
                params={{ id: m.id }}
                className="surface-card flex items-center gap-4 overflow-hidden p-0 pr-4"
              >
                <img src={m.image} alt={m.name} className="size-20 shrink-0 object-cover" />
                <div className="min-w-0 flex-1 py-3">
                  <div className="truncate text-sm font-medium">{m.name}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">Folak Kitchen · {m.minutes} min</div>
                </div>
                <div className="font-display text-sm tabular-nums">₦{m.price.toLocaleString()}</div>
              </Link>
            ))}
          </section>
        )}
      </div>
    </>
  );
}
