import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PageShell, Button, Badge, SectionTitle, IMG } from "@/components/folak/ui";
import { useAuth } from "@/hooks/useAuth";
import {
  ArrowRight, Salad, Soup, Briefcase, PartyPopper, Croissant, Package, Wine, Gift, Truck,
  Star, Sparkles, ShieldCheck, Clock, Leaf, Users, HeartHandshake, BadgeCheck,
  MousePointerClick, ChefHat, CalendarDays, CheckCircle2, Quote, Plus, ChevronRight,
} from "lucide-react";

import bowlImg from "@/assets/bowl-signature.jpg";
import corporateImg from "@/assets/corporate-lunch.jpg";
import weddingImg from "@/assets/wedding-catering.jpg";
import breakfastImg from "@/assets/breakfast-box.jpg";
import privateImg from "@/assets/private-dining.jpg";
import giftImg from "@/assets/gift-box.jpg";
import lunchBoxImg from "@/assets/lunch-boxes.jpg";
import dessertImg from "@/assets/dessert-table.jpg";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Folak — Premium Catering, Healthy Bowls & Corporate Meals" },
      {
        name: "description",
        content:
          "Folak is a premium catering service in Lagos, serving weddings, private events and corporate teams with chef-prepared Nigerian food from our own kitchen.",
      },
      { title: "Premium Catering in Lagos | Corporate & Event Catering — Folak" },
      { property: "og:title", content: "Premium Catering in Lagos | Corporate & Event Catering — Folak" },
      {
        property: "og:description",
        content: "Premium catering in Lagos for weddings, private events and corporate teams, prepared in Folak’s own kitchen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Premium Catering in Lagos",
          serviceType: ["Event catering", "Corporate catering", "Office lunch plans", "Nigerian bulk soups"],
          areaServed: { "@type": "City", name: "Lagos" },
          provider: {
            "@type": "Organization",
            name: "Folak",
            url: "https://folak.lovable.app",
          },
          description:
            "Chef-prepared Nigerian catering for weddings, private events and corporate teams in Lagos, from Folak’s own kitchen.",
        }),
      },
    ],
  }),
});

/* ---------- Scroll reveal ---------- */

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ---------- Data ---------- */

const OFFERINGS = [
  { icon: Soup, title: "Bulk Soup Orders", copy: "Nigerian soups by the litre — family packs, party pots and event pots.", img: IMG.egusi, to: "/soups", hash: undefined, cta: "Order by the litre" },
  { icon: Briefcase, title: "Corporate Meals", copy: "Daily office lunches, executive meetings, conferences and team catering.", img: corporateImg, to: "/office", hash: "builder", cta: "Feed your team" },
  { icon: PartyPopper, title: "Event Catering", copy: "Luxury catering for weddings, birthdays, dinners, launches and celebrations.", img: weddingImg, to: "/catering", hash: "quote", cta: "Book catering" },
  { icon: Croissant, title: "Breakfast Catering", copy: "Premium breakfast boxes, pastries, coffee and executive morning catering.", img: breakfastImg, to: "/catering", hash: "quote", cta: "Request packages" },
  { icon: Package, title: "Lunch Boxes", copy: "Individually packaged premium meals, perfect for teams and events.", img: lunchBoxImg, to: "/office", hash: "builder", cta: "Order boxes" },
  { icon: Wine, title: "Private Dining", copy: "Curated menus and elevated dining experiences, chef-led from start to finish.", img: privateImg, to: "/catering", hash: "quote", cta: "Enquire" },
  { icon: Gift, title: "Client Gift Boxes", copy: "Beautifully packaged gourmet food gifts for clients and teams.", img: giftImg, to: "/catering", hash: "quote", cta: "Send a gift" },
  { icon: Truck, title: "Scheduled Office Delivery", copy: "Weekly lunch rotations delivered fresh to your office, on schedule.", img: IMG.hero, to: "/office", hash: "builder", cta: "Start a plan" },
] as const;

type Diet = "Vegetarian" | "Vegan" | "High Protein" | "Gluten Free";
interface Dish {
  id: string; name: string; desc: string; price: number; img: string; cat: string; diets: Diet[];
}

const DISHES: Dish[] = [
  { id: "d1", name: "Green Harvest Bowl", desc: "Quinoa, avocado, charred broccoli, herb yoghurt.", price: 9500, img: bowlImg, cat: "Bowls", diets: ["Vegetarian", "Gluten Free"] },
  { id: "d2", name: "Grilled Chicken Power Bowl", desc: "Chargrilled chicken, sweet potato, greens, tahini.", price: 11500, img: bowlImg, cat: "Bowls", diets: ["High Protein", "Gluten Free"] },
  { id: "d3", name: "Executive Breakfast Box", desc: "Butter croissant, seasonal fruit, granola, coffee.", price: 8200, img: breakfastImg, cat: "Breakfast", diets: ["Vegetarian"] },
  { id: "d4", name: "Morning Pastry Platter", desc: "Assorted viennoiserie for the whole meeting room.", price: 24000, img: breakfastImg, cat: "Breakfast", diets: ["Vegetarian"] },
  { id: "d5", name: "Signature Jollof Lunch Box", desc: "Smoky party jollof, grilled protein, plantain, slaw.", price: 10500, img: IMG.hero, cat: "Lunch", diets: ["High Protein"] },
  { id: "d6", name: "Nourish Lunch Box", desc: "Herb salmon, cauliflower rice, garden salad.", price: 13500, img: lunchBoxImg, cat: "Lunch", diets: ["High Protein", "Gluten Free"] },
  { id: "d7", name: "Chef's Dinner Plate", desc: "Seared beef fillet, jus, seasonal accompaniments.", price: 18500, img: privateImg, cat: "Dinner", diets: ["High Protein"] },
  { id: "d8", name: "Egusi & Pounded Yam", desc: "Slow-simmered egusi with assorted protein.", price: 9200, img: IMG.egusi, cat: "Dinner", diets: ["High Protein", "Gluten Free"] },
  { id: "d9", name: "Yaji Suya Platter", desc: "Spiced grilled beef, onions, fresh yaji dust.", price: 14500, img: IMG.suya, cat: "Platters", diets: ["High Protein", "Gluten Free"] },
  { id: "d10", name: "Celebration Canapé Platter", desc: "Chef-curated bites for elegant receptions.", price: 42000, img: weddingImg, cat: "Platters", diets: [] },
  { id: "d11", name: "Petit Four Dessert Table", desc: "Mini cakes, tarts and macarons on gold stands.", price: 38000, img: dessertImg, cat: "Desserts", diets: ["Vegetarian"] },
  { id: "d12", name: "Gourmet Gift Box", desc: "Artisan treats, tea and caramelised nuts.", price: 26000, img: giftImg, cat: "Desserts", diets: ["Vegetarian"] },
  { id: "d13", name: "Folak Chapman", desc: "House blend citrus punch, served chilled.", price: 3200, img: IMG.chapman, cat: "Drinks", diets: ["Vegan", "Gluten Free"] },
  { id: "d14", name: "Cold Pressed Zobo", desc: "Hibiscus, ginger, pineapple — no added sugar.", price: 3000, img: IMG.chapman, cat: "Drinks", diets: ["Vegan", "Gluten Free"] },
];

const CATS = ["Bowls", "Breakfast", "Lunch", "Dinner", "Platters", "Desserts", "Drinks"] as const;

const WHY = [
  { icon: Leaf, t: "Premium ingredients", c: "Sourced fresh each morning, never frozen shortcuts." },
  { icon: Clock, t: "Reliable delivery", c: "On-time, temperature-controlled, every single service." },
  { icon: Sparkles, t: "Beautiful presentation", c: "Plating and packaging designed to impress a room." },
  { icon: Briefcase, t: "Custom corporate packages", c: "Built around your headcount, budget and calendar." },
  { icon: Salad, t: "Healthy options", c: "Balanced macros, vegan and gluten-free across the menu." },
  { icon: Users, t: "Large event capacity", c: "From 10 desks to 800 guests without dropping standards." },
  { icon: HeartHandshake, t: "Professional hospitality", c: "Trained service team, uniformed and unobtrusive." },
  { icon: BadgeCheck, t: "Consistent quality", c: "One kitchen, one standard, documented recipes." },
  { icon: MousePointerClick, t: "Easy online ordering", c: "Order, schedule and pay in under two minutes." },
];

const SHOWCASE = [
  { img: corporateImg, eyebrow: "Corporate catering", title: "Boardrooms that run on better food", copy: "Executive meetings, conferences, office lunches, seminars and training sessions — packaged, labelled and delivered on schedule.", to: "/office", hash: "builder", cta: "Explore office lunch" },
  { img: weddingImg, eyebrow: "Weddings & celebrations", title: "Luxury catering, elegantly presented", copy: "Canapés, live stations and plated service styled to your palette, with a hospitality team that keeps the room flowing.", to: "/catering", hash: "quote", cta: "Book your date" },
  { img: IMG.egusi, eyebrow: "Bulk soups & family packs", title: "Soup by the litre, sealed and chilled", copy: "Egusi, ogbono, efo riro and banga cooked in our kitchen, packed in litre tubs and delivered cold to homes, offices and events.", to: "/soups", hash: undefined, cta: "Order in bulk" },
  { img: privateImg, eyebrow: "Private events", title: "Chef-curated, intimately served", copy: "Multi-course menus for exclusive gatherings, with wine pairing and full setup handled end to end.", to: "/catering", hash: "quote", cta: "Request a menu" },
];

const STEPS = [
  { icon: MousePointerClick, t: "Browse the menu", c: "Bowls, boxes, platters and catering packages." },
  { icon: ChefHat, t: "Choose your meals", c: "Customise portions, proteins and dietary needs." },
  { icon: CalendarDays, t: "Pick your date", c: "Delivery slot or full catering service window." },
  { icon: CheckCircle2, t: "Confirm your order", c: "Secure checkout, invoices for corporate accounts." },
  { icon: Truck, t: "Relax, we deliver", c: "Prepared, presented and served beautifully." },
];

const TESTIMONIALS = [
  { n: "Adaeze Okonkwo", r: "Head of People, Fintech", q: "We feed 120 people daily. In eight months Folak has never been late, and the team actually looks forward to lunch.", i: corporateImg },
  { n: "Tunde & Ife", r: "Wedding couple", q: "Our guests are still talking about the canapés. The presentation looked like a magazine spread.", i: weddingImg },
  { n: "Zainab Bello", r: "Event planner", q: "The easiest catering partner I work with. Clear quotes, calm service team, immaculate stations.", i: dessertImg },
  { n: "Chidi Nwosu", r: "Managing Partner", q: "Client lunches used to be a scramble. Now it's one order and the boardroom looks premium.", i: privateImg },
  { n: "The Adeyemi family", r: "Weekly meal plan", q: "Sunday soup bowls and weekday boxes. Real food, restaurant quality, zero effort.", i: lunchBoxImg },
];

const GALLERY = [
  { i: bowlImg, l: "Signature bowls" },
  { i: corporateImg, l: "Corporate lunch setups" },
  { i: weddingImg, l: "Wedding catering" },
  { i: breakfastImg, l: "Breakfast spreads" },
  { i: dessertImg, l: "Dessert tables" },
  { i: IMG.chapman, l: "Beverage stations" },
  { i: IMG.suya, l: "Behind the scenes" },
  { i: lunchBoxImg, l: "Delivery experience" },
];

/* ---------- Page ---------- */

function HomePage() {
  const { user } = useAuth();
  const [cat, setCat] = useState<(typeof CATS)[number]>("Bowls");
  const dishes = DISHES.filter((d) => d.cat === cat);

  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMG.hero}
            alt="Chef plating a premium Folak dish"
            className="size-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-warm-black/45" />
          <div className="absolute inset-0 bg-linear-to-r from-warm-black/95 via-warm-black/70 to-warm-black/25" />
          <div className="absolute inset-0 bg-linear-to-t from-warm-black via-warm-black/25 to-warm-black/70" />
        </div>

        <div className="relative mx-auto flex min-h-[86svh] max-w-7xl flex-col justify-center px-6 py-24 text-cream md:px-8 md:py-32">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-primary" /> One kitchen · Chef-owned · Lagos
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="mt-6 max-w-4xl font-display text-[2.6rem] font-medium leading-[1.05] tracking-tight md:text-7xl">
              Premium Catering.
              <span className="block text-primary">in Lagos.</span>
              Corporate &amp; Event Dining.
            </h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 md:text-lg">
              Folak is a Lagos catering service for weddings, private celebrations and corporate
              events. Our own kitchen prepares Nigerian menus, executive lunches and event spreads,
              delivered with considered service.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button as="link" to="/catering" hash="quote" size="lg" icon={ArrowRight}>Request a quote</Button>
              <Button
                as="link"
                to="/catering"
                hash="quote"
                size="lg"
                className="border border-cream/25 bg-cream/10 text-cream backdrop-blur-md hover:bg-cream/20"
                variant="ghost"
              >
                Book catering
              </Button>
              {user ? (
                <Button as="link" to="/orders" size="lg" variant="ghost" className="text-cream hover:bg-cream/10">
                  My orders
                </Button>
              ) : (
                <Button as="link" to="/auth" size="lg" variant="ghost" className="text-cream hover:bg-cream/10">
                  Sign in
                </Button>
              )}
            </div>
          </Reveal>
          <Reveal delay={330}>
            <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-6 border-t border-cream/15 pt-8 sm:grid-cols-4">
              {[
                { v: 240, s: "+", l: "Corporate clients" },
                { v: 92000, s: "+", l: "Meals served" },
                { v: 800, s: "", l: "Guest capacity" },
                { v: 99, s: "%", l: "On-time delivery" },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="font-display text-2xl md:text-3xl">
                    <CountUp to={s.v} suffix={s.s} />
                  </dt>
                  <dd className="mt-1 text-[11px] uppercase tracking-widest text-cream/55">{s.l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* OFFERINGS */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionTitle
            eyebrow="Our offerings"
            title="Everything Folak brings to your table"
            description="Eight ways to eat well — crafted in our own kitchen, delivered with hospitality that feels considered."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OFFERINGS.map((o, idx) => (
            <Reveal key={o.title} delay={(idx % 4) * 70}>
              <Link
                to={o.to}
                hash={o.hash}
                className="group surface-card flex h-full flex-col overflow-hidden p-0 hover-lift"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-muted">
                  <img
                    src={o.img}
                    alt={o.title}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-warm-black/60 to-transparent" />
                  <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-2xl bg-cream/85 text-warm-black backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                    <o.icon className="size-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-medium">{o.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{o.copy}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    {o.cta}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED MENU */}
      <section className="border-y border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionTitle
                eyebrow="Featured menu"
                title="Signature dishes, ready to order"
                description="Swipe the categories. Every dish is cooked in the Folak kitchen and priced per serving."
              />
              <Link to="/catering" hash="quote" className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary">
                Request this menu <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>

          <div className="scrollbar-none -mx-6 mt-10 flex gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:px-0">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                aria-pressed={cat === c}
                className={`h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-all duration-200 ${
                  cat === c
                    ? "gradient-gold text-primary-foreground shadow-gold"
                    : "border border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {dishes.map((d, idx) => (
              <Reveal key={d.id} delay={(idx % 3) * 70}>
                <article className="group surface-card flex h-full flex-col overflow-hidden p-0 hover-lift">
                  <div className="relative aspect-4/3 overflow-hidden bg-muted">
                    <img
                      src={d.img}
                      alt={d.name}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-medium leading-tight">{d.name}</h3>
                      <span className="shrink-0 font-display text-lg tabular-nums">
                        ₦{d.price.toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{d.desc}</p>
                    {d.diets.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {d.diets.map((t) => (
                          <Badge key={t} tone="success" dot={false}>{t}</Badge>
                        ))}
                      </div>
                    )}
                    <Link
                      to="/catering"
                      className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-border text-sm font-medium transition-colors hover:border-primary hover:text-primary"
                    >
                      <Plus className="size-4" /> Add to quote
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY BUSINESSES CHOOSE FOLAK */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionTitle
            align="center"
            eyebrow="Why Folak"
            title="Why businesses choose Folak"
            description="The details that make us the catering partner teams keep renewing with."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, idx) => (
            <Reveal key={w.t} delay={(idx % 3) * 60}>
              <div className="surface-card h-full p-6 transition-colors hover:border-primary/40">
                <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <w.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-medium">{w.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{w.c}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CATERING SHOWCASE */}
      <section className="border-y border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-7xl space-y-20 px-6 py-20 md:space-y-28 md:px-8 md:py-28">
          {SHOWCASE.map((s, i) => (
            <Reveal key={s.title}>
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={`relative overflow-hidden rounded-3xl shadow-lux ${i % 2 ? "lg:order-2" : ""}`}>
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-4/3 w-full object-cover transition-transform duration-1000 hover:scale-105"
                  />
                </div>
                <div className={i % 2 ? "lg:order-1" : ""}>
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
                    <span className="size-1.5 rounded-full bg-primary" /> {s.eyebrow}
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-medium tracking-tight md:text-4xl">{s.title}</h3>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">{s.copy}</p>
                  <div className="mt-7">
                    <Button as="link" to={s.to} hash={s.hash} icon={ArrowRight}>{s.cta}</Button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionTitle align="center" eyebrow="How it works" title="Five steps, zero stress" />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 70}>
              <div className="surface-card relative h-full p-6">
                <span className="absolute right-5 top-5 font-display text-3xl text-border">0{i + 1}</span>
                <span className="grid size-11 place-items-center rounded-2xl gradient-gold text-primary-foreground shadow-gold">
                  <s.icon className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-medium">{s.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.c}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-y border-border/60 bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <SectionTitle eyebrow="Testimonials" title="Trusted by teams, families and planners" />
          </Reveal>
        </div>
        <div className="scrollbar-none mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 md:px-8">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.n}
              className="surface-card w-[86vw] shrink-0 snap-start p-7 sm:w-[420px]"
            >
              <Quote className="size-6 text-primary" />
              <blockquote className="mt-4 font-display text-lg leading-relaxed">"{t.q}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <img src={t.i} alt="" loading="lazy" className="size-11 rounded-full object-cover" />
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{t.n}</div>
                  <div className="truncate text-xs text-muted-foreground">{t.r}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-primary text-primary" />
                  ))}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <Reveal>
            <SectionTitle
              eyebrow="Gallery"
              title="A look at the work"
              description="Bowls, buffets, breakfast spreads and the kitchen behind them."
            />
          </Reveal>
        </div>
        <div className="scrollbar-none mt-10 flex snap-x gap-4 overflow-x-auto px-6 pb-2 md:px-8">
          {GALLERY.map((g) => (
            <figure
              key={g.l}
              className="group relative w-[72vw] shrink-0 snap-start overflow-hidden rounded-3xl shadow-elev sm:w-[340px]"
            >
              <img
                src={g.i}
                alt={g.l}
                loading="lazy"
                decoding="async"
                className="aspect-3/4 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-warm-black/70 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-sm font-medium text-cream">
                {g.l}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CORPORATE PARTNERSHIPS */}
      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-8 md:pb-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl gradient-noir p-8 text-cream shadow-lux md:p-14">
            <img
              src={corporateImg}
              alt=""
              loading="lazy"
              className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-30 lg:block"
            />
            <div className="absolute -left-24 top-0 size-[380px] rounded-full bg-primary/20 blur-3xl" />
            <div className="relative max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] backdrop-blur-md">
                <ShieldCheck className="size-3.5" /> Corporate partnerships
              </span>
              <h2 className="mt-5 font-display text-4xl font-medium leading-tight md:text-5xl">
                Feed Your Team Better
              </h2>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Daily office meals",
                  "Monthly catering plans",
                  "Employee lunch programs",
                  "Meeting refreshments",
                  "Conference catering",
                  "Custom corporate packages",
                ].map((x) => (
                  <li key={x} className="flex items-center gap-2.5 text-sm text-cream/85">
                    <CheckCircle2 className="size-4 shrink-0 text-primary" /> {x}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button as="link" to="/catering" hash="quote" size="lg" icon={ArrowRight}>
                  Request a corporate quote
                </Button>
                {user && (
                  <Button as="link" to="/catering-status" size="lg" variant="outlined" className="border-cream/25 text-cream hover:border-primary">
                    My requests
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CLOSING CTA */}
      <section className="border-t border-border/60 gradient-warm">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
          <Reveal>
            <h2 className="font-display text-4xl font-medium leading-tight tracking-tight md:text-6xl">
              Exceptional Food.
              <span className="block text-primary">Beautifully Served.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Order lunch for today, plan next quarter's meetings, or design a menu for the night
              everyone will remember.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button as="link" to="/soups" size="lg" icon={ArrowRight}>Bulk soup orders</Button>
              <Button as="link" to="/catering" hash="quote" size="lg" variant="dark">Book catering</Button>
              <Button as="link" to={user ? "/office-plans" : "/office"} hash={user ? undefined : "builder"} size="lg" variant="outlined">
                {user ? "My office plans" : "Request a quote"}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* STICKY MOBILE ORDER BUTTON */}
      <div className="pointer-events-none fixed inset-x-0 bottom-24 z-30 flex justify-center px-5 md:hidden">
        <Link
          to="/catering"
          className="pointer-events-auto inline-flex h-14 w-full max-w-md items-center justify-between gap-2 rounded-2xl gradient-gold px-6 text-primary-foreground shadow-gold"
        >
          <span className="text-base font-medium">Request a quote</span>
          <ChevronRight className="size-5" />
        </Link>
      </div>
    </PageShell>
  );
}
