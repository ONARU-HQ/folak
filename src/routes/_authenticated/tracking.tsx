import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader, Button, Badge } from "@/components/folak/ui";
import { CheckCircle2, ChefHat, Package, Bike, Phone, MessageSquare } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/tracking")({
  component: Tracking,
  head: () => ({
    meta: [
      { title: "Track your order — Folak" },
      { name: "description", content: "Live tracking for your Folak order — from kitchen to door." },
      { property: "og:title", content: "Track your order — Folak" },
      { property: "og:description", content: "Live tracking from kitchen to door." },
    ],
  }),
});

const STEP_BY_STATUS: Record<string, number> = {
  pending: 0, confirmed: 1, preparing: 1, ready: 2, out_for_delivery: 3, delivered: 4,
};

function Tracking() {
  const { user } = useAuth();
  const { data: order, isLoading } = useQuery({
    queryKey: ["latest-order", user?.id],
    enabled: !!user,
    refetchInterval: 15000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("id, order_number, status, total_kobo, eta_minutes, created_at, order_items(name_snapshot, quantity, image_snapshot)")
        .in("status", ["pending","confirmed","preparing","ready","out_for_delivery"])
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) return <PageShell><div className="py-32 text-center text-muted-foreground">Fetching your order…</div></PageShell>;

  if (!order) {
    return (
      <PageShell>
        <PageHeader eyebrow="Tracking" title="No active order." description="When you place an order, live tracking appears here." />
        <div className="mx-auto max-w-md px-6 pb-20 text-center">
          <Link to="/soups"><Button size="lg">Order soup packs</Button></Link>
        </div>
      </PageShell>
    );
  }

  const currentStep = STEP_BY_STATUS[order.status] ?? 0;
  const items = (order.order_items ?? []) as any[];
  const firstItem = items[0];
  const img = firstItem?.image_snapshot || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80";

  const steps = [
    { i: CheckCircle2, l: "Order confirmed" },
    { i: ChefHat, l: "Folak Kitchen is cooking" },
    { i: Package, l: "Packed & sealed warm" },
    { i: Bike, l: "Rider on the way" },
    { i: CheckCircle2, l: "Delivered" },
  ];

  return (
    <PageShell>
      <PageHeader eyebrow={`Order #${order.order_number}`} title={order.eta_minutes ? `Arriving in ${order.eta_minutes} min.` : "Being prepared."} description="Folak Kitchen is cooking your meal fresh — we'll ping you at every step.">
        <Badge tone="success" dot={false}><CheckCircle2 className="size-3"/> {order.status.replace(/_/g, " ")}</Badge>
      </PageHeader>
      <section className="mx-auto max-w-6xl px-6 md:px-8 pb-20">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="surface-card p-0 overflow-hidden">
            <div className="relative aspect-[4/3] gradient-warm">
              <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 25% 30%, oklch(0.72 0.15 68 / 0.15) 0%, transparent 40%), radial-gradient(circle at 70% 70%, oklch(0.62 0.13 155 / 0.15) 0%, transparent 40%)" }}/>
              <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" preserveAspectRatio="none">
                <path d="M 60 240 Q 180 200 220 140 T 340 60" fill="none" stroke="url(#lineg)" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 8"/>
                <defs><linearGradient id="lineg" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stopColor="oklch(0.62 0.17 62)"/><stop offset="100%" stopColor="oklch(0.82 0.13 82)"/></linearGradient></defs>
              </svg>
              <div className="absolute" style={{ left: "13%", top: "78%" }}>
                <div className="grid size-11 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold pulse-ring"><Bike className="size-5"/></div>
              </div>
              <div className="absolute" style={{ right: "12%", top: "15%" }}>
                <div className="grid size-10 place-items-center rounded-full bg-warm-black text-cream shadow-lux">🏠</div>
              </div>
            </div>
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-t border-border p-5">
              <div className="grid size-12 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold font-display text-lg">F</div>
              <div className="min-w-0">
                <div className="font-medium truncate">Folak Kitchen</div>
                <div className="text-xs text-muted-foreground truncate">Chef-cooked · dispatched from Ikoyi kitchen</div>
              </div>
              <div className="flex gap-2">
                <button aria-label="Call" className="grid size-11 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><Phone className="size-4"/></button>
                <button aria-label="Message" className="grid size-11 place-items-center rounded-full border border-border hover:border-primary hover:text-primary"><MessageSquare className="size-4"/></button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="surface-card p-6 md:p-8">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Live status</div>
              <div className="mt-2 font-display text-4xl capitalize">{order.status.replace(/_/g, " ")}</div>
              <div className="mt-1 text-sm text-muted-foreground">Placed {new Date(order.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
              <div className="mt-6 h-1.5 rounded-full bg-secondary overflow-hidden">
                <div className="h-full gradient-gold rounded-full transition-all" style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}/>
              </div>
              <ol className="mt-8 relative space-y-6 border-l border-border pl-6">
                {steps.map((s, i) => {
                  const done = i <= currentStep;
                  const current = i === currentStep;
                  return (
                    <li key={i} className="relative">
                      <div className={`absolute -left-[33px] grid size-6 place-items-center rounded-full ring-4 ring-background ${done ? "gradient-gold text-primary-foreground" : "bg-secondary text-muted-foreground"} ${current ? "pulse-ring" : ""}`}>
                        <s.i className="size-3"/>
                      </div>
                      <div className={`text-sm font-medium ${done ? "text-foreground" : "text-muted-foreground"}`}>{s.l}</div>
                    </li>
                  );
                })}
              </ol>
            </div>
            {firstItem && (
              <div className="surface-card p-6 flex items-center gap-4">
                <img src={img} alt="" loading="lazy" className="size-16 rounded-2xl object-cover"/>
                <div className="min-w-0 flex-1">
                  <div className="font-medium truncate">{firstItem.name_snapshot} ×{firstItem.quantity}</div>
                  {items.length > 1 && <div className="text-xs text-muted-foreground">+ {items.length - 1} more item{items.length > 2 ? "s" : ""}</div>}
                </div>
                <div className="font-display tabular-nums">₦{Math.round(order.total_kobo / 100).toLocaleString()}</div>
              </div>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
