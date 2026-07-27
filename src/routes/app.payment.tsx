import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppBackBar, StickyCTA } from "@/components/folak/app-shell";
import { CreditCard, Wallet, Landmark, Apple, Shield, Check } from "lucide-react";

export const Route = createFileRoute("/app/payment")({
  component: Payment,
  head: () => ({
    meta: [
      { title: "Payment — Folak" },
      { name: "description", content: "Pay securely with card, transfer, wallet or Apple Pay." },
      { property: "og:title", content: "Payment — Folak" },
      { property: "og:description", content: "Secure Folak payment." },
    ],
  }),
});

const METHODS = [
  { id: "card", i: CreditCard, l: "Visa · 4242", hint: "Expires 08/28", default: true },
  { id: "apple", i: Apple, l: "Apple Pay", hint: "Face ID" },
  { id: "transfer", i: Landmark, l: "Bank transfer", hint: "Instant confirm" },
  { id: "wallet", i: Wallet, l: "Folak Wallet", hint: "Balance ₦12,400" },
] as const;

function Payment() {
  const [sel, setSel] = useState<string>("card");
  return (
    <>
      <AppBackBar title="Payment" />
      <div className="px-5 pb-40 space-y-5">
        <div className="rounded-2xl bg-secondary/60 p-5 text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Amount due</div>
          <div className="mt-2 font-display text-4xl font-medium tabular-nums">₦21,500</div>
          <div className="mt-1 text-xs text-muted-foreground">3 items · Folak Kitchen · Ikoyi</div>
        </div>

        <div className="space-y-2">
          {METHODS.map((m) => {
            const on = sel === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setSel(m.id)}
                className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                  on ? "border-primary bg-primary-soft" : "border-border bg-card"
                }`}
              >
                <span className={`grid size-11 place-items-center rounded-2xl ${on ? "gradient-gold text-primary-foreground shadow-gold" : "bg-secondary text-foreground"}`}>
                  <m.i className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{m.l}</span>
                  <span className="block truncate text-xs text-muted-foreground">{m.hint}</span>
                </span>
                <span
                  className={`grid size-6 place-items-center rounded-full border ${
                    on ? "border-primary bg-primary text-primary-foreground" : "border-border"
                  }`}
                >
                  {on && <Check className="size-3.5" />}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Shield className="size-3.5 text-success" />
          Payments are encrypted and PCI-DSS secured by Paystack.
        </div>
      </div>

      <StickyCTA>
        <Link
          to="/app/tracking"
          className="flex items-center justify-center gap-2 rounded-2xl gradient-gold px-5 py-4 text-primary-foreground shadow-gold text-sm font-semibold"
        >
          Pay ₦21,500 & place order
        </Link>
      </StickyCTA>
    </>
  );
}
