import { createFileRoute, Link } from "@tanstack/react-router";
import { AppTopBar } from "@/components/folak/app-shell";
import { IMG } from "@/components/folak/ui";
import { RotateCcw, ArrowRight, Star } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/app/orders")({
  component: Orders,
  head: () => ({
    meta: [
      { title: "Past orders — Folak" },
      { name: "description", content: "Every Folak order, ready to re-order in one tap." },
      { property: "og:title", content: "Past orders — Folak" },
      { property: "og:description", content: "Every Folak order." },
    ],
  }),
});

const HISTORY = [
  { id: "FLK-8241", date: "Today · 6:14 PM", items: "Party Jollof ×2 · Chapman · Small Chops", total: 21500, status: "In transit", tone: "gold", img: IMG.hero, active: true },
  { id: "FLK-8102", date: "Yesterday · 1:22 PM", items: "Egusi & Pounded Yam", total: 9200, status: "Delivered", tone: "success", img: IMG.egusi },
  { id: "FLK-7989", date: "12 Mar · 7:45 PM", items: "Yaji Suya Platter · Chapman", total: 10600, status: "Delivered", tone: "success", img: IMG.suya },
  { id: "FLK-7810", date: "8 Mar · 6:02 PM", items: "Efo Riro & Semo", total: 8800, status: "Delivered", tone: "success", img: IMG.swallow },
];

function Orders() {
  const [tab, setTab] = useState<"active" | "past">("active");
  const items = HISTORY.filter((h) => (tab === "active" ? h.active : !h.active));
  return (
    <>
      <AppTopBar />
      <section className="px-5">
        <h1 className="font-display text-3xl font-medium leading-tight">Your orders</h1>
        <p className="mt-1 text-sm text-muted-foreground">Re-order any favourite in one tap.</p>

        <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl bg-secondary p-1">
          {(["active", "past"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-xl py-2.5 text-sm font-medium capitalize transition-all ${
                tab === t ? "bg-background shadow-soft" : "text-muted-foreground"
              }`}
            >
              {t === "active" ? "Active" : "History"}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-5 px-5 space-y-3">
        {items.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            Nothing here yet.
          </div>
        )}
        {items.map((o) => (
          <div key={o.id} className="surface-card overflow-hidden p-0">
            <div className="flex gap-4 p-4">
              <img src={o.img} alt="" className="size-20 shrink-0 rounded-2xl object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      o.tone === "gold" ? "bg-primary-soft text-primary" : "bg-success/12 text-success"
                    }`}
                  >
                    <span className={`size-1.5 rounded-full ${o.tone === "gold" ? "bg-primary" : "bg-success"}`} />
                    {o.status}
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground">#{o.id}</span>
                </div>
                <div className="mt-1.5 line-clamp-2 text-sm font-medium">{o.items}</div>
                <div className="mt-0.5 text-[11px] text-muted-foreground">{o.date}</div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-border/60 px-4 py-3">
              <div className="font-display text-base tabular-nums">₦{o.total.toLocaleString()}</div>
              {o.active ? (
                <Link
                  to="/app/tracking"
                  className="inline-flex items-center gap-2 rounded-full gradient-gold px-4 py-2 text-xs font-semibold text-primary-foreground shadow-gold"
                >
                  Track <ArrowRight className="size-3.5" />
                </Link>
              ) : (
                <div className="flex gap-2">
                  <button className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-2 text-xs font-semibold">
                    <Star className="size-3.5" /> Rate
                  </button>
                  <button className="inline-flex items-center gap-1.5 rounded-full gradient-gold px-4 py-2 text-xs font-semibold text-primary-foreground shadow-gold">
                    <RotateCcw className="size-3.5" /> Re-order
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
