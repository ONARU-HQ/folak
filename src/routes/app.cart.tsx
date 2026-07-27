import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppBackBar, StickyCTA } from "@/components/folak/app-shell";
import { MEALS } from "@/components/folak/ui";
import { Minus, Plus, Trash2, Tag, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/app/cart")({
  component: Cart,
  head: () => ({
    meta: [
      { title: "Bag — Folak" },
      { name: "description", content: "Review your Folak bag before checkout." },
      { property: "og:title", content: "Bag — Folak" },
      { property: "og:description", content: "Your Folak bag." },
    ],
  }),
});

function Cart() {
  const [items, setItems] = useState(
    MEALS.slice(0, 3).map((m, i) => ({ ...m, qty: i === 0 ? 2 : 1 })),
  );
  const sub = items.reduce((s, i) => s + i.price * i.qty, 0);
  const fee = 700;
  const total = sub + fee;

  return (
    <>
      <AppBackBar title="Your bag" />
      <div className="px-5 pb-40">
        <div className="mb-4 rounded-2xl bg-primary-soft px-4 py-3 text-sm text-primary">
          🎉 You unlocked <b>free delivery</b> · Kitchen closes at 10:30 PM.
        </div>

        <div className="space-y-3">
          {items.map((it, idx) => (
            <div key={it.id} className="surface-card flex gap-3 overflow-hidden p-0 pr-3">
              <img src={it.image} alt={it.name} className="size-24 shrink-0 object-cover" loading="lazy" />
              <div className="flex min-w-0 flex-1 flex-col justify-between py-3">
                <div>
                  <div className="truncate text-sm font-medium">{it.name}</div>
                  <div className="mt-0.5 truncate text-xs text-muted-foreground">
                    Medium · +Plantain
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-1 rounded-xl border border-border p-0.5">
                    <button
                      aria-label="Decrease"
                      onClick={() =>
                        setItems((cur) =>
                          cur
                            .map((c, i) => (i === idx ? { ...c, qty: c.qty - 1 } : c))
                            .filter((c) => c.qty > 0),
                        )
                      }
                      className="grid size-7 place-items-center rounded-lg hover:bg-secondary"
                    >
                      {it.qty > 1 ? <Minus className="size-3.5" /> : <Trash2 className="size-3.5 text-destructive" />}
                    </button>
                    <span className="w-6 text-center text-sm tabular-nums">{it.qty}</span>
                    <button
                      aria-label="Increase"
                      onClick={() =>
                        setItems((cur) => cur.map((c, i) => (i === idx ? { ...c, qty: c.qty + 1 } : c)))
                      }
                      className="grid size-7 place-items-center rounded-lg hover:bg-secondary"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <div className="font-display text-sm tabular-nums">
                    ₦{(it.price * it.qty).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Promo */}
        <div className="mt-5 flex items-center gap-2 rounded-2xl border border-dashed border-border bg-card px-4 py-3">
          <Tag className="size-4 text-primary" />
          <input
            placeholder="Add promo code"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <button className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold">Apply</button>
        </div>

        {/* Summary */}
        <div className="mt-5 space-y-2 rounded-2xl bg-secondary/60 p-4 text-sm">
          <Row label="Subtotal" value={`₦${sub.toLocaleString()}`} />
          <Row label="Delivery" value={`₦${fee.toLocaleString()}`} />
          <Row label="Service" value="₦0" />
          <div className="mt-2 border-t border-border pt-3">
            <Row label="Total" value={`₦${total.toLocaleString()}`} strong />
          </div>
        </div>
      </div>

      <StickyCTA>
        <Link
          to="/app/checkout"
          className="flex items-center justify-between rounded-2xl gradient-gold px-5 py-4 text-primary-foreground shadow-gold"
        >
          <span className="text-sm font-semibold">Checkout · {items.reduce((s, i) => s + i.qty, 0)} items</span>
          <span className="flex items-center gap-2 font-display tabular-nums">
            ₦{total.toLocaleString()} <ArrowRight className="size-4" />
          </span>
        </Link>
      </StickyCTA>
    </>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={strong ? "font-display text-base font-medium" : "text-muted-foreground"}>{label}</span>
      <span className={`tabular-nums ${strong ? "font-display text-lg font-medium" : ""}`}>{value}</span>
    </div>
  );
}
