import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { MEALS } from "@/components/folak/ui";
import { ChevronLeft, Heart, Star, Minus, Plus, ChevronDown, Check, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/app/meal/$id")({
  component: MealDetails,
  head: () => ({
    meta: [
      { title: "Meal — Folak Catering" },
      { name: "description", content: "Signature dish from the Folak kitchen." },
      { property: "og:title", content: "Meal — Folak Catering" },
      { property: "og:description", content: "Signature dish from the Folak kitchen." },
    ],
  }),
});

const SIDES = [
  { id: "plantain", l: "Sweet Plantain", p: 800 },
  { id: "moimoi", l: "Moi Moi", p: 1200 },
  { id: "salad", l: "House Salad", p: 900 },
] as const;
const SPICE = ["Mild", "Medium", "Hot"] as const;

const BLURB =
  "Prepared in our own kitchen and finished the traditional way — the kind of spread guests talk about long after the party.";

function MealDetails() {
  const { id } = useParams({ from: "/app/meal/$id" });
  const meal = MEALS.find((m) => m.id === id.split("-")[0]) ?? MEALS[0];
  const [qty, setQty] = useState(1);
  const [saved, setSaved] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [spice, setSpice] = useState<(typeof SPICE)[number]>("Medium");
  const [sides, setSides] = useState<string[]>(["plantain"]);

  const total = (meal.price + sides.reduce((s, sid) => s + (SIDES.find((x) => x.id === sid)?.p ?? 0), 0)) * qty;

  return (
    <div className="relative pb-6">
      {/* Floating dish */}
      <div className="relative px-5 pt-4">
        <button
          onClick={() => window.history.back()}
          aria-label="Back"
          className="absolute left-5 top-5 z-10 grid size-10 place-items-center rounded-full bg-secondary/70 text-foreground backdrop-blur transition-transform active:scale-90"
        >
          <ChevronLeft className="size-5" />
        </button>
        <div className="relative mx-auto mt-10 w-64 animate-float">
          <div className="absolute -inset-8 rounded-full bg-primary/25 blur-3xl" />
          <img
            src={meal.image}
            alt={meal.name}
            className="relative aspect-square w-full rounded-full object-cover shadow-lux"
            fetchPriority="high"
          />
        </div>
      </div>

      {/* Glass sheet */}
      <div className="animate-fade-up relative mx-3 mt-10 rounded-[36px] border border-border bg-card/70 p-6 shadow-lux backdrop-blur-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-3xl font-medium leading-tight">{meal.name}</h1>
            <div className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Star className="size-3.5 fill-primary text-primary" /> {meal.rating} · Folak Kitchen
            </div>
          </div>
          <button
            onClick={() => setSaved((s) => !s)}
            aria-label="Save to favourites"
            className={`grid size-10 shrink-0 place-items-center rounded-full bg-secondary transition-transform active:scale-90 ${
              saved ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <Heart className={`size-5 transition-transform duration-300 ${saved ? "scale-110 fill-current" : ""}`} />
          </button>
        </div>

        <div className="mt-3 flex items-baseline gap-1.5">
          <span className="text-sm text-muted-foreground">₦</span>
          <span className="font-display text-2xl font-semibold tabular-nums">
            {meal.price.toLocaleString()}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{BLURB}</p>

        {/* More options */}
        <button
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          aria-label="More options"
          className="mx-auto mt-4 grid size-9 place-items-center rounded-full bg-secondary text-muted-foreground transition-transform active:scale-90"
        >
          <ChevronDown className={`size-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
        </button>

        {expanded && (
          <div className="animate-fade-up mt-5 space-y-5">
            <section>
              <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Spice level
              </div>
              <div className="flex gap-2">
                {SPICE.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpice(s)}
                    className={`flex-1 rounded-2xl border px-3 py-2.5 text-sm font-medium transition-colors ${
                      spice === s
                        ? "border-primary bg-primary-soft text-primary"
                        : "border-border text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Add a side <span className="text-muted-foreground/60">(optional)</span>
              </div>
              <div className="space-y-2">
                {SIDES.map((s) => {
                  const on = sides.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      onClick={() =>
                        setSides((cur) =>
                          cur.includes(s.id) ? cur.filter((x) => x !== s.id) : [...cur, s.id],
                        )
                      }
                      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm transition-colors ${
                        on ? "border-primary bg-primary-soft" : "border-border"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`grid size-6 place-items-center rounded-lg border ${
                            on ? "border-primary bg-primary text-primary-foreground" : "border-border"
                          }`}
                        >
                          {on && <Check className="size-3.5" />}
                        </span>
                        <span className="font-medium">{s.l}</span>
                      </span>
                      <span className="tabular-nums text-muted-foreground">+ ₦{s.p.toLocaleString()}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* Quantity stepper + Order — per the reference screen */}
        <div className="mt-6 flex items-center gap-2 rounded-3xl bg-secondary/50 p-2.5">
          <div className="flex items-center rounded-2xl border border-border bg-background/30">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="grid size-10 place-items-center rounded-xl text-muted-foreground transition-colors hover:text-foreground active:scale-90"
            >
              <Minus className="size-4" />
            </button>
            <span className="w-6 text-center font-display text-base font-semibold tabular-nums">{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              aria-label="Increase quantity"
              className="grid size-10 place-items-center rounded-xl text-muted-foreground transition-colors hover:text-foreground active:scale-90"
            >
              <Plus className="size-4" />
            </button>
          </div>
          <Link
            to="/app/cart"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-cream py-3.5 text-sm font-semibold text-warm-black shadow-elev transition-transform active:scale-[0.97]"
          >
            <ShoppingBag className="size-4" /> Order · ₦{total.toLocaleString()}
          </Link>
        </div>
      </div>
    </div>
  );
}
