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

const EVENT_TYPES = ["Corporate", "Wedding", "Birthday", "Church", "Outdoor", "Office"] as const;
const SERVING_STYLES = ["Buffet", "Plated service", "Food stations", "Drop-off trays"] as const;
const MENU_OPTIONS = [
  "Party Jollof", "Fried Rice", "Ofada & Ayamase", "Egusi", "Efo Riro", "Pepper Soup",
  "Assorted Swallow", "Suya & Asun", "Small chops", "Chapman & Zobo", "Dessert table",
];

function Catering() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [guests, setGuests] = useState(50);
  const [eventType, setEventType] = useState<string>("Corporate");
  const [style, setStyle] = useState<string>("Buffet");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [menu, setMenu] = useState<string[]>(["Party Jollof", "Egusi", "Small chops", "Chapman & Zobo"]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const pricePer = 8500;

  function toggleMenu(m: string) {
    setMenu((prev) => (prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null); setBusy(true);
    try {
      const requestNumber = `CAT-${Date.now().toString().slice(-6)}`;
      const { error: err } = await supabase.from("catering_requests").insert({
        request_number: requestNumber,
        user_id: user?.id ?? null,
        event_type: eventType,
        contact_name: name,
        contact_phone: phone,
        contact_email: email,
        company_name: company || null,
        guest_count: guests,
        event_date: date,
        event_location: location,
        serving_style: style,
        menu_selection: menu,
        budget_kobo: guests * pricePer * 100,
        notes: notes || null,
        status: "requested",
      });
      if (err) throw err;
      setDone(requestNumber);
    } catch (err: any) {
      setError(err?.message ?? "Could not send your request");
    } finally { setBusy(false); }
  }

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
              <Button as="a" href="#quote" size="lg" icon={ArrowRight}>Request a quote</Button>
              {user && <Button as="link" to="/catering-status" size="lg" variant="outlined">My requests</Button>}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-4xl shadow-lux ring-1 ring-border">
            <img src={IMG.catering} alt="Corporate catering spread" width={1600} height={1000} loading="eager" fetchPriority="high" decoding="async" className="size-full object-cover" />
          </div>
        </div>
      </section>

      <section id="quote" className="mx-auto max-w-7xl px-6 md:px-8 py-20">
        <SectionTitle align="center" eyebrow="Request a quotation" title="Plan your event in 30 seconds." />

        {done ? (
          <div className="surface-card mx-auto mt-12 max-w-xl p-10 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-success/15 text-success"><Check className="size-6" /></div>
            <h3 className="mt-5 font-display text-3xl">Request received.</h3>
            <p className="mt-2 text-muted-foreground">
              Reference <span className="font-medium text-foreground">{done}</span>. Our events team will send your quotation within 24 hours.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              {user
                ? <Link to="/catering-status"><Button icon={ArrowRight}>Track request</Button></Link>
                : <Link to="/auth" search={{ redirect: "/catering-status" }}><Button icon={ArrowRight}>Create account to track</Button></Link>}
              <Button variant="outlined" onClick={() => setDone(null)}>New request</Button>
            </div>
          </div>
        ) : (
        <form onSubmit={submit} className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div className="surface-card p-8 md:p-10">
            <label className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><Users className="size-3.5" /> Guests</label>
            <div className="mt-3 flex items-baseline gap-4">
              <div className="font-display text-6xl tabular-nums">{guests}</div>
              <div className="text-muted-foreground">people</div>
            </div>
            <input type="range" min={8} max={800} value={guests} onChange={e => setGuests(+e.target.value)}
              className="mt-6 w-full accent-primary" />
            <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>8</span><span>800</span></div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border p-4">
                <div className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><Calendar className="size-3.5" /> Date</div>
                <input type="date" required value={date} onChange={e => setDate(e.target.value)} className="mt-2 w-full bg-transparent text-sm outline-none" />
              </div>
              <div className="rounded-2xl border border-border p-4">
                <div className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><MapPin className="size-3.5" /> Location</div>
                <input required value={location} onChange={e => setLocation(e.target.value)} placeholder="Ikoyi, Lagos" className="mt-2 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
              </div>
            </div>

            <div className="mt-8">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Event type</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {EVENT_TYPES.map(t => (
                  <Chip key={t} active={eventType === t} onClick={() => setEventType(t)}>{t}</Chip>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Serving style</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {SERVING_STYLES.map(t => (
                  <Chip key={t} active={style === t} onClick={() => setStyle(t)}>{t}</Chip>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Menu selection</div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {MENU_OPTIONS.map(m => (
                  <button key={m} type="button" onClick={() => toggleMenu(m)} aria-pressed={menu.includes(m)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition-all ${menu.includes(m) ? "border-primary bg-primary-soft text-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}>
                    {m}{menu.includes(m) && <Check className="size-4" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Field label="Your name" value={name} onChange={setName} placeholder="Tolu Adeyemi" required />
              <Field label="Phone" value={phone} onChange={setPhone} placeholder="0801 234 5678" required />
              <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="you@company.com" required />
              <Field label="Company (optional)" value={company} onChange={setCompany} placeholder="Terra Capital" />
            </div>

            <label className="mt-4 block">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Anything else?</span>
              <textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)}
                placeholder="Dietary needs, venue access, timing…"
                className="mt-2 w-full rounded-2xl border border-border bg-card p-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary" />
            </label>
          </div>

          <div className="surface-card gradient-noir p-8 md:p-10 text-cream lg:sticky lg:top-24">
            <div className="text-xs uppercase tracking-widest text-cream/60">Estimate</div>
            <div className="mt-3 font-display text-5xl tabular-nums">₦{(guests * pricePer).toLocaleString()}</div>
            <div className="mt-2 text-sm text-cream/60">≈ ₦{pricePer.toLocaleString()} / guest · {style.toLowerCase()} · {guests} guests</div>
            <div className="my-8 border-t border-cream/10" />
            <ul className="space-y-3 text-sm">
              {["Jollof, fried rice, protein selection","2 soups + swallow of choice","Small chops & finger food","Chapman & zobo","On-site chef & servers"].map(x=>(
                <li key={x} className="flex items-center gap-3"><span className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground"><Star className="size-3 fill-current"/></span>{x}</li>
              ))}
            </ul>
            {error && <div className="mt-6 rounded-xl bg-destructive/20 px-3 py-2 text-xs text-cream">{error}</div>}
            <Button type="submit" size="lg" className="mt-8 w-full" icon={ArrowRight} disabled={busy}>
              {busy ? "Sending…" : "Send request"}
            </Button>
            <p className="mt-4 text-xs text-cream/50">Final quotation confirmed by our events team within 24 hours.</p>
          </div>
        </form>
        )}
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

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`h-10 rounded-2xl px-4 text-sm font-medium transition-all ${active ? "gradient-gold text-primary-foreground shadow-gold" : "border border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
      {children}
    </button>
  );
}

function Field({ label, value, onChange, ...rest }: any) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <input {...rest} value={value} onChange={(e) => onChange(e.target.value)}
        className="mt-2 h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary" />
    </label>
  );
}
