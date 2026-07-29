import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader, Button, Badge } from "@/components/folak/ui";
import { MapPin, CreditCard, Bell, ShieldCheck, LogOut, Heart, Package, ChevronRight, Settings } from "lucide-react";

export const Route = createFileRoute("/_authenticated/profile")({
  component: Profile,
  head: () => ({
    meta: [
      { title: "Profile — Folak" },
      { name: "description", content: "Manage your addresses, payments, notifications and preferences." },
      { property: "og:title", content: "Profile — Folak" },
      { property: "og:description", content: "Your Folak account." },
    ],
  }),
});

function Profile() {
  return (
    <PageShell>
      <PageHeader eyebrow="Account" title="Hello, Adaeze." description="Your saved addresses, wallet, and preferences — all in one warm place.">
        <Badge tone="gold" dot={false}><ShieldCheck className="size-3"/> Folak VIP · 12 orders</Badge>
      </PageHeader>
      <section className="mx-auto max-w-6xl px-6 md:px-8 pb-20">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="surface-card p-4 h-fit">
            <div className="flex items-center gap-3 p-3">
              <div className="grid size-12 place-items-center rounded-2xl gradient-gold text-primary-foreground font-display text-lg shadow-gold">A</div>
              <div>
                <div className="font-medium">Adaeze O.</div>
                <div className="text-xs text-muted-foreground">adaeze@folak.co</div>
              </div>
            </div>
            <nav className="mt-3 space-y-1">
              {[
                { i: Package, l: "Previous orders", to: "/orders", active: false },
                { i: Heart, l: "Wishlist", to: "/wishlist" },
                { i: MapPin, l: "Addresses", to: "/profile" },
                { i: CreditCard, l: "Payments", to: "/profile" },
                { i: Bell, l: "Notifications", to: "/profile" },
                { i: Settings, l: "Preferences", to: "/profile" },
              ].map(x => (
                <Link key={x.l} to={x.to} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                  <x.i className="size-4"/> <span className="flex-1">{x.l}</span> <ChevronRight className="size-4"/>
                </Link>
              ))}
              <button className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                <LogOut className="size-4"/> Sign out
              </button>
            </nav>
          </aside>

          <div className="space-y-6">
            <div className="surface-card p-6 md:p-8 gradient-noir text-cream">
              <div className="text-xs uppercase tracking-widest text-cream/60">Folak wallet</div>
              <div className="mt-3 font-display text-5xl tabular-nums">₦48,200</div>
              <div className="mt-6 flex gap-3">
                <Button variant="primary" size="md">Top up</Button>
                <Button variant="outlined" size="md" className="border-cream/20 text-cream hover:bg-cream/10 hover:text-cream hover:border-cream/40">Transactions</Button>
              </div>
            </div>

            <div className="surface-card p-6 md:p-8">
              <h2 className="mb-5 font-display text-2xl">Saved addresses</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { l: "Home", a: "12B Admiralty Way, Lekki Phase 1", def: true },
                  { l: "Work", a: "14th floor, Alliance Tower, VI", def: false },
                ].map(x => (
                  <div key={x.l} className="rounded-2xl border border-border p-4 hover-lift">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm font-medium"><MapPin className="size-4 text-primary"/> {x.l}</div>
                      {x.def && <Badge tone="gold" dot={false}>Default</Badge>}
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">{x.a}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-card p-6 md:p-8">
              <h2 className="mb-5 font-display text-2xl">Payment methods</h2>
              <div className="space-y-3">
                {[{n:"Visa · •••• 4829",d:"Expires 09/28"},{n:"Bank transfer",d:"GTBank"}].map(p=>(
                  <div key={p.n} className="flex items-center gap-4 rounded-2xl border border-border p-4">
                    <div className="grid size-10 place-items-center rounded-2xl bg-primary-soft text-primary"><CreditCard className="size-5"/></div>
                    <div className="flex-1"><div className="text-sm font-medium">{p.n}</div><div className="text-xs text-muted-foreground">{p.d}</div></div>
                    <button className="text-xs font-medium text-muted-foreground hover:text-destructive">Remove</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
