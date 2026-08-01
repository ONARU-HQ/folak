import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode, type ComponentType } from "react";
import { useAuth } from "@/hooks/useAuth";
import {
  Search, ShoppingBag, User, Home, Clock, Menu as MenuIcon, X, Bell, MapPin,
  Instagram, Twitter, Facebook, ArrowRight, Star, Plus, Heart, Sparkles,
} from "lucide-react";

/* ---------- Primitives ---------- */

export function Button({
  variant = "primary", size = "md", children, icon: Icon, className = "", type = "button",
  as = "button", to, hash, href, onClick, disabled,
}: {
  variant?: "primary" | "secondary" | "ghost" | "outlined" | "destructive" | "dark";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  icon?: ComponentType<{ className?: string }>;
  className?: string;
  type?: "button" | "submit";
  as?: "button" | "link" | "a";
  to?: string; hash?: string; href?: string; onClick?: () => void; disabled?: boolean;
}) {
  const sizes = {
    sm: "h-9 px-4 text-sm rounded-xl gap-1.5",
    md: "h-11 px-5 text-sm rounded-2xl gap-2",
    lg: "h-14 px-7 text-base rounded-2xl gap-2.5",
  };
  const variants = {
    primary: "gradient-gold text-primary-foreground shadow-gold hover:brightness-105",
    secondary: "bg-secondary text-secondary-foreground hover:bg-accent",
    ghost: "text-foreground hover:bg-secondary",
    outlined: "border border-border bg-transparent text-foreground hover:border-primary hover:text-primary",
    destructive: "bg-destructive text-destructive-foreground hover:brightness-110",
    dark: "bg-warm-black text-cream hover:brightness-110",
  };
  const cls = `inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${sizes[size]} ${variants[variant]} ${className}`;
  const content = (<>{Icon && <Icon className="size-4" />}{children}</>);
  if (as === "link" && to) return <Link to={to} hash={hash} className={cls}>{content}</Link>;
  if (as === "a" && href) return <a href={href} className={cls}>{content}</a>;
  return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{content}</button>;
}

export function Badge({ tone = "neutral", children, dot = true }: {
  tone?: "neutral" | "success" | "warning" | "info" | "gold" | "danger";
  children: ReactNode; dot?: boolean;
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

export function SectionTitle({ eyebrow, title, description, align = "left" }: {
  eyebrow?: string; title: string; description?: string; align?: "left" | "center";
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
          <span className="size-1.5 rounded-full bg-primary" /> {eyebrow}
        </div>
      )}
      <h2 className="font-display text-4xl font-medium tracking-tight text-foreground md:text-5xl">{title}</h2>
      {description && <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, description, children }: {
  eyebrow: string; title: string; description?: string; children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-border/60">
      <div className="absolute inset-0 gradient-warm" />
      <div className="absolute -right-32 -top-32 size-[420px] rounded-full bg-primary/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-14 md:pt-24 md:pb-20">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary backdrop-blur">
          <span className="size-1.5 rounded-full bg-primary" /> {eyebrow}
        </div>
        <h1 className="font-display text-5xl font-medium tracking-tight md:text-7xl">{title}</h1>
        {description && <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </div>
  );
}

/* ---------- Meal Card ---------- */

export interface Meal {
  id: string; name: string; chef: string; price: number; rating: number;
  minutes: number; image: string; tag?: string; category?: string;
}

export function MealCard({ meal, priority = false }: { meal: Meal; priority?: boolean }) {
  return (
    <article className="group surface-card overflow-hidden p-0 hover-lift">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={meal.image} alt={meal.name}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          {meal.tag && <Badge tone="gold" dot={false}>{meal.tag}</Badge>}
          <button aria-label="Save to wishlist"
            className="ml-auto grid size-9 place-items-center rounded-full bg-cream/90 text-warm-black backdrop-blur transition-transform hover:scale-110">
            <Heart className="size-4" />
          </button>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-black/50 to-transparent" />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-medium leading-tight truncate">{meal.name}</h3>
            <p className="mt-1 truncate text-xs text-muted-foreground">by {meal.chef}</p>
          </div>
          <div className="shrink-0 font-display text-lg tabular-nums">₦{meal.price.toLocaleString()}</div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Star className="size-3.5 fill-primary text-primary" /> {meal.rating}
            <span className="mx-1">·</span>
            <Clock className="size-3.5" /> {meal.minutes} min
          </div>
          <button aria-label={`Add ${meal.name}`}
            className="grid size-9 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold transition-transform hover:scale-110">
            <Plus className="size-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

/* ---------- Nav / Footer ---------- */

const NAV_LINKS = [
  { to: "/menu", label: "Today's menu" },
  { to: "/meals", label: "Meals" },
  { to: "/soups", label: "Soups" },
  { to: "/swallow", label: "Swallow" },
  { to: "/drinks", label: "Drinks" },
  { to: "/office", label: "Office Lunch" },
  { to: "/catering", label: "Catering" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 md:h-20 md:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="grid size-9 place-items-center rounded-2xl gradient-gold shadow-gold">
              <span className="font-display text-lg font-semibold text-primary-foreground">f</span>
            </div>
            <span className="font-display text-xl font-semibold tracking-tight">Folak</span>
          </Link>
          <nav className="hidden justify-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => {
              const active = pathname === l.to;
              return (
                <Link key={l.to} to={l.to}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${active ? "bg-secondary font-medium text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  {l.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center justify-end gap-1.5">
            <Link to="/wishlist" aria-label="Wishlist"
              className="hidden size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:grid">
              <Heart className="size-4" />
            </Link>
            {user ? (
              <Link to="/profile" aria-label="Profile"
                className="hidden size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground md:grid">
                <User className="size-4" />
              </Link>
            ) : (
              <Link to="/auth"
                className="hidden md:inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary">
                Sign in
              </Link>
            )}
            <Link to="/checkout"
              className="inline-flex h-11 items-center gap-2 rounded-full gradient-gold pl-4 pr-5 text-primary-foreground shadow-gold transition-transform hover:scale-[1.02]">
              <ShoppingBag className="size-4" />
              <span className="text-sm font-medium">Bag · 3</span>
            </Link>
            <button aria-label="Menu" onClick={() => setOpen(true)}
              className="grid size-10 place-items-center rounded-full hover:bg-secondary lg:hidden">
              <MenuIcon className="size-5" />
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-warm-black/40 backdrop-blur-sm animate-fade-up" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-background shadow-lux animate-fade-up">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="font-display text-xl font-semibold">Menu</span>
              <button onClick={() => setOpen(false)} aria-label="Close" className="grid size-10 place-items-center rounded-full hover:bg-secondary">
                <X className="size-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-4">
              {NAV_LINKS.map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-medium text-foreground transition-colors hover:bg-secondary">
                  {l.label}<ArrowRight className="size-4 text-muted-foreground" />
                </Link>
              ))}
              <div className="my-3 border-t border-border" />
              {[{to:"/about",l:"About"},{to:"/contact",l:"Contact"},{to:"/office-plans",l:"Office plans"},{to:"/catering-status",l:"Catering requests"},{to:"/profile",l:"Profile"},{to:"/orders",l:"Previous orders"},{to:"/wishlist",l:"Wishlist"}].map(x=>(
                <Link key={x.to} to={x.to} onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                  {x.l}<ArrowRight className="size-4" />
                </Link>
              ))}
              {user ? (
                <button onClick={() => { setOpen(false); signOut(); }}
                  className="mt-2 flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm text-destructive transition-colors hover:bg-destructive/10">
                  Sign out<ArrowRight className="size-4"/>
                </button>
              ) : (
                <Link to="/auth" onClick={() => setOpen(false)}
                  className="mt-2 flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary-soft">
                  Sign in<ArrowRight className="size-4"/>
                </Link>
              )}
            </nav>
            <div className="border-t border-border p-5">
              <Button as="link" to="/menu" size="lg" icon={Sparkles} className="w-full">Order now</Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function MobileTabBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const items = [
    { to: "/", i: Home, l: "Home" },
    { to: "/menu", i: Search, l: "Menu" },
    { to: "/checkout", i: ShoppingBag, l: "Bag" },
    { to: "/orders", i: Clock, l: "Orders" },
    { to: "/profile", i: User, l: "You" },
  ];
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center p-3 md:hidden">
      <nav className="pointer-events-auto w-full max-w-md surface-card flex items-center justify-around p-2">
        {items.map((it) => {
          const active = it.to === "/" ? pathname === "/" : pathname.startsWith(it.to);
          return (
            <Link key={it.to} to={it.to}
              className={`flex flex-col items-center gap-1 rounded-2xl px-3 py-1.5 text-[10px] font-medium transition-all ${active ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`grid size-9 place-items-center rounded-2xl transition-all ${active ? "gradient-gold text-primary-foreground shadow-gold" : ""}`}>
                <it.i className="size-4" />
              </div>
              {it.l}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 gradient-noir text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="grid size-10 place-items-center rounded-2xl gradient-gold shadow-gold">
                <span className="font-display text-lg font-semibold text-primary-foreground">f</span>
              </div>
              <span className="font-display text-2xl font-semibold tracking-tight">Folak</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              Premium catering, healthy bowls and corporate meals — cooked in our own kitchen and
              delivered beautifully across Lagos.
            </p>
            <div className="mt-6 flex gap-2">
              {[Instagram, Twitter, Facebook].map((I, i) => (
                <a key={i} href="#" aria-label="Social"
                  className="grid size-10 place-items-center rounded-full border border-cream/15 transition-colors hover:border-primary hover:text-primary">
                  <I className="size-4" />
                </a>
              ))}
            </div>
          </div>
          {[
            { t: "Order", links: [["/menu","Today's menu"],["/meals","Meals"],["/soups","Soups"],["/swallow","Swallow"],["/drinks","Drinks"]] },
            { t: "Company", links: [["/about","About"],["/catering","Catering"],["/office","Corporate meals"],["/catering","Private events"],["/contact","FAQs"],["/contact","Contact"],["/contact","Careers"]] },
            { t: "Account", links: [["/profile","Profile"],["/orders","Orders"],["/wishlist","Wishlist"],["/tracking","Track order"]] },
          ].map((col) => (
            <div key={col.t}>
              <div className="text-xs uppercase tracking-widest text-cream/50">{col.t}</div>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map(([to, label]) => (
                  <li key={label}><Link to={to} className="text-cream/80 transition-colors hover:text-primary">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/50 md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} Folak Foods Ltd · Made with warmth in Lagos.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Data (shared demo catalogue) ---------- */

import heroJollof from "@/assets/hero-jollof.jpg";
import egusiImg from "@/assets/egusi.jpg";
import suyaImg from "@/assets/suya.jpg";
import chapmanImg from "@/assets/chapman.jpg";
import swallowImg from "@/assets/swallow.jpg";
import cateringImg from "@/assets/catering.jpg";

export const IMG = {
  hero: heroJollof, egusi: egusiImg, suya: suyaImg, chapman: chapmanImg,
  swallow: swallowImg, catering: cateringImg,
};

export const MEALS: Meal[] = [
  { id: "jollof", name: "Smoky Party Jollof", chef: "Folak Kitchen", price: 8500, rating: 4.9, minutes: 32, image: heroJollof, tag: "Chef's pick", category: "meals" },
  { id: "egusi", name: "Egusi & Pounded Yam", chef: "Folak Kitchen", price: 9200, rating: 4.9, minutes: 38, image: egusiImg, tag: "Signature", category: "soups" },
  { id: "suya", name: "Yaji Suya Platter", chef: "Folak Kitchen", price: 7400, rating: 4.8, minutes: 25, image: suyaImg, category: "meals" },
  { id: "chapman", name: "Folak Chapman", chef: "Folak Kitchen", price: 3200, rating: 4.9, minutes: 8, image: chapmanImg, tag: "Cold", category: "drinks" },
  { id: "efo-riro", name: "Efo Riro & Semo", chef: "Folak Kitchen", price: 8800, rating: 4.8, minutes: 34, image: swallowImg, category: "swallow" },
  { id: "small-chops", name: "Owambe Small Chops", chef: "Folak Kitchen", price: 12500, rating: 4.9, minutes: 45, image: cateringImg, tag: "Serves 6", category: "catering" },
];

/* ---------- Page shell ---------- */

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteNav />
      <main className="flex-1 pb-24 md:pb-0">{children}</main>
      <SiteFooter />
      <MobileTabBar />
    </div>
  );
}

/* re-export lucide handful for pages */
export { Search, MapPin, Bell, Heart, ShoppingBag, Star, Clock, Plus, ArrowRight, Sparkles };
