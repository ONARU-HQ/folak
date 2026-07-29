import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader, Badge, Button, IMG } from "@/components/folak/ui";
import { RotateCcw, Star, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/_authenticated/orders")({
  component: Orders,
  head: () => ({
    meta: [
      { title: "Previous orders — Folak" },
      { name: "description", content: "Everything you've ordered from Folak, ready to re-order in one tap." },
      { property: "og:title", content: "Previous orders — Folak" },
      { property: "og:description", content: "Your Folak order history." },
    ],
  }),
});

const HISTORY = [
  { id: "FLK-8241", date: "Today · 6:14 PM", items: "Party Jollof ×2 · Chapman · Small Chops", total: 18400, status: "In transit", tone: "gold", img: IMG.hero },
  { id: "FLK-8102", date: "Yesterday · 1:22 PM", items: "Egusi & Pounded Yam", total: 9200, status: "Delivered", tone: "success", img: IMG.egusi },
  { id: "FLK-7989", date: "12 Mar · 7:45 PM", items: "Yaji Suya Platter · Chapman", total: 10600, status: "Delivered", tone: "success", img: IMG.suya },
  { id: "FLK-7810", date: "8 Mar · 6:02 PM", items: "Efo Riro & Semo", total: 8800, status: "Delivered", tone: "success", img: IMG.swallow },
] as const;

function Orders() {
  return (
    <PageShell>
      <PageHeader eyebrow="Orders" title="Everything you've ordered." description="Re-order any favourite in a single tap — same chef, same warmth." />
      <section className="mx-auto max-w-5xl px-6 md:px-8 pb-20 space-y-4">
        {HISTORY.map(o => (
          <div key={o.id} className="surface-card p-5 hover-lift">
            <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5">
              <img src={o.img} alt="" loading="lazy" className="size-20 rounded-2xl object-cover"/>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={o.tone as any}>{o.status}</Badge>
                  <span className="text-xs text-muted-foreground font-mono">#{o.id}</span>
                </div>
                <div className="mt-2 font-display text-lg truncate">{o.items}</div>
                <div className="mt-1 text-xs text-muted-foreground">{o.date}</div>
              </div>
              <div className="hidden sm:flex flex-col items-end gap-2">
                <div className="font-display text-xl tabular-nums">₦{o.total.toLocaleString()}</div>
                <div className="flex gap-2">
                  {o.status === "Delivered" ? (
                    <>
                      <Button size="sm" variant="outlined" icon={Star}>Rate</Button>
                      <Button size="sm" icon={RotateCcw}>Re-order</Button>
                    </>
                  ) : (
                    <Link to="/tracking"><Button size="sm" icon={ArrowRight}>Track</Button></Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </PageShell>
  );
}
