import { createFileRoute, Link } from "@tanstack/react-router";
import { AppBackBar, StickyCTA } from "@/components/folak/app-shell";
import { ChefHat, Bike, PackageCheck, Home, Phone, MessageSquare, MapPin } from "lucide-react";

export const Route = createFileRoute("/app/tracking")({
  component: Tracking,
  head: () => ({
    meta: [
      { title: "Order tracking — Folak" },
      { name: "description", content: "Track your Folak order in real time." },
      { property: "og:title", content: "Order tracking — Folak" },
      { property: "og:description", content: "Track your Folak order in real time." },
    ],
  }),
});

const STEPS = [
  { i: ChefHat, l: "Cooking in Folak Kitchen", t: "6:18 PM", done: true },
  { i: PackageCheck, l: "Packed & sealed", t: "6:34 PM", done: true },
  { i: Bike, l: "Rider on the way", t: "6:41 PM", done: true, active: true },
  { i: Home, l: "Arrived", t: "≈ 7:02 PM", done: false },
] as const;

function Tracking() {
  return (
    <>
      <AppBackBar title="Order #FLK-8241" />

      {/* Map illustration */}
      <div className="relative mx-5 h-56 overflow-hidden rounded-3xl bg-card shadow-lux ring-1 ring-border/60">
        <svg viewBox="0 0 400 220" className="absolute inset-0 size-full">
          <defs>
            <linearGradient id="g" x1="0" x2="1">
              <stop offset="0" stopColor="oklch(0.82 0.13 82)" />
              <stop offset="1" stopColor="oklch(0.68 0.16 62)" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="oklch(0.19 0.015 55)" />
          <path d="M 20 40 L 380 60" stroke="oklch(0.27 0.02 55)" strokeWidth="18" fill="none" />
          <path d="M 40 200 L 360 180" stroke="oklch(0.27 0.02 55)" strokeWidth="18" fill="none" />
          <path d="M 100 20 L 120 220" stroke="oklch(0.27 0.02 55)" strokeWidth="14" fill="none" />
          <path d="M 280 20 L 300 220" stroke="oklch(0.27 0.02 55)" strokeWidth="14" fill="none" />
          <path d="M 70 170 C 150 150, 220 120, 320 60" stroke="url(#g)" strokeWidth="4" strokeDasharray="6 6" fill="none" />
        </svg>
        <div className="absolute left-[16%] top-[70%] -translate-x-1/2 -translate-y-1/2">
          <div className="grid size-10 place-items-center rounded-full bg-warm-black text-cream shadow-lux">
            <ChefHat className="size-4" />
          </div>
        </div>
        <div className="absolute left-[78%] top-[24%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <span className="absolute inset-0 -m-2 animate-ping rounded-full bg-primary/40" />
            <div className="relative grid size-11 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold">
              <MapPin className="size-5" />
            </div>
          </div>
        </div>
      </div>

      {/* ETA */}
      <section className="mt-5 px-5">
        <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Arriving in
        </div>
        <div className="mt-1 flex items-baseline gap-2">
          <div className="font-display text-5xl font-medium tabular-nums">18</div>
          <div className="text-muted-foreground">min</div>
          <div className="ml-auto rounded-full bg-success/12 px-3 py-1 text-xs font-semibold text-success">
            On time
          </div>
        </div>
      </section>

      {/* Rider */}
      <div className="mx-5 mt-5 surface-card flex items-center gap-4 p-4">
        <img
          alt=""
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&auto=format&fit=crop"
          className="size-12 rounded-2xl object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold">Emeka O.</div>
          <div className="truncate text-xs text-muted-foreground">Rider · Yamaha · 2.4 km away</div>
        </div>
        <button aria-label="Message" className="grid size-11 place-items-center rounded-2xl bg-secondary">
          <MessageSquare className="size-5" />
        </button>
        <button aria-label="Call" className="grid size-11 place-items-center rounded-2xl gradient-gold text-primary-foreground shadow-gold">
          <Phone className="size-5" />
        </button>
      </div>

      {/* Timeline */}
      <section className="mt-6 px-5 pb-40">
        <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Progress
        </div>
        <div className="relative pl-6">
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border" />
          <div className="space-y-4">
            {STEPS.map((s, i) => (
              <div key={i} className="relative flex items-start gap-4">
                <div
                  className={`absolute -left-6 grid size-6 place-items-center rounded-full ${
                    s.done
                      ? "gradient-gold text-primary-foreground shadow-gold"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  <s.i className="size-3" />
                </div>
                <div className="min-w-0 flex-1 pl-2">
                  <div className={`text-sm ${(s as any).active ? "font-semibold text-primary" : s.done ? "font-medium" : "text-muted-foreground"}`}>
                    {s.l}
                  </div>
                  <div className="text-xs text-muted-foreground">{s.t}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StickyCTA>
        <Link
          to="/app"
          className="flex items-center justify-center rounded-2xl bg-secondary px-5 py-4 text-sm font-semibold"
        >
          Back to home
        </Link>
      </StickyCTA>
    </>
  );
}
