import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader, Badge, Button } from "@/components/folak/ui";
import { RotateCcw, Star, ArrowRight, Package } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/orders")({
  component: Orders,
  head: () => ({
    meta: [
      { title: "Previous orders — Folak" },
      { name: "description", content: "Everything you've ordered from Folak, ready to re-order in one tap." },
      { property: "og:title", content: "Previous orders — Folak" },
      { property: "og:description", content: "Your Folak order history." },
    ],
  }),
});

const STATUS_TONE: Record<string, "gold" | "success" | "info" | "danger" | "warning"> = {
  pending: "warning", confirmed: "info", preparing: "gold", ready: "gold",
  out_for_delivery: "gold", delivered: "success", cancelled: "danger", failed: "danger",
};

function Orders() {
  const { user } = useAuth();
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["orders", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("orders")
        .select("id, order_number, status, total_kobo, created_at, order_items(name_snapshot, quantity, image_snapshot)")
        .order("created_at", { ascending: false })
        .limit(25);
      if (error) throw error;
      return data ?? [];
    },
  });

  return (
    <PageShell>
      <PageHeader eyebrow="Orders" title="Everything you've ordered." description="Re-order any favourite in a single tap — same kitchen, same warmth." />
      <section className="mx-auto max-w-5xl px-6 md:px-8 pb-20 space-y-4">
        {isLoading && <div className="text-center py-16 text-muted-foreground">Loading your orders…</div>}
        {!isLoading && orders.length === 0 && (
          <div className="surface-card p-12 text-center">
            <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-primary-soft text-primary">
              <Package className="size-7"/>
            </div>
            <h3 className="mt-4 font-display text-2xl">No orders yet.</h3>
            <p className="mt-2 text-sm text-muted-foreground">Explore today's kitchen and place your first order.</p>
            <Link to="/soups" className="mt-6 inline-block"><Button size="md" icon={ArrowRight}>Order soup packs</Button></Link>
          </div>
        )}
        {orders.map(o => {
          const items = (o.order_items ?? []) as any[];
          const summary = items.map(i => `${i.name_snapshot} ×${i.quantity}`).join(" · ") || "—";
          const img = items[0]?.image_snapshot || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80";
          const done = o.status === "delivered";
          return (
            <div key={o.id} className="surface-card p-5 hover-lift">
              <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5">
                <img src={img} alt="" loading="lazy" className="size-20 rounded-2xl object-cover"/>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={STATUS_TONE[o.status] ?? "neutral"}>{o.status.replace(/_/g, " ")}</Badge>
                    <span className="text-xs text-muted-foreground font-mono">#{o.order_number}</span>
                  </div>
                  <div className="mt-2 font-display text-lg truncate">{summary}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{new Date(o.created_at).toLocaleString()}</div>
                </div>
                <div className="hidden sm:flex flex-col items-end gap-2">
                  <div className="font-display text-xl tabular-nums">₦{Math.round(o.total_kobo / 100).toLocaleString()}</div>
                  <div className="flex gap-2">
                    {done ? (
                      <>
                        <Button size="sm" variant="outlined" icon={Star}>Rate</Button>
                        <Button size="sm" icon={RotateCcw}>Re-order</Button>
                      </>
                    ) : (
                      <Link to="/tracking"><Button size="sm" icon={ArrowRight}>Track</Button></Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </PageShell>
  );
}
