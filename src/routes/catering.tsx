import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { PageShell, PageHeader, Button, Badge, SectionTitle, IMG } from "@/components/folak/ui";
import { Users, Calendar, MapPin, ArrowRight, ShieldCheck, Star, Check } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/catering")({
  component: Catering,
  head: () => ({
    meta: [
      { title: "Corporate Catering — Folak" },
      { name: "description", content: "Bespoke Nigerian catering for 8 to 800 — board lunches, offsites, weddings and owambe." },
      { property: "og:title", content: "Corporate Catering — Folak" },
      { property: "og:description", content: "Bespoke Nigerian catering for 8 to 800." },
    ],
  }),
});

function Catering() {
  const [guests, setGuests] = useState(50);
  const pricePer = 8500;
  return (
    <PageShell>
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 gradient-warm" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 md:px-8 py-20 md:py-28 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <Badge tone="gold" dot={false}><ShieldCheck className="size-3" /> Trusted by 40+ Lagos teams</Badge>
            <h1 className="mt-5 font-display text-5xl md:text-7xl font-medium tracking-tight">Nigerian catering, <em className="text-primary">quietly luxurious.</em></h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground leading-relaxed">Board lunches. Offsites. Weddings. From a private brunch for 8 to a 500-guest owambe — cooked, styled, served.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" icon={ArrowRight}>Request a quote</Button>
              <Button size="lg" variant="outlined">Book tasting</Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-4xl shadow-lux ring-1 ring-border">
            <img src={IMG.catering} alt="Corporate catering spread" width={1600} height={1000} loading="eager" fetchPriority="high" decoding="async" className="size-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-8 py-20">
        <SectionTitle align="center" eyebrow="Instant estimate" title="Plan your event in 30 seconds." />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="surface-card p-8 md:p-10">
            <label className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><Users className="size-3.5" /> Guests</label>
            <div className="mt-3 flex items-baseline gap-4">
              <div className="font-display text-6xl tabular-nums">{guests}</div>
              <div className="text-muted-foreground">people</div>
            </div>
            <input type="range" min={8} max={500} value={guests} onChange={e => setGuests(+e.target.value)}
              className="mt-6 w-full accent-primary" />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>8</span><span>500</span></div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border p-4">
                <div className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><Calendar className="size-3.5" /> Date</div>
                <input type="date" className="mt-2 w-full bg-transparent text-sm outline-none" />
              </div>
              <div className="rounded-2xl border border-border p-4">
                <div className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><MapPin className="size-3.5" /> Location</div>
                <input placeholder="Ikoyi, Lagos" className="mt-2 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
              </div>
            </div>
          </div>

          <div className="surface-card gradient-noir p-8 md:p-10 text-cream">
            <div className="text-xs uppercase tracking-widest text-cream/60">Estimate</div>
            <div className="mt-3 font-display text-5xl tabular-nums">₦{(guests * pricePer).toLocaleString()}</div>
            <div className="mt-2 text-sm text-cream/60">≈ ₦{pricePer.toLocaleString()} / guest · full menu + service</div>
            <div className="my-8 border-t border-cream/10" />
            <ul className="space-y-3 text-sm">
              {["Jollof, fried rice, protein selection","2 soups + swallow of choice","Small chops & finger food","Chapman & zobo","On-site chef & servers"].map(x=>(
                <li key={x} className="flex items-center gap-3"><span className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground"><Star className="size-3 fill-current"/></span>{x}</li>
              ))}
            </ul>
            <Button size="lg" className="mt-8 w-full" icon={ArrowRight}>Send request</Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-8 py-20 border-t border-border/60">
        <SectionTitle align="center" eyebrow="In their words" title="Teams that trust Folak." />
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {["Terra Capital","Lumen Health","Odogwu Group","Ninth Studios","Kite Digital","Palm & Rye"].map(n => (
            <div key={n} className="surface-card p-6 text-center font-display text-xl text-muted-foreground hover-lift">{n}</div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
