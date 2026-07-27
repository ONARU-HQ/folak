import { createFileRoute } from "@tanstack/react-router";
import { AppBackBar } from "@/components/folak/app-shell";
import { Bike, Gift, Sparkles, Tag, ChefHat } from "lucide-react";

export const Route = createFileRoute("/app/notifications")({
  component: Notifications,
  head: () => ({
    meta: [
      { title: "Notifications — Folak" },
      { name: "description", content: "Order updates, rewards and Folak drops." },
      { property: "og:title", content: "Notifications — Folak" },
      { property: "og:description", content: "Order updates and Folak drops." },
    ],
  }),
});

const GROUPS = [
  {
    when: "Today",
    items: [
      { i: Bike, l: "Emeka is 5 minutes away", t: "6:56 PM", body: "Order #FLK-8241 · Please meet at the gate.", unread: true, tone: "gold" as const },
      { i: ChefHat, l: "Kitchen has started your order", t: "6:18 PM", body: "Party Jollof ×2 · Chapman", unread: true, tone: "gold" as const },
      { i: Gift, l: "You earned 240 Folak points", t: "6:12 PM", body: "Redeem 10,000 pts for a free meal.", unread: false, tone: "success" as const },
    ],
  },
  {
    when: "Yesterday",
    items: [
      { i: Tag, l: "SUNDAY30 unlocked", t: "12:04 PM", body: "30% off swallow this weekend only.", unread: false, tone: "info" as const },
      { i: Sparkles, l: "New drop: Ofada Sauce", t: "9:41 AM", body: "Slow-cooked with locust bean and palm oil.", unread: false, tone: "info" as const },
    ],
  },
];

function Notifications() {
  return (
    <>
      <AppBackBar title="Notifications" right={<button className="text-xs font-semibold text-primary">Mark all</button>} />
      <div className="px-5 pb-8 space-y-6">
        {GROUPS.map((g) => (
          <section key={g.when}>
            <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {g.when}
            </div>
            <div className="space-y-2">
              {g.items.map((n, i) => (
                <div
                  key={i}
                  className={`flex gap-3 rounded-2xl border p-4 ${n.unread ? "border-primary/40 bg-primary-soft/40" : "border-border bg-card"}`}
                >
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-2xl ${
                      n.tone === "gold"
                        ? "gradient-gold text-primary-foreground shadow-gold"
                        : n.tone === "success"
                        ? "bg-success/12 text-success"
                        : "bg-info/12 text-info"
                    }`}
                  >
                    <n.i className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="truncate text-sm font-semibold">{n.l}</div>
                      <div className="shrink-0 text-[10px] text-muted-foreground">{n.t}</div>
                    </div>
                    <div className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{n.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
