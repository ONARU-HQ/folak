import { createFileRoute } from "@tanstack/react-router";
import {
  PageShell, Button, Badge, SectionTitle, MealCard, MEALS, IMG,
  ArrowRight, Sparkles, Star, Clock,
} from "@/components/folak/ui";
import {
  ChefHat, Package, Bike, ShieldCheck, Apple, Smartphone, Plus, Minus,
  Utensils, Leaf, Flame, MapPin,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    meta: [
      { title: "Folak — Premium Nigerian Homemade Food, Delivered Warm" },
      { name: "description", content: "Small-batch Nigerian meals from verified home chefs. Jollof, egusi, suya, swallow — delivered warm across Lagos." },
      { property: "og:title", content: "Folak — Premium Nigerian Homemade Food" },
      { property: "og:description", content: "Small-batch Nigerian meals delivered warm across Lagos." },
    ],
    links: [
      { rel: "preload", as: "image", href: IMG.hero, fetchpriority: "high" },
    ],
  }),
});

function Landing() {
  return (
    <PageShell>
      <Hero />
      <FeaturedMeals />
      <TodaysMenu />
      <HowItWorks />
      <Testimonials />
      <CorporateCatering />
      <DownloadApp />
      <FAQ />
    </PageShell>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 gradient-warm" />
      <div className="absolute -right-40 -top-40 size-[600px] rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -left-40 bottom-0 size-[500px] rounded-full bg-gold/25 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pt-14 pb-16 md:px-8 md:pt-24 md:pb-28 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="size-1.5 rounded-full bg-primary pulse-ring" /> Serving Lagos · today's kitchen open
          </div>
          <h1 className="mt-6 font-display text-5xl font-medium leading-[0.95] tracking-tight md:text-7xl lg:text-[5.5rem]">
            Home-cooked <br />
            <em className="text-primary">Nigerian luxury,</em> <br />
            delivered warm.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            Small-batch jollof, egusi, suya and swallow — cooked every morning by verified home chefs, packed with care, at your door within the hour.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button as="link" to="/menu" size="lg" icon={Sparkles}>Order today's menu</Button>
            <Button as="link" to="/catering" size="lg" variant="outlined" icon={ArrowRight}>Corporate catering</Button>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { k: "4.9★", v: "12k+ ratings" },
              { k: "32 min", v: "Avg delivery" },
              { k: "180+", v: "Home chefs" },
            ].map((s) => (
              <div key={s.k}>
                <div className="font-display text-2xl md:text-3xl">{s.k}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-square overflow-hidden rounded-4xl shadow-lux ring-1 ring-border">
            <img src={IMG.hero} alt="Smoky party jollof rice with plantain and grilled chicken"
              width={1600} height={1200} fetchPriority="high" decoding="async"
              className="size-full object-cover" />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-warm-black/50 via-transparent to-transparent" />
            <div className="absolute left-5 top-5"><Badge tone="gold" dot={false}><Flame className="size-3" /> Chef's pick</Badge></div>
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-cream">
              <div>
                <div className="text-xs uppercase tracking-widest text-cream/70">Today's hero</div>
                <div className="font-display text-2xl md:text-3xl">Smoky Party Jollof</div>
                <div className="mt-1 text-xs text-cream/70">by Folak Kitchen · Ikoyi</div>
              </div>
              <div className="text-right">
                <div className="font-display text-2xl md:text-3xl">₦8,500</div>
                <div className="mt-1 text-xs text-cream/70">32 min</div>
              </div>
            </div>
          </div>

          {/* floating card */}
          <div className="absolute -bottom-6 -left-6 hidden w-64 surface-card p-4 md:block animate-fade-up" style={{ animationDelay: "200ms" }}>
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-2xl bg-success/12 text-success pulse-ring"><Bike className="size-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Live</div>
                <div className="text-sm font-medium">Rider · 18 min away</div>
              </div>
            </div>
          </div>
          <div className="absolute -right-4 top-8 hidden surface-card p-3 md:flex items-center gap-2 animate-fade-up" style={{ animationDelay: "400ms" }}>
            <div className="grid size-9 place-items-center rounded-xl gradient-gold text-primary-foreground shadow-gold"><Star className="size-4 fill-current" /></div>
            <div>
              <div className="font-display text-base leading-none">4.9</div>
              <div className="text-[10px] text-muted-foreground">from 12,400 orders</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FEATURED ---------------- */
function FeaturedMeals() {
  const featured = MEALS.slice(0, 4);
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <SectionTitle eyebrow="Featured meals" title="This week's favourites" description="Hand-picked by our tasting team from what our chefs are cooking right now." />
        <Button as="link" to="/meals" variant="outlined" icon={ArrowRight}>See all meals</Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featured.map((m) => <MealCard key={m.id} meal={m} />)}
      </div>
    </section>
  );
}

/* ---------------- TODAY'S MENU strip ---------------- */
function TodaysMenu() {
  const [tab, setTab] = useState("Meals");
  const tabs = [
    { l: "Meals", icon: Utensils },
    { l: "Soups", icon: Leaf },
    { l: "Swallow", icon: Flame },
    { l: "Drinks", icon: Apple },
  ];
  const preview = MEALS.filter(m => {
    if (tab === "Meals") return m.category === "meals";
    if (tab === "Soups") return m.category === "soups";
    if (tab === "Swallow") return m.category === "swallow";
    return m.category === "drinks";
  });
  return (
    <section className="border-y border-border bg-gradient-warm">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <SectionTitle eyebrow="Today's kitchen" title="Fresh, small-batch, warm." description="Every morning our chefs commit a limited menu. When today's tray sells out, that's it — no reheats, no shortcuts." />
            <div className="mt-6 flex flex-wrap gap-2">
              {tabs.map((t) => (
                <button key={t.l} onClick={() => setTab(t.l)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${tab === t.l ? "gradient-gold text-primary-foreground shadow-gold" : "border border-border bg-card text-foreground hover:border-primary"}`}>
                  <t.icon className="size-4" /> {t.l}
                </button>
              ))}
            </div>
            <Button as="link" to="/menu" size="lg" icon={ArrowRight} className="mt-8">Browse today's full menu</Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {(preview.length ? preview : MEALS.slice(0,2)).slice(0, 2).map((m) => <MealCard key={m.id} meal={m} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- HOW IT WORKS ---------------- */
function HowItWorks() {
  const steps = [
    { i: ChefHat, t: "Pick from today's menu", d: "Our chefs open the kitchen at 8am with a limited, hand-crafted menu." },
    { i: Package, t: "We cook & pack with care", d: "Small-batch cooking, insulated packaging, warm to the door." },
    { i: Bike, t: "Delivered in ~32 minutes", d: "Live tracking, verified riders, temperature-checked at drop-off." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
      <SectionTitle align="center" eyebrow="How it works" title="From pot to your door — warm." />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <div key={i} className="surface-card p-8 hover-lift animate-fade-up" style={{ animationDelay: `${i * 120}ms` }}>
            <div className="mb-6 grid size-14 place-items-center rounded-2xl gradient-gold text-primary-foreground shadow-gold"><s.i className="size-6" /></div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Step 0{i + 1}</div>
            <h3 className="mt-2 font-display text-2xl">{s.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
function Testimonials() {
  const quotes = [
    { q: "Tastes like my grandmother's kitchen in Enugu, plated for a hotel. I've cancelled every other food subscription.", n: "Ifeoma A.", r: "VP, Fintech · Ikoyi" },
    { q: "The jollof is the closest thing to a wedding party I've had in a Tuesday lunchbox. Ridiculously good.", n: "Tunde O.", r: "Product designer · Yaba" },
    { q: "We use Folak for every board lunch now. Consistent, punctual, quietly luxurious.", n: "Adaeze M.", r: "COO, Terra Capital" },
  ];
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <SectionTitle eyebrow="Loved in Lagos" title="A quiet cult following." description="12,000+ ratings and 96% repeat orders — because homemade should feel like home." />
        <div className="grid gap-5 sm:grid-cols-2">
          {quotes.map((q, i) => (
            <figure key={i} className={`surface-card p-6 hover-lift ${i === 0 ? "sm:col-span-2" : ""}`}>
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-4 fill-current" />)}
              </div>
              <blockquote className="mt-4 font-display text-xl italic leading-snug md:text-2xl">"{q.q}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-full gradient-gold font-display text-sm text-primary-foreground">{q.n[0]}</div>
                <div>
                  <div className="text-sm font-medium">{q.n}</div>
                  <div className="text-xs text-muted-foreground">{q.r}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CORPORATE ---------------- */
function CorporateCatering() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
      <div className="surface-card overflow-hidden p-0">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[320px] lg:min-h-[520px]">
            <img src={IMG.catering} alt="Nigerian corporate catering spread" width={1600} height={1000}
              loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            <div className="pointer-events-none absolute inset-0 lg:bg-linear-to-r lg:from-transparent lg:to-card" />
          </div>
          <div className="p-8 md:p-14">
            <Badge tone="gold" dot={false}><ShieldCheck className="size-3" /> Trusted by 40+ Lagos teams</Badge>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight md:text-5xl">Board lunches. Team offsites. Owambe.</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Bespoke Nigerian menus for 8 to 800 — planned by our head chef, priced transparently, served on ceramic or premium disposables.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Dedicated event lead","Free tasting for orders ₦250k+","Flexible net-30 billing","On-site service available"].map((l) => (
                <li key={l} className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-primary-soft text-primary"><Star className="size-3 fill-current" /></span>
                  <span>{l}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as="link" to="/catering" size="lg" icon={ArrowRight}>Plan an event</Button>
              <Button as="link" to="/contact" size="lg" variant="outlined">Talk to us</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- DOWNLOAD APP ---------------- */
function DownloadApp() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
      <div className="relative overflow-hidden rounded-4xl gradient-noir p-8 text-cream md:p-16">
        <div className="absolute -right-32 -top-32 size-[420px] rounded-full bg-primary/25 blur-3xl" />
        <div className="absolute -left-24 bottom-0 size-[360px] rounded-full bg-gold/15 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <Badge tone="gold" dot={false}><Sparkles className="size-3" /> Folak · iOS & Android</Badge>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight md:text-6xl">Your kitchen, in your pocket.</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-cream/70 md:text-lg">
              Save favourite chefs, re-order in one tap, track your rider in real time, and get first access to weekend specials.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="inline-flex h-14 items-center gap-3 rounded-2xl bg-cream pl-5 pr-6 text-warm-black transition-transform hover:scale-[1.02]">
                <Apple className="size-6" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-widest opacity-60">Download on</div>
                  <div className="font-display text-lg">App Store</div>
                </div>
              </button>
              <button className="inline-flex h-14 items-center gap-3 rounded-2xl bg-cream pl-5 pr-6 text-warm-black transition-transform hover:scale-[1.02]">
                <Smartphone className="size-6" />
                <div className="text-left leading-tight">
                  <div className="text-[10px] uppercase tracking-widest opacity-60">Get it on</div>
                  <div className="font-display text-lg">Google Play</div>
                </div>
              </button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xs">
            <div className="mx-auto aspect-[9/18] w-64 rounded-[2.5rem] border-8 border-cream/10 bg-warm-black p-2 shadow-lux">
              <div className="size-full overflow-hidden rounded-[2rem] bg-cream">
                <img src={IMG.egusi} alt="" className="h-2/3 w-full object-cover" loading="lazy" />
                <div className="p-4 text-warm-black">
                  <div className="font-display text-lg leading-tight">Egusi & Pounded Yam</div>
                  <div className="mt-1 text-[10px] opacity-60">by Folak Kitchen</div>
                  <div className="mt-3 h-8 rounded-xl gradient-gold" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function FAQ() {
  const items = [
    { q: "Where does Folak deliver?", a: "We currently deliver across mainland and island Lagos — Lekki, Ikoyi, VI, Yaba, Ikeja and surrounding areas. New zones roll out monthly." },
    { q: "How fresh is the food, really?", a: "Every dish is cooked the morning of delivery in small batches. Nothing is stored overnight or reheated from bulk." },
    { q: "Can I schedule for later?", a: "Yes — schedule up to 7 days ahead and we'll deliver within a 30-minute window." },
    { q: "Do you cater weddings and corporate events?", a: "We do. Our events team handles guest counts from 8 to 800 — plan yours from the Catering page." },
    { q: "What payment methods do you accept?", a: "Cards, transfers, USSD, and Folak Wallet. Corporate clients can invoice on net-30 terms." },
  ];
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-4xl px-6 py-20 md:px-8 md:py-28">
      <SectionTitle align="center" eyebrow="FAQ" title="Everything you need to know." />
      <div className="mt-12 space-y-3">
        {items.map((it, i) => (
          <div key={i} className={`surface-card overflow-hidden p-0 transition-all ${open === i ? "shadow-lux" : ""}`}>
            <button onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
              <span className="font-display text-lg md:text-xl">{it.q}</span>
              <span className={`grid size-8 shrink-0 place-items-center rounded-full transition-all ${open === i ? "gradient-gold text-primary-foreground rotate-45" : "bg-secondary text-muted-foreground"}`}>
                <Plus className="size-4" />
              </span>
            </button>
            {open === i && (
              <div className="animate-fade-up px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{it.a}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
