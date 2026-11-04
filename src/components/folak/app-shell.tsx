import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Home, Search, Receipt, Gift, User, ChevronLeft, Bell, MapPin } from "lucide-react";

/* ---------------- Mobile app chrome ---------------- */

export function AppFrame({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="folak-night relative mx-auto flex min-h-screen w-full max-w-[520px] flex-col overflow-x-clip bg-background text-foreground">
      {/* Warm ambient glows */}
      <div aria-hidden className="pointer-events-none absolute -left-32 top-40 size-96 rounded-full bg-gold/10 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -right-28 bottom-24 size-80 rounded-full bg-burnt/10 blur-[110px]" />
      {/* Keyed by route so each screen replays its staggered entrance */}
      <div key={pathname} className="app-stage relative flex-1 pb-28">
        {children}
      </div>
      <AppTabBar />
    </div>
  );
}

export function AppTopBar({
  location = "Ikoyi, Lagos",
  unread = 2,
}: { location?: string; unread?: number }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/40 bg-background/85 backdrop-blur-xl">
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <Link to="/app/addresses" className="flex min-w-0 items-center gap-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-2xl bg-primary-soft text-primary">
            <MapPin className="size-4" />
          </span>
          <span className="min-w-0">
            <span className="block text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
              Deliver to
            </span>
            <span className="block truncate text-sm font-semibold">{location}</span>
          </span>
        </Link>
        <Link
          to="/app/notifications"
          aria-label="Notifications"
          className="relative grid size-11 shrink-0 place-items-center rounded-2xl bg-secondary text-foreground hover:bg-accent"
        >
          <Bell className="size-5" />
          {unread > 0 && (
            <span className="absolute right-2 top-2 grid h-4 min-w-[16px] place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
              {unread}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}

export function AppBackBar({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/40 bg-background/90 backdrop-blur-xl">
      <div className="grid h-16 grid-cols-[auto_1fr_auto] items-center gap-3 px-5">
        <button
          onClick={() => window.history.back()}
          aria-label="Back"
          className="grid size-10 place-items-center rounded-2xl bg-secondary hover:bg-accent"
        >
          <ChevronLeft className="size-5" />
        </button>
        <h1 className="truncate text-center font-display text-lg font-medium">{title}</h1>
        <div className="min-w-10 justify-self-end">{right}</div>
      </div>
    </header>
  );
}

const TABS = [
  { to: "/app", i: Home, l: "Home", exact: true as boolean | undefined },
  { to: "/app/search", i: Search, l: "Search", exact: undefined as boolean | undefined },
  { to: "/app/orders", i: Receipt, l: "Orders", exact: undefined as boolean | undefined },
  { to: "/app/rewards", i: Gift, l: "Rewards", exact: undefined as boolean | undefined },
  { to: "/app/profile", i: User, l: "You", exact: undefined as boolean | undefined },
] as const;

function AppTabBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav
      aria-label="Primary"
      className="animate-fade-up fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[520px] px-4 pb-[max(env(safe-area-inset-bottom),16px)] pt-2"
    >
      <div className="surface-card flex items-center justify-around p-2 shadow-lux">
        {TABS.map((t) => {
          const active = t.exact ? pathname === t.to : pathname.startsWith(t.to);
          return (
            <Link
              key={t.to}
              to={t.to}
              className="flex flex-1 flex-col items-center gap-1 rounded-2xl py-1.5 text-[10px] font-medium"
            >
              <span
                className={`grid size-11 place-items-center rounded-2xl transition-all ${
                  active
                    ? "gradient-gold text-primary-foreground shadow-gold"
                    : "text-muted-foreground"
                }`}
              >
                <t.i className="size-[18px]" />
              </span>
              <span className={active ? "text-primary" : "text-muted-foreground"}>{t.l}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/* ---------------- Reusable bits ---------------- */

export function StickyCTA({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-[520px] border-t border-border/60 bg-background/95 px-5 pb-[max(env(safe-area-inset-bottom),16px)] pt-4 backdrop-blur-xl">
      {children}
    </div>
  );
}

export function ListRow({
  icon: Icon,
  label,
  hint,
  to,
  tone = "default",
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  hint?: string;
  to?: string;
  tone?: "default" | "danger";
}) {
  const inner = (
    <div className="flex items-center gap-4 px-4 py-3.5">
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-2xl ${
          tone === "danger" ? "bg-destructive/10 text-destructive" : "bg-secondary text-foreground"
        }`}
      >
        <Icon className="size-[18px]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-sm font-medium ${tone === "danger" ? "text-destructive" : ""}`}>
          {label}
        </span>
        {hint && <span className="block truncate text-xs text-muted-foreground">{hint}</span>}
      </span>
      <ChevronLeft className="size-4 shrink-0 rotate-180 text-muted-foreground" />
    </div>
  );
  if (to) return <Link to={to} className="block rounded-2xl hover:bg-secondary/60">{inner}</Link>;
  return <div className="rounded-2xl">{inner}</div>;
}
