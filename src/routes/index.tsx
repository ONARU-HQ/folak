import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Search, MapPin, Minus, Plus, Tag, Ticket, MessageSquare, Home, ShoppingBag,
  Clock, User, Heart, ChevronRight, Bell, Menu, Filter, Star, Flame, Bike,
  ChefHat, CheckCircle2, CreditCard, ArrowRight, Sparkles, Package, Utensils,
  Settings, LogOut, ShieldCheck, Truck, AlertTriangle, Info, X, Moon, Sun,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: DesignSystem,
  head: () => ({
    meta: [
      { title: "Folak — Design System" },
      { name: "description", content: "The Folak design language: premium, warm, luxury African, modern SaaS." },
      { property: "og:title", content: "Folak — Design System" },
      { property: "og:description", content: "The Folak design language: premium, warm, luxury African, modern SaaS." },
    ],
  }),
});

/* ---------- Primitives ---------- */

function Section({ id, eyebrow, title, description, children }: {
  id: string; eyebrow: string; title: string; description?: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-16 md:py-24">
      <div className="mb-10 max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-medium tracking-wide text-primary uppercase">
          <span className="size-1.5 rounded-full bg-primary" /> {eyebrow}
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground">{title}</h2>
        {description && <p className="mt-3 text-base text-muted-foreground leading-relaxed">{description}</p>}
      </div>
      {children}
    </section>
  );
}

function Tile({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`surface-card p-6 ${className}`}>{children}</div>
  );
}

/* ---------- Buttons ---------- */

function Button({ variant = "primary", size = "md", children, icon: Icon }: {
  variant?: "primary" | "secondary" | "ghost" | "outlined" | "destructive";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  const sizes = {
    sm: "h-9 px-4 text-sm rounded-xl gap-1.5",
    md: "h-11 px-5 text-sm rounded-2xl gap-2",
    lg: "h-14 px-7 text-base rounded-2xl gap-2.5",
  };
  const variants = {
    primary: "gradient-gold text-primary-foreground shadow-gold hover:brightness-105 active:scale-[0.98]",
    secondary: "bg-secondary text-secondary-foreground hover:bg-accent active:scale-[0.98]",
    ghost: "text-foreground hover:bg-secondary active:scale-[0.98]",
    outlined: "border border-border bg-transparent text-foreground hover:border-primary hover:text-primary active:scale-[0.98]",
    destructive: "bg-destructive text-destructive-foreground hover:brightness-110 active:scale-[0.98]",
  };
  return (
    <button className={`inline-flex items-center justify-center font-medium transition-all duration-200 ${sizes[size]} ${variants[variant]}`}>
      {Icon && <Icon className="size-4" />}{children}
    </button>
  );
}

/* ---------- Input ---------- */

function Input({ icon: Icon, placeholder, suffix, value }: {
  icon?: React.ComponentType<{ className?: string }>; placeholder?: string; suffix?: React.ReactNode; value?: string;
}) {
  return (
    <div className="group relative flex h-12 items-center gap-3 rounded-2xl border border-border bg-card px-4 shadow-soft transition-all focus-within:border-primary focus-within:shadow-elev">
      {Icon && <Icon className="size-4 text-muted-foreground group-focus-within:text-primary transition-colors" />}
      <input defaultValue={value} placeholder={placeholder}
        className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none" />
      {suffix}
    </div>
  );
}

/* ---------- Badges ---------- */

function Badge({ tone = "neutral", children, dot = true }: {
  tone?: "neutral" | "success" | "warning" | "info" | "gold" | "danger";
  children: React.ReactNode; dot?: boolean;
}) {
  const tones = {
    neutral: "bg-secondary text-secondary-foreground",
    success: "bg-success/12 text-success",
    warning: "bg-warning/15 text-warning-foreground",
    info: "bg-info/12 text-info",
    gold: "bg-primary-soft text-primary",
    danger: "bg-destructive/12 text-destructive",
  } as const;
  const dotColor = {
    neutral: "bg-muted-foreground", success: "bg-success", warning: "bg-warning",
    info: "bg-info", gold: "bg-primary", danger: "bg-destructive",
  }[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone]}`}>
      {dot && <span className={`size-1.5 rounded-full ${dotColor}`} />}{children}
    </span>
  );
}

/* ---------- Page ---------- */

function DesignSystem() {
  const [dark, setDark] = useState(false);
  const [qty, setQty] = useState(2);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground">
        {/* Top App Bar */}
        <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
            <div className="flex items-center gap-2.5">
              <div className="grid size-9 place-items-center rounded-2xl gradient-gold shadow-gold">
                <span className="font-display text-lg font-semibold text-primary-foreground">f</span>
              </div>
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold">Folak</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Design System</div>
              </div>
            </div>
            <nav className="hidden items-center gap-1 md:flex">
              {["Foundations", "Components", "Patterns"].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">{l}</a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <button onClick={() => setDark(!dark)} aria-label="Toggle theme"
                className="grid size-10 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-secondary">
                {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </button>
              <Button size="sm" variant="primary" icon={Sparkles}>v1.0</Button>
            </div>
          </div>
        </header>

        {/* Hero */}
        <div className="relative overflow-hidden border-b border-border/60">
          <div className="absolute inset-0 gradient-warm" />
          <div className="absolute -right-32 -top-32 size-[520px] rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -left-40 bottom-0 size-[420px] rounded-full bg-gold/25 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="size-1.5 rounded-full bg-primary pulse-ring" /> Live design language
            </div>
            <h1 className="mt-6 font-display text-6xl md:text-8xl font-medium leading-[0.95] tracking-tight text-foreground">
              A design language <br/> for <span className="italic text-primary">homemade luxury.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
              Folak is a premium Nigerian homemade food company. This is the system that powers every warm, considered pixel — from meal cards to delivery tracking.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" icon={Sparkles}>Explore the system</Button>
              <Button size="lg" variant="outlined" icon={ArrowRight}>Read principles</Button>
            </div>
          </div>
        </div>

        <main className="mx-auto max-w-7xl px-6">
          {/* Foundations */}
          <Section id="foundations" eyebrow="01 — Foundations" title="Color" description="Warm neutrals grounded in cream and warm black. Gold as the single hero accent. Semantic tones tuned for calm clarity.">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "Primary Gold", val: "oklch(0.62 0.17 62)", cls: "gradient-gold", fg: "text-primary-foreground" },
                { name: "Warm Black", val: "oklch(0.18 0.015 55)", cls: "bg-warm-black", fg: "text-cream" },
                { name: "Cream White", val: "oklch(0.985 0.015 85)", cls: "bg-cream border border-border", fg: "text-warm-black" },
                { name: "Primary Soft", val: "oklch(0.94 0.05 82)", cls: "bg-primary-soft", fg: "text-primary" },
              ].map(s => (
                <div key={s.name} className={`surface-card overflow-hidden p-0`}>
                  <div className={`h-32 ${s.cls} flex items-end p-5 ${s.fg}`}>
                    <span className="font-display text-2xl">{s.name}</span>
                  </div>
                  <div className="p-4 text-xs text-muted-foreground font-mono">{s.val}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { name: "Success", cls: "bg-success", val: "#3E8E5E" },
                { name: "Warning", cls: "bg-warning", val: "#E0A94A" },
                { name: "Error", cls: "bg-destructive", val: "#D14A3E" },
                { name: "Info", cls: "bg-info", val: "#4A7FCF" },
              ].map(s => (
                <div key={s.name} className="surface-card flex items-center gap-4 p-5">
                  <div className={`size-14 rounded-2xl ${s.cls} shadow-soft`} />
                  <div>
                    <div className="font-medium">{s.name}</div>
                    <div className="text-xs text-muted-foreground font-mono">{s.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="typography" eyebrow="02 — Foundations" title="Typography" description="Fraunces for display — editorial, warm, distinctly African-modern. Inter for interface — quiet, precise, hard-working.">
            <div className="grid gap-6 lg:grid-cols-2">
              <Tile>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Display · Fraunces 72/68</div>
                <div className="font-display text-7xl leading-[0.95] tracking-tight">Jollof, <em>reimagined.</em></div>
              </Tile>
              <Tile>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Heading · Fraunces 32/40</div>
                <div className="font-display text-4xl">Chef-crafted every morning</div>
              </Tile>
              <Tile>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Body · Inter 16/26</div>
                <p className="text-base leading-relaxed text-foreground/85 max-w-lg">
                  Every meal is prepared in small batches by home chefs across Lagos, packed with care, and delivered warm to your door within the hour.
                </p>
              </Tile>
              <Tile>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Caption · Inter 12/16</div>
                    <div className="text-xs text-muted-foreground">Estimated delivery · 32 min · Lekki Phase 1</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Button · Inter 14 Medium</div>
                    <Button size="sm">Add to bag</Button>
                  </div>
                </div>
              </Tile>
            </div>
          </Section>

          <Section id="spacing" eyebrow="03 — Foundations" title="Spacing, radius & elevation" description="An 8pt rhythm. Radii that feel like polished ceramic. Shadows warm enough to sit on cream.">
            <div className="grid gap-6 lg:grid-cols-3">
              <Tile>
                <div className="mb-4 text-sm font-medium">Spacing · 8pt scale</div>
                <div className="space-y-2">
                  {[8, 16, 24, 32, 48, 64].map(v => (
                    <div key={v} className="flex items-center gap-4">
                      <div className="w-10 text-xs text-muted-foreground font-mono">{v}</div>
                      <div className="h-2 gradient-gold rounded-full" style={{ width: v * 2 }} />
                    </div>
                  ))}
                </div>
              </Tile>
              <Tile>
                <div className="mb-4 text-sm font-medium">Radius</div>
                <div className="grid grid-cols-3 gap-3">
                  {[["sm", "rounded-sm", 8], ["md", "rounded-md", 12], ["lg", "rounded-lg", 16], ["xl", "rounded-xl", 24], ["2xl", "rounded-2xl", 32], ["3xl", "rounded-3xl", 40]].map(([n, c, v]) => (
                    <div key={n as string} className="text-center">
                      <div className={`aspect-square gradient-gold ${c} shadow-soft`} />
                      <div className="mt-2 text-xs text-muted-foreground font-mono">{v}px</div>
                    </div>
                  ))}
                </div>
              </Tile>
              <Tile>
                <div className="mb-4 text-sm font-medium">Elevation</div>
                <div className="space-y-4">
                  {[["Soft", "shadow-soft"], ["Elevated", "shadow-elev"], ["Luxury", "shadow-lux"], ["Gold", "shadow-gold"]].map(([n, c]) => (
                    <div key={n} className={`flex h-14 items-center rounded-2xl bg-card px-4 ${c}`}>
                      <span className="text-sm font-medium">{n}</span>
                    </div>
                  ))}
                </div>
              </Tile>
            </div>
          </Section>

          {/* Components */}
          <Section id="components" eyebrow="04 — Components" title="Buttons" description="Primary carries the gold. Everything else recedes so the food can lead.">
            <Tile>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" icon={ShoppingBag}>Order now</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outlined">Outlined</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive" icon={X}>Cancel order</Button>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg" icon={Sparkles}>Large</Button>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {[Heart, Bell, Search, Filter].map((I, i) => (
                  <button key={i} className="grid size-11 place-items-center rounded-full border border-border bg-card text-foreground shadow-soft transition-all hover:border-primary hover:text-primary hover:-translate-y-0.5">
                    <I className="size-4" />
                  </button>
                ))}
                <button className="grid size-11 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold hover:brightness-105"><Plus className="size-4"/></button>
                <div className="ml-auto">
                  <button className="inline-flex h-14 items-center gap-3 rounded-full gradient-gold pl-5 pr-6 text-primary-foreground shadow-gold hover:brightness-105">
                    <ShoppingBag className="size-5" />
                    <span className="font-medium">3 items · ₦18,400</span>
                  </button>
                </div>
              </div>
            </Tile>
          </Section>

          <Section id="inputs" eyebrow="05 — Components" title="Inputs" description="Quiet fields with generous padding. Focus states borrow the gold, softly.">
            <div className="grid gap-5 md:grid-cols-2">
              <Input icon={Search} placeholder="Search meals, chefs, ingredients" />
              <Input icon={MapPin} placeholder="12B Admiralty Way, Lekki" suffix={<Badge tone="gold" dot={false}>Saved</Badge>} />
              <Tile className="md:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-6">
                  <div>
                    <div className="text-sm font-medium">Party jollof rice · large tray</div>
                    <div className="text-xs text-muted-foreground mt-1">Serves 8 · smoky finish</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
                      <button onClick={() => setQty(Math.max(1, qty - 1))} className="grid size-9 place-items-center rounded-full hover:bg-secondary transition-colors"><Minus className="size-3.5"/></button>
                      <div className="w-8 text-center text-sm font-medium tabular-nums">{qty}</div>
                      <button onClick={() => setQty(qty + 1)} className="grid size-9 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold"><Plus className="size-3.5"/></button>
                    </div>
                    <div className="font-display text-xl tabular-nums">₦{(9200 * qty).toLocaleString()}</div>
                  </div>
                </div>
              </Tile>
              <Input icon={Ticket} placeholder="Enter promo code" suffix={<button className="text-xs font-medium text-primary hover:underline">Apply</button>} />
              <Input icon={Tag} placeholder="FOLAKVIP20" value="WELCOME10" suffix={<Badge tone="success" dot={false}>−10%</Badge>} />
              <Tile className="md:col-span-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><MessageSquare className="size-3.5"/> Delivery instructions</label>
                <textarea rows={3} placeholder="Ring bell twice. Leave with security if I don't answer."
                  className="mt-3 w-full resize-none bg-transparent text-sm placeholder:text-muted-foreground outline-none" />
              </Tile>
            </div>
          </Section>

          <Section id="cards" eyebrow="06 — Components" title="Cards" description="Every card is a small stage. Rounded, warm, unhurried.">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {/* Meal card */}
              <div className="surface-card overflow-hidden p-0 hover-lift">
                <div className="relative h-56 gradient-noir">
                  <div className="absolute inset-0 opacity-70" style={{ background: "radial-gradient(circle at 30% 30%, oklch(0.72 0.17 62) 0%, transparent 60%)" }} />
                  <div className="absolute left-4 top-4"><Badge tone="gold" dot={false}><Flame className="size-3" /> Chef's pick</Badge></div>
                  <button className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-cream/90 text-warm-black backdrop-blur hover:bg-cream"><Heart className="size-4"/></button>
                  <div className="absolute bottom-4 left-4 text-cream">
                    <div className="font-display text-2xl leading-tight">Smoky Party Jollof</div>
                    <div className="text-xs text-cream/70 mt-1">by Chef Adaeze · Lagos</div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="size-3.5 fill-primary text-primary"/> 4.9 <span className="mx-1">·</span> 32 min
                    </div>
                    <div className="font-display text-xl">₦8,500</div>
                  </div>
                  <Button size="sm" variant="primary" icon={Plus}>Add to bag</Button>
                </div>
              </div>

              {/* Restaurant / Chef card */}
              <div className="surface-card p-0 overflow-hidden hover-lift">
                <div className="h-32 gradient-warm relative">
                  <div className="absolute -bottom-8 left-5 size-16 rounded-2xl gradient-gold shadow-gold grid place-items-center text-primary-foreground font-display text-2xl">A</div>
                </div>
                <div className="pt-12 p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-display text-xl">Chef Adaeze</div>
                      <div className="text-xs text-muted-foreground">Home kitchen · Ikoyi</div>
                    </div>
                    <Badge tone="success"><ShieldCheck className="size-3"/> Verified</Badge>
                  </div>
                  <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Star className="size-3 fill-primary text-primary"/> 4.9</span>
                    <span>·</span><span>142 meals</span><span>·</span><span>Free delivery over ₦15k</span>
                  </div>
                </div>
              </div>

              {/* Order card */}
              <div className="surface-card p-5 hover-lift">
                <div className="flex items-center justify-between">
                  <Badge tone="info"><Clock className="size-3"/> In the kitchen</Badge>
                  <span className="text-xs text-muted-foreground font-mono">#FLK-8241</span>
                </div>
                <div className="mt-4 font-display text-xl">3 meals · ₦18,400</div>
                <div className="mt-1 text-xs text-muted-foreground">Ordered 12 min ago · ETA 6:42 PM</div>
                <div className="mt-5 flex -space-x-2">
                  {["gradient-gold","bg-warm-black","bg-primary-soft"].map((c,i)=>(
                    <div key={i} className={`size-10 rounded-xl ${c} ring-2 ring-card shadow-soft`}/>
                  ))}
                </div>
                <div className="mt-5 flex gap-2">
                  <Button size="sm" variant="outlined">Details</Button>
                  <Button size="sm" variant="primary" icon={Bike}>Track</Button>
                </div>
              </div>

              {/* Tracking card */}
              <div className="surface-card p-6 md:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">Live tracking</div>
                    <div className="font-display text-2xl mt-1">Arriving in <span className="text-primary">18 min</span></div>
                  </div>
                  <div className="grid size-12 place-items-center rounded-full bg-success/12 text-success pulse-ring"><Bike className="size-5"/></div>
                </div>
                <div className="mt-6 grid grid-cols-4 gap-2">
                  {[
                    { i: CheckCircle2, l: "Confirmed", done: true },
                    { i: ChefHat, l: "Cooking", done: true },
                    { i: Package, l: "Packed", done: true, current: true },
                    { i: Bike, l: "On the way", done: false },
                  ].map((s, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                      <div className={`grid size-10 place-items-center rounded-full transition-all ${s.done ? "gradient-gold text-primary-foreground shadow-gold" : "bg-secondary text-muted-foreground"} ${s.current ? "pulse-ring" : ""}`}>
                        <s.i className="size-4"/>
                      </div>
                      <div className="text-xs font-medium">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 h-1.5 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full w-3/4 gradient-gold rounded-full" />
                </div>
              </div>

              {/* Payment card */}
              <div className="surface-card p-0 overflow-hidden hover-lift">
                <div className="gradient-noir p-6 text-cream">
                  <div className="flex items-center justify-between">
                    <div className="text-xs uppercase tracking-widest text-cream/60">Folak · Wallet</div>
                    <CreditCard className="size-5 text-primary"/>
                  </div>
                  <div className="mt-8 font-display text-3xl tabular-nums">₦48,200.00</div>
                  <div className="mt-1 text-xs text-cream/60">•••• 4829 · Adaeze O.</div>
                </div>
                <div className="flex divide-x divide-border">
                  <button className="flex-1 py-3 text-sm font-medium hover:bg-secondary transition-colors">Top up</button>
                  <button className="flex-1 py-3 text-sm font-medium text-primary hover:bg-primary-soft transition-colors">Pay a chef</button>
                </div>
              </div>
            </div>
          </Section>

          <Section id="navigation" eyebrow="07 — Components" title="Navigation" description="Three surfaces: desktop navbar, mobile bottom bar, and a sidebar for chef & operations.">
            <div className="space-y-6">
              {/* Desktop navbar */}
              <div className="surface-card p-0 overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-border/60">
                  <div className="flex items-center gap-2.5">
                    <div className="grid size-8 place-items-center rounded-xl gradient-gold shadow-gold text-primary-foreground font-display text-sm">f</div>
                    <span className="font-display text-lg font-semibold">Folak</span>
                  </div>
                  <nav className="hidden md:flex items-center gap-1">
                    {["Menu","Chefs","Occasions","Journal"].map((l,i)=>(
                      <a key={l} className={`rounded-full px-4 py-2 text-sm transition-colors ${i===0 ? "bg-secondary text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`}>{l}</a>
                    ))}
                  </nav>
                  <div className="flex items-center gap-2">
                    <button className="grid size-10 place-items-center rounded-full hover:bg-secondary"><Search className="size-4"/></button>
                    <button className="grid size-10 place-items-center rounded-full hover:bg-secondary relative">
                      <Bell className="size-4"/>
                      <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive ring-2 ring-card"/>
                    </button>
                    <Button size="sm" icon={ShoppingBag}>Bag · 3</Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                {/* Sidebar */}
                <div className="surface-card p-4">
                  <div className="px-2 py-3 text-xs uppercase tracking-widest text-muted-foreground">Chef console</div>
                  <nav className="space-y-1">
                    {[
                      { i: Utensils, l: "Today's kitchen", active: true, badge: "12" },
                      { i: Package, l: "Orders" },
                      { i: ChefHat, l: "Menu" },
                      { i: Truck, l: "Deliveries" },
                      { i: User, l: "Customers" },
                      { i: Settings, l: "Settings" },
                    ].map((it) => (
                      <a key={it.l} className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-colors cursor-pointer ${it.active ? "bg-primary-soft text-primary font-medium" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}>
                        <it.i className="size-4"/>
                        <span className="flex-1">{it.l}</span>
                        {it.badge && <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${it.active ? "gradient-gold text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>{it.badge}</span>}
                      </a>
                    ))}
                  </nav>
                  <div className="mt-4 border-t border-border pt-4">
                    <a className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary cursor-pointer">
                      <LogOut className="size-4"/> Sign out
                    </a>
                  </div>
                </div>

                {/* Top app bar mobile */}
                <div className="surface-card p-0 overflow-hidden lg:col-span-2">
                  <div className="flex items-center justify-between px-5 py-4 border-b border-border/60">
                    <button className="grid size-10 place-items-center rounded-full hover:bg-secondary"><Menu className="size-4"/></button>
                    <div className="text-center">
                      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Deliver to</div>
                      <div className="text-sm font-medium flex items-center gap-1"><MapPin className="size-3 text-primary"/> Lekki Phase 1</div>
                    </div>
                    <button className="grid size-10 place-items-center rounded-full hover:bg-secondary relative">
                      <Bell className="size-4"/>
                      <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive ring-2 ring-card"/>
                    </button>
                  </div>
                  {/* Bottom nav */}
                  <div className="p-10 gradient-warm flex justify-center">
                    <div className="w-full max-w-sm surface-card p-2 flex items-center justify-around">
                      {[
                        { i: Home, l: "Home", active: true },
                        { i: Search, l: "Explore" },
                        { i: ShoppingBag, l: "Bag" },
                        { i: Clock, l: "Orders" },
                        { i: User, l: "You" },
                      ].map((it) => (
                        <button key={it.l} className={`flex flex-col items-center gap-1 rounded-2xl px-3 py-2 text-[10px] font-medium transition-all ${it.active ? "text-primary" : "text-muted-foreground"}`}>
                          <div className={`grid size-9 place-items-center rounded-2xl transition-all ${it.active ? "gradient-gold text-primary-foreground shadow-gold" : ""}`}>
                            <it.i className="size-4"/>
                          </div>
                          {it.l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Section>

          <Section id="status" eyebrow="08 — Components" title="Status & badges" description="A single tonal system across order, kitchen, and delivery states.">
            <div className="grid gap-6 lg:grid-cols-3">
              <Tile>
                <div className="mb-4 text-sm font-medium">Order</div>
                <div className="flex flex-wrap gap-2">
                  <Badge tone="warning">Pending payment</Badge>
                  <Badge tone="info">Confirmed</Badge>
                  <Badge tone="gold">In transit</Badge>
                  <Badge tone="success">Delivered</Badge>
                  <Badge tone="danger">Cancelled</Badge>
                </div>
              </Tile>
              <Tile>
                <div className="mb-4 text-sm font-medium">Kitchen</div>
                <div className="flex flex-wrap gap-2">
                  <Badge tone="neutral">Queued</Badge>
                  <Badge tone="info">Prepping</Badge>
                  <Badge tone="warning">Cooking</Badge>
                  <Badge tone="gold">Plating</Badge>
                  <Badge tone="success">Ready</Badge>
                </div>
              </Tile>
              <Tile>
                <div className="mb-4 text-sm font-medium">Delivery</div>
                <div className="flex flex-wrap gap-2">
                  <Badge tone="neutral">Awaiting rider</Badge>
                  <Badge tone="info">Rider assigned</Badge>
                  <Badge tone="gold">On the way</Badge>
                  <Badge tone="success">Delivered</Badge>
                  <Badge tone="danger">Failed attempt</Badge>
                </div>
              </Tile>
            </div>
          </Section>

          <Section id="feedback" eyebrow="09 — Components" title="Loading, empty, error & success" description="States you feel, not just see.">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* Skeleton */}
              <Tile>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Skeleton</div>
                <div className="skeleton h-32 w-full mb-4" />
                <div className="skeleton h-4 w-3/4 mb-2" />
                <div className="skeleton h-4 w-1/2 mb-4" />
                <div className="flex justify-between">
                  <div className="skeleton h-4 w-16"/>
                  <div className="skeleton h-8 w-20"/>
                </div>
              </Tile>
              {/* Empty */}
              <Tile>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Empty</div>
                <div className="flex flex-col items-center text-center py-6">
                  <div className="grid size-16 place-items-center rounded-3xl bg-primary-soft text-primary mb-4"><ShoppingBag className="size-6"/></div>
                  <div className="font-display text-lg">Your bag is quiet</div>
                  <p className="text-xs text-muted-foreground mt-1 max-w-[220px]">Add a meal to feel the warmth.</p>
                  <Button size="sm" variant="outlined" icon={ArrowRight}>Browse menu</Button>
                </div>
              </Tile>
              {/* Error */}
              <Tile>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Error</div>
                <div className="flex flex-col items-center text-center py-6">
                  <div className="grid size-16 place-items-center rounded-3xl bg-destructive/12 text-destructive mb-4"><AlertTriangle className="size-6"/></div>
                  <div className="font-display text-lg">Payment didn't go through</div>
                  <p className="text-xs text-muted-foreground mt-1 max-w-[220px]">Your card was declined. No charge was made.</p>
                  <Button size="sm" variant="primary">Try again</Button>
                </div>
              </Tile>
              {/* Success */}
              <Tile>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Success</div>
                <div className="flex flex-col items-center text-center py-6">
                  <div className="grid size-16 place-items-center rounded-3xl bg-success/12 text-success mb-4 pulse-ring">
                    <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 12l5 5L20 6" style={{ strokeDasharray: 40, animation: "folak-check 600ms ease-out forwards" }}/>
                    </svg>
                  </div>
                  <div className="font-display text-lg">Order placed</div>
                  <p className="text-xs text-muted-foreground mt-1 max-w-[220px]">Chef Adaeze is on it. ETA 32 min.</p>
                  <Badge tone="success"><CheckCircle2 className="size-3"/> #FLK-8241</Badge>
                </div>
              </Tile>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {[
                { i: Info, tone: "info", t: "New chef in your area", d: "Chef Bimbo just opened in Ikoyi." },
                { i: AlertTriangle, tone: "warning", t: "Rain slowing rides", d: "Deliveries may take 10 min longer." },
                { i: CheckCircle2, tone: "success", t: "Order delivered", d: "Rate Chef Adaeze's Party Jollof." },
              ].map((n, i) => {
                const toneMap = { info: "bg-info/10 text-info", warning: "bg-warning/15 text-warning-foreground", success: "bg-success/12 text-success" } as const;
                return (
                  <div key={i} className="surface-card p-4 flex items-start gap-3 animate-fade-up">
                    <div className={`grid size-10 place-items-center rounded-2xl ${toneMap[n.tone as keyof typeof toneMap]}`}><n.i className="size-4"/></div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{n.t}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{n.d}</div>
                    </div>
                    <ChevronRight className="size-4 text-muted-foreground"/>
                  </div>
                );
              })}
            </div>
          </Section>

          <Section id="motion" eyebrow="10 — Motion" title="Motion & interaction" description="Fast (150–300ms). Cubic-bezier(0.22, 1, 0.36, 1). Never more movement than the moment deserves.">
            <div className="grid gap-6 md:grid-cols-3">
              <Tile>
                <div className="text-sm font-medium mb-4">Hover lift</div>
                <div className="hover-lift surface-card p-6 cursor-pointer">
                  <div className="font-display text-xl">Ewa Agoyin</div>
                  <div className="text-xs text-muted-foreground mt-1">Hover me</div>
                </div>
              </Tile>
              <Tile>
                <div className="text-sm font-medium mb-4">Pulse (live)</div>
                <div className="flex items-center gap-3">
                  <div className="grid size-12 place-items-center rounded-full bg-success/15 text-success pulse-ring"><Bike className="size-5"/></div>
                  <div>
                    <div className="text-sm font-medium">Rider approaching</div>
                    <div className="text-xs text-muted-foreground">2 min away</div>
                  </div>
                </div>
              </Tile>
              <Tile>
                <div className="text-sm font-medium mb-4">Fade up</div>
                <div className="space-y-2">
                  {[0,1,2].map(i=>(
                    <div key={i} className="animate-fade-up rounded-xl bg-secondary px-4 py-2 text-sm" style={{ animationDelay: `${i*120}ms` }}>Step {i+1}</div>
                  ))}
                </div>
              </Tile>
            </div>
          </Section>
        </main>

        <footer className="border-t border-border/60 mt-16">
          <div className="mx-auto max-w-7xl px-6 py-12 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="grid size-8 place-items-center rounded-xl gradient-gold shadow-gold text-primary-foreground font-display text-sm">f</div>
              <div>
                <div className="font-display text-base font-semibold">Folak Design System</div>
                <div className="text-xs text-muted-foreground">v1.0 · Homemade luxury, systemised.</div>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">AA compliant · Dark-mode ready · 8pt · Fraunces + Inter</div>
          </div>
        </footer>
      </div>
    </div>
  );
}
