import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useState } from "react";
import { MEALS } from "@/components/folak/ui";
import { StickyCTA } from "@/components/folak/app-shell";
import { ChevronLeft, Heart, Share2, Star, Clock, Flame, Minus, Plus, ShoppingBag, Check } from "lucide-react";

export const Route = createFileRoute("/app/meal/$id")({
  component: MealDetails,
  head: () => ({
    meta: [
      { title: "Meal — Folak" },
      { name: "description", content: "Signature dish from the Folak Kitchen." },
      { property: "og:title", content: "Meal — Folak" },
      { property: "og:description", content: "Signature dish from the Folak Kitchen." },
    ],
  }),
});

const SIDES = [
  { id: "plantain", l: "Sweet Plantain", p: 800 },
  { id: "moimoi", l: "Moi Moi", p: 1200 },
  { id: "salad", l: "House Salad", p: 900 },
] as const;
const SPICE = ["Mild", "Medium", "Hot"] as const;

function MealDetails() {
  const { id } = useParams({ from: "/app/meal/$id" });
  const meal = MEALS.find((m) => m.id === id.split("-")[0]) ?? MEALS[0];
  const [qty, setQty] = useState(1);
  const [spice, setSpice] = useState<(typeof SPICE)[number]>("Medium");
  const [sides, setSides] = useState<string[]>(["plantain"]);
  const [saved, setSaved] = useState(false);

  const total = (meal.price + sides.reduce((s, id) => s + (SIDES.find((x) => x.id === id)?.p ?? 0), 0)) * qty;

  return (
    <div className="relative">
      {/* Hero image */}
      <div className="relative">
        <img src={meal.image} alt={meal.name} className="aspect-[4/5] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 pt-6">
          <button
            onClick={() => window.history.back()}
            aria-label="Back"
            className="grid size-11 place-items-center rounded-2xl bg-cream/90 text-warm-black backdrop-blur"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setSaved((s) => !s)}
              aria-label="Save"
              className={`grid size-11 place-items-center rounded-2xl backdrop-blur ${saved ? "gradient-gold text-primary-foreground shadow-gold" : "bg-cream/90 text-warm-black"}`}
            >
              <Heart className={`size-5 ${saved ? "fill-current" : ""}`} />
            </button>
            <button aria-label="Share" className="grid size-11 place-items-center rounded-2xl bg-cream/90 text-warm-black backdrop-blur">
              <Share2 className="size-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Sheet */}
      <div className="-mt-8 rounded-t-[32px] bg-background px-5 pt-6 pb-40">
        <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-border" />
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-primary">Folak Kitchen</div>
            <h1 className="mt-1 font-display text-2xl font-medium leading-tight">{meal.name}</h1>
          </div>
          <div className="font-display text-2xl tabular-nums">₦{meal.price.toLocaleString()}</div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-1 font-medium text-primary">
            <Star className="size-3 fill-primary text-primary" /> {meal.rating} · 2.1k reviews
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-muted-foreground">
            <Clock className="size-3" /> {meal.minutes} min
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-muted-foreground">
            <Flame className="size-3 text-primary" /> 620 kcal
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Slow-smoked over firewood, layered with tomato stew, red bell peppers and locust-bean depth.
          Finished with butter, scotch bonnet, and a whisper of thyme — the way Sunday should taste.
        </p>

        {/* Spice */}
        <section className="mt-6">
          <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Spice level</div>
          <div className="flex gap-2">
            {SPICE.map((s) => (
              <button
                key={s}
                onClick={() => setSpice(s)}
                className={`flex-1 rounded-2xl border px-4 py-3 text-sm font-medium transition-colors ${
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

        {/* Sides */}
        <section className="mt-6">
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
                    setSides((cur) => (cur.includes(s.id) ? cur.filter((x) => x !== s.id) : [...cur, s.id]))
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

      {/* Sticky CTA */}
      <StickyCTA>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-2xl border border-border p-1">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              aria-label="Decrease"
              className="grid size-10 place-items-center rounded-xl hover:bg-secondary"
            >
              <Minus className="size-4" />
            </button>
            <span className="w-6 text-center font-display text-base tabular-nums">{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              aria-label="Increase"
              className="grid size-10 place-items-center rounded-xl hover:bg-secondary"
            >
              <Plus className="size-4" />
            </button>
          </div>
          <Link
            to="/app/cart"
            className="flex flex-1 items-center justify-between rounded-2xl gradient-gold px-5 py-3.5 text-primary-foreground shadow-gold active:scale-[0.99]"
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <ShoppingBag className="size-4" /> Add to bag
            </span>
            <span className="font-display text-base tabular-nums">₦{total.toLocaleString()}</span>
          </Link>
        </div>
      </StickyCTA>
    </div>
  );
}
