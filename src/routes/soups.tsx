import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell, PageHeader, Button, Badge, SectionTitle, IMG } from "@/components/folak/ui";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Soup, Snowflake, Truck, Check, ArrowRight, Calendar, MapPin, Users } from "lucide-react";

export const Route = createFileRoute("/soups")({
  component: BulkSoups,
  head: () => ({
    meta: [
      { title: "Bulk Soup Orders & Family Packs — Folak" },
      { name: "description", content: "Order Nigerian soups in bulk — egusi, ogbono, efo riro, banga — cooked in our kitchen, chilled, packed in litres and delivered across Lagos." },
      { property: "og:title", content: "Bulk Soup Orders — Folak" },
      { property: "og:description", content: "Slow-cooked Nigerian soups by the litre, for homes, offices and events." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const SOUPS = [
  { k: "Egusi", d: "Melon seed, spinach, assorted protein.", img: IMG.egusi, per: 9500 },
  { k: "Ogbono", d: "Deep, drawy, smoked fish and beef.", img: IMG.egusi, per: 9500 },
  { k: "Efo Riro", d: "Shredded greens, pepper base, ponmo.", img: IMG.egusi, per: 9000 },
  { k: "Banga", d: "Palm fruit concentrate, catfish, banga spice.", img: IMG.catering, per: 11000 },
  { k: "Afang", d: "Afang leaf, waterleaf, periwinkle.", img: IMG.catering, per: 11500 },
  { k: "Oha", d: "Oha leaf, cocoyam thickened, assorted.", img: IMG.egusi, per: 10500 },
  { k: "Pepper Soup", d: "Goat or catfish, clean aromatic broth.", img: IMG.suya, per: 10000 },
  { k: "Vegetable Soup", d: "Ugu and waterleaf, richly seasoned.", img: IMG.egusi, per: 9000 },
] as const;

const SIZES = [
  { k: "Family Pack · 1.5L", litres: 1.5, note: "Feeds 4–6" },
  { k: "Party Pack · 5L", litres: 5, note: "Feeds 15–20" },
  { k: "Bulk Pot · 10L", litres: 10, note: "Feeds 30–40" },
  { k: "Event Pot · 25L", litres: 25, note: "Feeds 80–100" },
] as const;

const SWALLOWS = ["Pounded yam", "Semo", "Eba (garri)", "Amala", "Fufu", "No swallow"] as const;

function BulkSoups() {
  const { user } = useAuth();
  const [picked, setPicked] = useState<string[]>(["Egusi"]);
  const [size, setSize] = useState<string>(SIZES[1].k);
  const [qty, setQty] = useState(2);
  const [swallow, setSwallow] = useState<string>("Pounded yam");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(user?.email ?? "");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const litres = SIZES.find((s) => s.k === size)?.litres ?? 5;
  const estimate = useMemo(() => {
    const avgPerLitre = picked.length
      ? picked.reduce((a, k) => a + (SOUPS.find((s) => s.k === k)?.per ?? 9500), 0) / picked.length
      : 9500;
    return Math.round(avgPerLitre * litres * qty);
  }, [picked, litres, qty]);

  function toggle(k: string) {
    setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!picked.length) { setError("Pick at least one soup"); return; }
    setError(null); setBusy(true);
    try {
      const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
      const requestNumber = `SOUP-${Date.now().toString(36).slice(-5).toUpperCase()}-${rand}`;
      const { error: err } = await supabase.from("catering_requests").insert({
        request_number: requestNumber,
        user_id: user?.id ?? null,
        event_type: "Bulk soup order",
        contact_name: name,
        contact_phone: phone,
        contact_email: email,
        guest_count: Math.max(1, Math.round(litres * qty * 4)),
        event_date: date,
        event_location: location,
        serving_style: "Drop-off (chilled packs)",
        menu_selection: { soups: picked, size, quantity: qty, swallow },
        budget_kobo: estimate * 100,
        notes: notes || null,
        status: "requested",
      });
      if (err) throw err;
      setDone(requestNumber);
    } catch (err: any) {
      setError(err?.message ?? "Could not send your order");
    } finally { setBusy(false); }
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Bulk soup orders"
        title="Soup by the litre."
        description="Slow-cooked in the Folak kitchen, chilled and packed in sealed litre tubs — for family freezers, office kitchens and full events."
      >
        <div className="flex flex-wrap gap-3">
          <Button as="a" href="#order" size="lg" icon={ArrowRight}>Start a bulk order</Button>
          {user && <Button as="link" to="/catering-status" size="lg" variant="outlined">My orders</Button>}
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-6 md:px-8 py-14">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { i: Soup, t: "Cooked in one kitchen", c: "Same recipe, same standard, every single pot." },
            { i: Snowflake, t: "Chilled & sealed", c: "Litre tubs, blast-chilled, freezer-ready for 6 weeks." },
            { i: Truck, t: "Delivered cold", c: "Temperature-controlled drop-off across Lagos." },
          ].map((f) => (
            <div key={f.t} className="surface-card p-7">
              <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary"><f.i className="size-5" /></span>
              <h3 className="mt-4 font-display text-lg font-medium">{f.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.c}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 md:px-8 pb-6">
        <SectionTitle eyebrow="The pot list" title="Choose your soups" description="Tap to add. Prices shown are per litre — mix as many as you like." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SOUPS.map((s) => {
            const on = picked.includes(s.k);
            return (
              <button
                key={s.k}
                type="button"
                onClick={() => toggle(s.k)}
                aria-pressed={on}
                className={`surface-card overflow-hidden p-0 text-left transition-all hover-lift ${on ? "ring-2 ring-primary" : ""}`}
              >
                <div className="relative aspect-4/3 overflow-hidden bg-muted">
                  <img src={s.img} alt={`${s.k} soup`} loading="lazy" decoding="async" className="size-full object-cover" />
                  {on && (
                    <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold">
                      <Check className="size-4" />
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-medium">{s.k}</h3>
                    <span className="shrink-0 text-sm tabular-nums text-muted-foreground">₦{s.per.toLocaleString()}/L</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section id="order" className="mx-auto max-w-7xl px-6 md:px-8 py-16">
        <SectionTitle align="center" eyebrow="Bulk order" title="Tell us how much, and when." />

        {done ? (
          <div className="surface-card mx-auto mt-12 max-w-xl p-10 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-success/15 text-success"><Check className="size-6" /></div>
            <h3 className="mt-5 font-display text-3xl">Order received.</h3>
            <p className="mt-2 text-muted-foreground">
              Reference <span className="font-medium text-foreground">{done}</span>. We'll confirm your pots and delivery slot within a few hours.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              {user
                ? <Link to="/catering-status"><Button icon={ArrowRight}>Track order</Button></Link>
                : <Link to="/auth" search={{ redirect: "/catering-status" }}><Button icon={ArrowRight}>Create account to track</Button></Link>}
              <Button variant="outlined" onClick={() => setDone(null)}>New order</Button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
            <div className="surface-card p-8 md:p-10">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Pack size</div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {SIZES.map((s) => (
                  <button key={s.k} type="button" onClick={() => setSize(s.k)}
                    className={`rounded-2xl border p-4 text-left transition-all ${size === s.k ? "border-primary bg-primary-soft" : "border-border hover:border-primary"}`}>
                    <div className="text-sm font-medium">{s.k}</div>
                    <div className="text-xs text-muted-foreground">{s.note}</div>
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <label className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><Users className="size-3.5" /> How many packs</label>
                <div className="mt-3 flex items-baseline gap-4">
                  <div className="font-display text-6xl tabular-nums">{qty}</div>
                  <div className="text-muted-foreground">× {size}</div>
                </div>
                <input type="range" min={1} max={20} value={qty} onChange={(e) => setQty(+e.target.value)} className="mt-6 w-full accent-primary" />
                <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>1</span><span>20</span></div>
              </div>

              <div className="mt-8">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Add swallow</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SWALLOWS.map((s) => (
                    <button key={s} type="button" onClick={() => setSwallow(s)}
                      className={`h-10 rounded-full px-4 text-sm transition-all ${swallow === s ? "gradient-gold text-primary-foreground shadow-gold" : "border border-border text-muted-foreground hover:text-foreground"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border p-4">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><Calendar className="size-3.5" /> Delivery date</div>
                  <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 w-full bg-transparent text-sm outline-none" />
                </div>
                <div className="rounded-2xl border border-border p-4">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><MapPin className="size-3.5" /> Delivery address</div>
                  <input required value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Lekki Phase 1, Lagos" className="mt-2 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="h-12 rounded-2xl border border-border bg-card px-4 text-sm outline-none focus:border-primary" />
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" className="h-12 rounded-2xl border border-border bg-card px-4 text-sm outline-none focus:border-primary" />
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="h-12 rounded-2xl border border-border bg-card px-4 text-sm outline-none focus:border-primary sm:col-span-2" />
                <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Protein preferences, spice level, freezer instructions…" className="rounded-2xl border border-border bg-card p-4 text-sm outline-none focus:border-primary sm:col-span-2" />
              </div>
            </div>

            <aside className="surface-card p-8 lg:sticky lg:top-28">
              <Badge tone="gold" dot={false}>Estimate</Badge>
              <div className="mt-4 font-display text-5xl tabular-nums">₦{estimate.toLocaleString()}</div>
              <p className="mt-2 text-sm text-muted-foreground">
                {qty} × {size} · {picked.length ? picked.join(", ") : "no soup selected yet"}
              </p>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                {["Cooked to order, never reheated stock", "Sealed litre tubs, labelled and dated", "Chilled delivery across Lagos", "Invoice available for corporate accounts"].map((l) => (
                  <li key={l} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{l}</li>
                ))}
              </ul>
              {error && <p className="mt-5 text-sm text-destructive">{error}</p>}
              <Button type="submit" size="lg" className="mt-6 w-full" icon={ArrowRight} disabled={busy}>
                {busy ? "Sending…" : "Place bulk order"}
              </Button>
              <p className="mt-3 text-xs text-muted-foreground">Final pricing confirmed by our kitchen before payment.</p>
            </aside>
          </form>
        )}
      </section>
    </PageShell>
  );
}
