import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { PageShell, PageHeader, Button, Badge, MEALS } from "@/components/folak/ui";
import { Plus, Minus, Trash2, MapPin, Ticket, CreditCard, ShieldCheck, MessageSquare, ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/checkout")({
  component: Checkout,
  head: () => ({
    meta: [
      { title: "Checkout — Folak" },
      { name: "description", content: "Review your bag, apply a promo, and check out securely." },
      { property: "og:title", content: "Checkout — Folak" },
      { property: "og:description", content: "Secure checkout." },
    ],
  }),
});

function Checkout() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [items, setItems] = useState(MEALS.slice(0, 3).map((m, i) => ({ ...m, qty: i === 0 ? 2 : 1 })));
  const [pay, setPay] = useState<"card" | "transfer" | "wallet">("card");
  const [note, setNote] = useState("");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = 1500; const service = Math.round(subtotal * 0.03);
  const total = subtotal + delivery + service;

  async function placeOrder() {
    if (!user) return;
    setPlacing(true); setError(null);
    try {
      const orderNumber = `FLK-${Date.now().toString().slice(-6)}`;
      const { data: order, error: orderErr } = await supabase.from("orders").insert({
        order_number: orderNumber,
        user_id: user.id,
        status: "pending",
        payment_status: pay === "wallet" ? "paid" : "unpaid",
        payment_method: pay,
        subtotal_kobo: subtotal * 100,
        delivery_fee_kobo: delivery * 100,
        service_fee_kobo: service * 100,
        discount_kobo: 0,
        total_kobo: total * 100,
        notes: note || null,
        status_timeline: [{ status: "pending", at: new Date().toISOString() }],
      }).select("id").single();
      if (orderErr) throw orderErr;

      const { error: itemsErr } = await supabase.from("order_items").insert(
        items.map(it => ({
          order_id: order.id,
          name_snapshot: it.name,
          image_snapshot: it.image,
          unit_price_kobo: it.price * 100,
          quantity: it.qty,
          line_total_kobo: it.price * it.qty * 100,
        }))
      );
      if (itemsErr) throw itemsErr;

      nav({ to: "/tracking" });
    } catch (e: any) {
      setError(e?.message ?? "Could not place order");
    } finally {
      setPlacing(false);
    }
  }

  return (
    <PageShell>
      <PageHeader eyebrow="Checkout" title="Almost warm." description="Review your order, choose delivery, and pay in seconds." />
      <section className="mx-auto max-w-7xl px-6 md:px-8 pb-20">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            {/* Delivery */}
            <div className="surface-card p-6 md:p-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-2xl">Deliver to</h2>
                <Badge tone="success"><MapPin className="size-3"/> Verified zone</Badge>
              </div>
              <div className="rounded-2xl border border-border p-4 flex items-start gap-3">
                <div className="grid size-10 place-items-center rounded-2xl bg-primary-soft text-primary"><MapPin className="size-5"/></div>
                <div className="flex-1">
                  <div className="text-sm font-medium">12B Admiralty Way, Lekki Phase 1</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Lagos · ETA 32 min</div>
                </div>
                <button className="text-xs font-medium text-primary hover:underline">Change</button>
              </div>
              <label className="mt-4 block">
                <div className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><MessageSquare className="size-3.5"/> Delivery instructions</div>
                <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ring bell twice. Leave with security if I don't answer."
                  className="mt-2 w-full resize-none rounded-2xl border border-border bg-card p-3 text-sm outline-none focus:border-primary"/>
              </label>
            </div>

            {/* Items */}
            <div className="surface-card p-6 md:p-8">
              <h2 className="mb-5 font-display text-2xl">Your bag · {items.length} items</h2>
              <ul className="divide-y divide-border">
                {items.map(it => (
                  <li key={it.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-4">
                    <img src={it.image} alt="" loading="lazy" className="size-16 rounded-2xl object-cover"/>
                    <div className="min-w-0">
                      <div className="truncate font-medium">{it.name}</div>
                      <div className="mt-0.5 text-xs text-muted-foreground truncate">by {it.chef}</div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1">
                        <button onClick={()=>setItems(items.map(x=>x.id===it.id?{...x,qty:Math.max(1,x.qty-1)}:x))} className="grid size-8 place-items-center rounded-full hover:bg-secondary"><Minus className="size-3.5"/></button>
                        <div className="w-6 text-center text-sm font-medium tabular-nums">{it.qty}</div>
                        <button onClick={()=>setItems(items.map(x=>x.id===it.id?{...x,qty:x.qty+1}:x))} className="grid size-8 place-items-center rounded-full gradient-gold text-primary-foreground shadow-gold"><Plus className="size-3.5"/></button>
                      </div>
                      <div className="hidden sm:block w-20 text-right font-display tabular-nums">₦{(it.price*it.qty).toLocaleString()}</div>
                      <button onClick={()=>setItems(items.filter(x=>x.id!==it.id))} aria-label="Remove" className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><Trash2 className="size-4"/></button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex h-12 items-center gap-3 rounded-2xl border border-border bg-card px-4 focus-within:border-primary">
                <Ticket className="size-4 text-muted-foreground"/>
                <input placeholder="Promo or referral code" defaultValue="WELCOME10" className="flex-1 bg-transparent text-sm outline-none"/>
                <Badge tone="success" dot={false}>−10%</Badge>
              </div>
            </div>

            {/* Payment */}
            <div className="surface-card p-6 md:p-8">
              <h2 className="mb-5 font-display text-2xl">Payment</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { id: "card", l: "Card", d: "Visa · Master · Verve" },
                  { id: "transfer", l: "Transfer", d: "Bank / USSD" },
                  { id: "wallet", l: "Folak Wallet", d: "₦48,200" },
                ].map(o => (
                  <button key={o.id} onClick={()=>setPay(o.id as typeof pay)}
                    className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${pay===o.id ? "border-primary bg-primary-soft" : "border-border bg-card hover:border-primary"}`}>
                    <CreditCard className={`size-5 ${pay===o.id ? "text-primary" : "text-muted-foreground"}`}/>
                    <div className="mt-3 font-medium">{o.l}</div>
                    <div className="text-xs text-muted-foreground">{o.d}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:sticky lg:top-24 h-fit space-y-4">
            <div className="surface-card p-6 md:p-8">
              <h2 className="font-display text-2xl">Summary</h2>
              <dl className="mt-5 space-y-3 text-sm">
                {[["Subtotal",subtotal],["Delivery",delivery],["Service fee",service]].map(([k,v])=>(
                  <div key={k as string} className="flex justify-between"><dt className="text-muted-foreground">{k}</dt><dd className="tabular-nums">₦{(v as number).toLocaleString()}</dd></div>
                ))}
                <div className="my-2 border-t border-border"/>
                <div className="flex items-baseline justify-between">
                  <dt className="font-display text-lg">Total</dt>
                  <dd className="font-display text-3xl tabular-nums">₦{total.toLocaleString()}</dd>
                </div>
              </dl>
              {error && <div className="mt-4 rounded-xl bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</div>}
              <Button size="lg" className="mt-6 w-full" icon={placing ? Loader2 : ArrowRight} disabled={placing || items.length === 0} onClick={placeOrder}>
                {placing ? "Placing order…" : "Place order"}
              </Button>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="size-3.5 text-success"/> Secured by Paystack · 256-bit TLS
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
