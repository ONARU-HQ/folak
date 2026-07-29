import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Button, Badge, IMG } from "@/components/folak/ui";
import { CheckCircle2, ChefHat, Package, Bike, Phone, MessageSquare } from "lucide-react";

export const Route = createFileRoute("/_authenticated/tracking")({
  component: Tracking,
  head: () => ({
    meta: [
      { title: "Track your order — Folak" },
      { name: "description", content: "Live tracking for your Folak order — from kitchen to door." },
      { property: "og:title", content: "Track your order — Folak" },
      { property: "og:description", content: "Live tracking from kitchen to door." },
    ],
  }),
});

function Tracking() {
  const steps = [
    { i: CheckCircle2, l: "Order confirmed", t: "6:14 PM", done: true },
    { i: ChefHat, l: "Folak Kitchen is cooking", t: "6:18 PM", done: true },
    { i: Package, l: "Packed & sealed warm", t: "6:34 PM", done: true, current: true },
    { i: Bike, l: "Rider on the way", t: "Est. 6:52 PM", done: false },
  ];
  return (
    <PageShell>
      <PageHeader eyebrow="Order #FLK-8241" title="Arriving in 18 min." description="Folak Kitchen packed your Party Jollof at 6:34 PM. Sit tight — it's on the move.">
        <Badge tone="success" dot={false}><CheckCircle2 className="size-3"/> Order placed</Badge>
      </PageHeader>
      <section className="mx-auto max-w-6xl px-6 md:px-8 pb-20">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Map placeholder */}
          <div className="surface-card p-0 overflow-hidden">
            <div className="relative aspect-[4/3] gradient-warm">
              <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 25% 30%, oklch(0.72 0.15 68 / 0.15) 0%, transparent 40%), radial-gradient(circle at 70% 70%, oklch(0.62 0.13 155 / 0.15) 0%, transparent 40%)" }}/>
              {/* grid lines */}
              <svg className="absolute inset-0 size-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-muted-foreground"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#g)"/>
              </svg>
              {/* route line */}
              <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" preserveAspectRatio="none">
                <path d="M 60 240 Q 180 200 220 140 T 340 60" fill="none" stroke="url(#lineg)" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 8"/>
                <defs>
                  <linearGradient id="lineg" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="oklch(0.62 0.17 62)"/>
                    <stop offset="100%" stopColor="oklch(0.82 0.13 82)"/>
                  </linearGradient>
                </defs>
              </svg>
              {/* pins */}
              <div className="absolute" style={{ left: "13%", top: "78%" }}>
                <div className="grid size-11 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold pulse-ring"><Bike className="size-5"/></div>
              </div>
              <div className="absolute" style={{ right: "12%", top: "15%" }}>
                <div className="grid size-10 place-items-center rounded-full bg-warm-black text-cream shadow-lux">🏠</div>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-t border-border p-5">
              <div className="grid size-12 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold font-display text-lg">B</div>
              <div className="min-w-0">
                <div className="font-medium truncate">Bidemi — your rider</div>
                <div className="text-xs text-muted-foreground truncate">Yamaha NMax · KJA-234-AB · 4.9★</div>
              </div>
              <div className="flex gap-2">
                <button aria-label="Call" className="grid size-11 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><Phone className="size-4"/></button>
                <button aria-label="Message" className="grid size-11 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><MessageSquare className="size-4"/></button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="surface-card p-6 md:p-8">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Live status</div>
              <div className="mt-2 font-display text-4xl">18 min</div>
              <div className="mt-1 text-sm text-muted-foreground">Arriving at 6:52 PM</div>
              <div className="mt-6 h-1.5 rounded-full bg-secondary overflow-hidden">
                <div className="h-full w-3/4 gradient-gold rounded-full"/>
              </div>
              <ol className="mt-8 relative space-y-6 border-l border-border pl-6">
                {steps.map((s,i)=>(
                  <li key={i} className="relative">
                    <div className={`absolute -left-[33px] grid size-6 place-items-center rounded-full ring-4 ring-background ${s.done ? "gradient-gold text-primary-foreground" : "bg-secondary text-muted-foreground"} ${s.current ? "pulse-ring" : ""}`}>
                      <s.i className="size-3"/>
                    </div>
                    <div className={`text-sm font-medium ${s.done ? "text-foreground" : "text-muted-foreground"}`}>{s.l}</div>
                    <div className="text-xs text-muted-foreground">{s.t}</div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="surface-card p-6 flex items-center gap-4">
              <img src={IMG.hero} alt="" loading="lazy" className="size-16 rounded-2xl object-cover"/>
              <div className="min-w-0 flex-1">
                <div className="font-medium truncate">Smoky Party Jollof ×2</div>
                <div className="text-xs text-muted-foreground">+ Chapman · Small Chops</div>
              </div>
              <div className="font-display tabular-nums">₦18,400</div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
