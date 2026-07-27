import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppBackBar, StickyCTA } from "@/components/folak/app-shell";
import { MapPin, Clock, MessageSquare, ChevronRight, Bike, Package } from "lucide-react";

export const Route = createFileRoute("/app/checkout")({
  component: Checkout,
  head: () => ({
    meta: [
      { title: "Checkout — Folak" },
      { name: "description", content: "Fast, secure Folak checkout." },
      { property: "og:title", content: "Checkout — Folak" },
      { property: "og:description", content: "Fast, secure Folak checkout." },
    ],
  }),
});

function Checkout() {
  const [mode, setMode] = useState<"deliver" | "pickup">("deliver");
  return (
    <>
      <AppBackBar title="Checkout" />
      <div className="px-5 pb-40 space-y-5">
        {/* Toggle */}
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-secondary p-1">
          {(["deliver", "pickup"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-medium transition-all ${
                mode === m ? "bg-background shadow-soft" : "text-muted-foreground"
              }`}
            >
              {m === "deliver" ? <Bike className="size-4" /> : <Package className="size-4" />}
              {m === "deliver" ? "Deliver" : "Pickup"}
            </button>
          ))}
        </div>

        {/* Address */}
        <Link to="/app/addresses" className="surface-card flex items-center gap-4 p-4">
          <span className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary">
            <MapPin className="size-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Delivery address
            </span>
            <span className="block truncate text-sm font-medium">14B Bourdillon Rd, Ikoyi</span>
            <span className="block truncate text-xs text-muted-foreground">Flat 3 · Ring 2x on arrival</span>
          </span>
          <ChevronRight className="size-5 text-muted-foreground" />
        </Link>

        {/* Time */}
        <div className="surface-card p-4">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <Clock className="size-3.5" /> Delivery time
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button className="rounded-2xl border border-primary bg-primary-soft px-4 py-3 text-left">
              <div className="text-xs font-semibold text-primary">Now</div>
              <div className="text-sm">32 – 42 min</div>
            </button>
            <button className="rounded-2xl border border-border px-4 py-3 text-left">
              <div className="text-xs font-semibold text-muted-foreground">Schedule</div>
              <div className="text-sm">Pick a time</div>
            </button>
          </div>
        </div>

        {/* Note */}
        <div className="surface-card p-4">
          <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <MessageSquare className="size-3.5" /> Note for the kitchen
          </label>
          <textarea
            rows={2}
            placeholder="No onions, extra plantain please"
            className="mt-2 w-full resize-none rounded-xl bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>

        {/* Summary */}
        <div className="rounded-2xl bg-secondary/60 p-4 text-sm">
          <Row label="Subtotal" value="₦21,300" />
          <Row label="Delivery" value="₦700" />
          <Row label="Rewards" value="− ₦500" tone="success" />
          <div className="mt-2 border-t border-border pt-3">
            <Row label="Total" value="₦21,500" strong />
          </div>
        </div>
      </div>

      <StickyCTA>
        <Link
          to="/app/payment"
          className="flex items-center justify-center gap-2 rounded-2xl gradient-gold px-5 py-4 text-primary-foreground shadow-gold text-sm font-semibold"
        >
          Continue to payment · ₦21,500
        </Link>
      </StickyCTA>
    </>
  );
}

function Row({
  label,
  value,
  strong,
  tone,
}: { label: string; value: string; strong?: boolean; tone?: "success" }) {
  return (
    <div className="flex items-center justify-between py-1">
      <span className={strong ? "font-display text-base font-medium" : "text-muted-foreground"}>{label}</span>
      <span
        className={`tabular-nums ${strong ? "font-display text-lg font-medium" : ""} ${
          tone === "success" ? "text-success" : ""
        }`}
      >
        {value}
      </span>
    </div>
  );
}
