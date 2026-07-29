import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { PageShell, PageHeader, Button, Badge } from "@/components/folak/ui";
import { MapPin, CreditCard, Bell, ShieldCheck, LogOut, Heart, Package, ChevronRight, Settings, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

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
  const { user, signOut } = useAuth();
  const nav = useNavigate();

  const { data: profile } = useQuery({
    queryKey: ["profile", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, phone, loyalty_points, loyalty_tier, referral_code")
        .eq("id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const { data: orderCount = 0 } = useQuery({
    queryKey: ["order-count", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { count } = await supabase.from("orders").select("id", { count: "exact", head: true }).eq("user_id", user!.id);
      return count ?? 0;
    },
  });

  const displayName = profile?.full_name || user?.email?.split("@")[0] || "Guest";
  const initial = displayName.charAt(0).toUpperCase();

  async function handleSignOut() {
    await signOut();
    nav({ to: "/", replace: true });
  }

  return (
    <PageShell>
      <PageHeader eyebrow="Account" title={`Hello, ${displayName}.`} description="Your saved addresses, wallet, and preferences — all in one warm place.">
        <Badge tone="gold" dot={false}>
          <ShieldCheck className="size-3"/> Folak {profile?.loyalty_tier ?? "bronze"} · {orderCount} orders
        </Badge>
      </PageHeader>
      <section className="mx-auto max-w-6xl px-6 md:px-8 pb-20">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="surface-card p-4 h-fit">
            <div className="flex items-center gap-3 p-3">
              <div className="grid size-12 place-items-center rounded-2xl gradient-gold text-primary-foreground font-display text-lg shadow-gold">{initial}</div>
              <div className="min-w-0">
                <div className="font-medium truncate">{displayName}</div>
                <div className="text-xs text-muted-foreground truncate">{user?.email}</div>
              </div>
            </div>
            <nav className="mt-3 space-y-1">
              {[
                { i: Package, l: "Previous orders", to: "/orders" },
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
              <button onClick={handleSignOut} className="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
                <LogOut className="size-4"/> Sign out
              </button>
            </nav>
          </aside>

          <div className="space-y-6">
            <div className="surface-card p-6 md:p-8 gradient-noir text-cream">
              <div className="text-xs uppercase tracking-widest text-cream/60">Folak rewards</div>
              <div className="mt-3 font-display text-5xl tabular-nums">{(profile?.loyalty_points ?? 0).toLocaleString()} pts</div>
              <div className="mt-2 text-sm text-cream/70">Tier: <span className="capitalize">{profile?.loyalty_tier ?? "bronze"}</span> · Referral code <span className="font-mono">{profile?.referral_code ?? "—"}</span></div>
              <div className="mt-6 flex gap-3">
                <Button variant="primary" size="md">Redeem</Button>
                <Button variant="outlined" size="md" className="border-cream/20 text-cream hover:bg-cream/10 hover:text-cream hover:border-cream/40">History</Button>
              </div>
            </div>

            <div className="surface-card p-6 md:p-8">
              <h2 className="mb-5 font-display text-2xl">Saved addresses</h2>
              <AddressList userId={user?.id} />
            </div>

            <div className="surface-card p-6 md:p-8">
              <h2 className="mb-5 font-display text-2xl">Contact</h2>
              <div className="space-y-3 text-sm">
                <Row label="Email" value={user?.email ?? "—"} />
                <Row label="Phone" value={profile?.phone ?? "Add a phone number"} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-border p-4">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function AddressList({ userId }: { userId?: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ["addresses", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase.from("addresses").select("*").order("is_default", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  if (isLoading) return <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="size-4 animate-spin"/> Loading…</div>;
  if (!data?.length) return <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">No addresses yet. Add one during checkout.</div>;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {data.map(a => (
        <div key={a.id} className="rounded-2xl border border-border p-4 hover-lift">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium"><MapPin className="size-4 text-primary"/> {a.label}</div>
            {a.is_default && <Badge tone="gold" dot={false}>Default</Badge>}
          </div>
          <div className="mt-2 text-sm text-muted-foreground">{a.line1}{a.line2 ? `, ${a.line2}` : ""}, {a.city}</div>
        </div>
      ))}
    </div>
  );
}
