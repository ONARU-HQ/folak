import { createFileRoute, Link } from "@tanstack/react-router";
import { AppBackBar } from "@/components/folak/app-shell";
import { MEALS } from "@/components/folak/ui";
import { Gift, Coffee, Truck, Crown } from "lucide-react";

export const Route = createFileRoute("/app/rewards")({
  component: Rewards,
  head: () => ({
    meta: [
      { title: "Rewards — Folak" },
      { name: "description", content: "Earn points on every order and unlock premium perks." },
      { property: "og:title", content: "Rewards — Folak" },
      { property: "og:description", content: "Folak Rewards — earn and redeem." },
    ],
  }),
});

const REWARDS = [
  { i: Truck, l: "Free delivery", pts: 500 },
  { i: Coffee, l: "Free Chapman", pts: 1200 },
  { i: Gift, l: "₦5,000 credit", pts: 4500 },
  { i: Crown, l: "Free signature meal", pts: 10000 },
] as const;

function Rewards() {
  const pts = 1240;
  const next = 2500;
  const pct = Math.min(100, (pts / next) * 100);
  return (
    <>
      <AppBackBar title="Rewards" />
      <div className="px-5 pb-10 space-y-6">
        {/* Card */}
        <div className="relative overflow-hidden rounded-3xl gradient-noir p-6 text-cream shadow-lux">
          <div className="absolute -right-16 -top-16 size-56 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <div className="text-[10px] font-semibold uppercase tracking-widest text-cream/60">
                Folak Rewards
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-3 py-1 text-[10px] font-semibold text-primary">
                <Crown className="size-3" /> GOLD
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <div className="font-display text-5xl font-medium tabular-nums">{pts.toLocaleString()}</div>
              <div className="text-sm text-cream/60">points</div>
            </div>
            <div className="mt-5">
              <div className="h-2 overflow-hidden rounded-full bg-cream/10">
                <div className="h-full gradient-gold" style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-2 flex justify-between text-xs text-cream/60">
                <span>Gold</span>
                <span>{next - pts} pts to Platinum</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ways to earn */}
        <section>
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Ways to earn
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              ["Order", "+ 10 pts / ₦1k"],
              ["Refer", "+ 500 pts"],
              ["Review", "+ 50 pts"],
            ].map(([a, b]) => (
              <div key={a} className="rounded-2xl bg-secondary/60 p-4 text-center">
                <div className="font-display text-sm font-medium">{a}</div>
                <div className="mt-1 text-[10px] text-muted-foreground">{b}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Redeem */}
        <section>
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Redeem
          </div>
          <div className="space-y-2">
            {REWARDS.map((r) => {
              const can = pts >= r.pts;
              return (
                <div key={r.l} className="surface-card flex items-center gap-4 p-4">
                  <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary">
                    <r.i className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{r.l}</div>
                    <div className="text-xs text-muted-foreground">{r.pts.toLocaleString()} pts</div>
                  </div>
                  <button
                    disabled={!can}
                    className={`rounded-2xl px-4 py-2 text-xs font-semibold ${
                      can ? "gradient-gold text-primary-foreground shadow-gold" : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {can ? "Redeem" : "Locked"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Free meal spotlight */}
        <section>
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Featured perk
          </div>
          <Link
            to="/app/meal/$id"
            params={{ id: MEALS[0].id }}
            className="surface-card flex overflow-hidden p-0"
          >
            <img src={MEALS[0].image} alt="" className="size-24 object-cover" />
            <div className="flex flex-1 flex-col justify-center p-4">
              <div className="text-xs font-semibold text-primary">10,000 pts</div>
              <div className="mt-0.5 truncate font-display text-sm font-medium">Free {MEALS[0].name}</div>
              <div className="mt-1 text-xs text-muted-foreground">Available now</div>
            </div>
          </Link>
        </section>
      </div>
    </>
  );
}
