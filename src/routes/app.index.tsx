import { createFileRoute, Link } from "@tanstack/react-router";
import { AppTopBar } from "@/components/folak/app-shell";
import { MEALS, IMG, Badge } from "@/components/folak/ui";
import { Search, ArrowRight, Flame, Clock, Star, Sparkles, Gift, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/app/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Home — Folak" },
      { name: "description", content: "Discover today's menu from the Folak Kitchen." },
      { property: "og:title", content: "Home — Folak" },
      { property: "og:description", content: "Premium Nigerian food, one tap away." },
    ],
  }),
});

const CATS = [
  { to: "/app/categories", l: "Rice", img: IMG.hero },
  { to: "/app/categories", l: "Soups", img: IMG.egusi },
  { to: "/app/categories", l: "Grills", img: IMG.suya },
  { to: "/app/categories", l: "Drinks", img: IMG.chapman },
] as const;

function Home() {
  const featured = MEALS[0];
  return (
    <>
      <AppTopBar />

      {/* Greeting */}
      <section className="px-5 pt-1">
        <h1 className="font-display text-3xl font-medium leading-tight tracking-tight">
          Good evening, <span className="text-primary">Tolu</span>.
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">What's warming you up tonight?</p>
      </section>

      {/* Search */}
      <Link
        to="/app/search"
        className="mx-5 mt-5 flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 shadow-soft"
      >
        <Search className="size-5 text-muted-foreground" />
        <span className="flex-1 text-sm text-muted-foreground">Search jollof, egusi, suya…</span>
        <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary">
          Live
        </span>
      </Link>

      {/* Rewards strip */}
      <Link
        to="/app/rewards"
        className="mx-5 mt-4 flex items-center gap-4 rounded-3xl gradient-noir p-4 text-cream shadow-lux"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl gradient-gold text-primary-foreground shadow-gold">
          <Gift className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-semibold uppercase tracking-widest text-cream/60">
            Folak Rewards
          </span>
          <span className="block truncate text-sm font-medium">
            1,240 pts · 1 meal away from Gold
          </span>
        </span>
        <ChevronRight className="size-5 text-cream/70" />
      </Link>

      {/* Featured hero */}
      <section className="mt-6 px-5">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-display text-xl font-medium">Kitchen's pick</h2>
          <Link to="/app/categories" className="text-xs font-medium text-primary">See all</Link>
        </div>
        <Link
          to="/app/meal/$id"
          params={{ id: featured.id }}
          className="relative block overflow-hidden rounded-3xl shadow-lux"
        >
          <img
            src={featured.image}
            alt={featured.name}
            className="aspect-[4/5] w-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
            <Badge tone="gold" dot={false}>
              <Flame className="mr-1 size-3" /> Trending tonight
            </Badge>
            <span className="rounded-full bg-cream/90 px-2.5 py-1 text-xs font-semibold text-warm-black">
              32 min
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-cream/70">
              Folak Kitchen
            </div>
            <div className="mt-1 font-display text-2xl font-medium leading-tight">
              {featured.name}
            </div>
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs">
                <Star className="size-3.5 fill-primary text-primary" /> {featured.rating} · 2.1k orders
              </div>
              <div className="font-display text-xl tabular-nums">₦{featured.price.toLocaleString()}</div>
            </div>
          </div>
        </Link>
      </section>

      {/* Categories */}
      <section className="mt-8">
        <div className="mb-3 flex items-end justify-between px-5">
          <h2 className="font-display text-xl font-medium">Categories</h2>
          <Link to="/app/categories" className="text-xs font-medium text-primary">Browse</Link>
        </div>
        <div className="scrollbar-none flex gap-3 overflow-x-auto px-5 pb-1">
          {CATS.map((c) => (
            <Link
              key={c.l}
              to={c.to}
              className="group relative shrink-0 overflow-hidden rounded-2xl shadow-soft"
              style={{ width: 112, height: 132 }}
            >
              <img src={c.img} alt={c.l} loading="lazy" className="size-full object-cover transition-transform group-active:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-sm font-semibold text-cream">
                {c.l}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Ready in a snap */}
      <section className="mt-8 px-5">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-display text-xl font-medium">Ready in a snap</h2>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Sparkles className="size-3.5 text-primary" /> Under 25 min
          </span>
        </div>
        <div className="space-y-3">
          {MEALS.slice(1, 4).map((m) => (
            <Link
              key={m.id}
              to="/app/meal/$id"
              params={{ id: m.id }}
              className="surface-card flex gap-4 overflow-hidden p-0 pr-4 hover-lift"
            >
              <img src={m.image} alt={m.name} loading="lazy" className="size-24 shrink-0 object-cover" />
              <div className="flex min-w-0 flex-1 flex-col justify-center py-3">
                <div className="truncate font-display text-base font-medium">{m.name}</div>
                <div className="mt-0.5 truncate text-xs text-muted-foreground">Folak Kitchen</div>
                <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <Star className="size-3.5 fill-primary text-primary" /> {m.rating}
                  <span>·</span>
                  <Clock className="size-3.5" /> {m.minutes} min
                </div>
              </div>
              <div className="flex flex-col items-end justify-center gap-2">
                <span className="font-display text-base tabular-nums">₦{m.price.toLocaleString()}</span>
                <span className="grid size-8 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold">
                  <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Reorder */}
      <section className="mt-8 px-5">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="font-display text-xl font-medium">Order again</h2>
          <Link to="/app/orders" className="text-xs font-medium text-primary">History</Link>
        </div>
        <div className="scrollbar-none flex gap-3 overflow-x-auto pb-1">
          {MEALS.slice(2, 6).map((m) => (
            <Link
              key={m.id}
              to="/app/meal/$id"
              params={{ id: m.id }}
              className="surface-card shrink-0 overflow-hidden p-0"
              style={{ width: 180 }}
            >
              <img src={m.image} alt={m.name} loading="lazy" className="aspect-square w-full object-cover" />
              <div className="p-3">
                <div className="truncate text-sm font-medium">{m.name}</div>
                <div className="mt-1 text-xs text-muted-foreground">₦{m.price.toLocaleString()}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
