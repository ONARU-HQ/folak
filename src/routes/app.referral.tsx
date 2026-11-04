import { createFileRoute } from "@tanstack/react-router";
import { AppBackBar, StickyCTA } from "@/components/folak/app-shell";
import { Share2, Copy, Users, Check } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/app/referral")({
  component: Referral,
  head: () => ({
    meta: [
      { title: "Refer & Earn — Folak" },
      { name: "description", content: "Give ₦2,000, get ₦2,000 when friends order." },
      { property: "og:title", content: "Refer & Earn — Folak" },
      { property: "og:description", content: "Give ₦2,000, get ₦2,000." },
    ],
  }),
});

const FRIENDS = [
  { n: "Ada", s: "Joined · earned ₦2,000", ok: true },
  { n: "Kunle", s: "Invited · pending first order", ok: false },
  { n: "Zara", s: "Joined · earned ₦2,000", ok: true },
];

function Referral() {
  const [copied, setCopied] = useState(false);
  const code = "TOLU-FOLAK";
  return (
    <>
      <AppBackBar title="Refer & earn" />
      <div className="px-5 pb-40 space-y-6">
        <div className="relative overflow-hidden rounded-3xl gradient-warm p-6 text-center shadow-lux">
          <div className="mx-auto mb-3 grid size-14 place-items-center rounded-2xl gradient-gold text-primary-foreground shadow-gold">
            <Share2 className="size-6" />
          </div>
          <h1 className="font-display text-2xl font-medium leading-tight text-warm-black">
            Give <span className="text-primary">₦2,000</span>,<br />get ₦2,000.
          </h1>
          <p className="mx-auto mt-2 max-w-xs text-sm text-warm-black/70">
            Share your code. When friends complete their first Folak order, you both get ₦2,000 credit.
          </p>
        </div>

        <div>
          <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Your code
          </div>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(code);
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            }}
            className="flex w-full items-center gap-3 rounded-2xl border-2 border-dashed border-primary/50 bg-primary-soft/40 px-5 py-4"
          >
            <span className="flex-1 text-left font-display text-2xl font-medium tracking-widest text-primary">
              {code}
            </span>
            <span className="grid size-10 place-items-center rounded-xl gradient-gold text-primary-foreground shadow-gold">
              {copied ? <Check className="size-5" /> : <Copy className="size-5" />}
            </span>
          </button>
        </div>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Your invites
            </div>
            <div className="text-xs text-primary">₦4,000 earned</div>
          </div>
          <div className="space-y-2">
            {FRIENDS.map((f) => (
              <div key={f.n} className="surface-card flex items-center gap-4 p-4">
                <span className="grid size-11 place-items-center rounded-2xl bg-secondary font-display text-base font-medium">
                  {f.n[0]}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{f.n}</div>
                  <div className="truncate text-xs text-muted-foreground">{f.s}</div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                    f.ok ? "bg-success/12 text-success" : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {f.ok ? "Paid" : "Pending"}
                </span>
              </div>
            ))}
          </div>
        </section>

        <div className="flex items-center gap-3 rounded-2xl bg-secondary/60 p-4 text-xs text-muted-foreground">
          <Users className="size-4 text-primary" />
          Referrals unlock after your friend's first delivered order. Limit 10 rewards / month.
        </div>
      </div>

      <StickyCTA>
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl gradient-gold px-5 py-4 text-primary-foreground shadow-gold text-sm font-semibold">
          <Share2 className="size-4" /> Share invite
        </button>
      </StickyCTA>
    </>
  );
}
