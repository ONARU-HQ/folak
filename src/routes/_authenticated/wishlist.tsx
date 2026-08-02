import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, MealCard, MEALS, Button } from "@/components/folak/ui";
import { Heart, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/_authenticated/wishlist")({
  component: Wishlist,
  head: () => ({
    meta: [
      { title: "Wishlist — Folak" },
      { name: "description", content: "Meals you've saved for later." },
      { property: "og:title", content: "Wishlist — Folak" },
      { property: "og:description", content: "Meals you've saved for later." },
    ],
  }),
});

function Wishlist() {
  const items = MEALS.slice(0, 5);
  return (
    <PageShell>
      <PageHeader eyebrow="Wishlist" title="Saved for later." description={`${items.length} meals across 3 chefs.`} />
      <section className="mx-auto max-w-7xl px-6 md:px-8 pb-20">
        {items.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map(m => <MealCard key={m.id} meal={m}/>)}
          </div>
        ) : (
          <div className="surface-card mx-auto max-w-md p-12 text-center">
            <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-primary-soft text-primary mb-5"><Heart className="size-6"/></div>
            <div className="font-display text-2xl">Nothing saved yet</div>
            <p className="mt-2 text-sm text-muted-foreground">Tap the heart on any meal to save it here for later.</p>
            <Button as="link" to="/soups" className="mt-6" icon={ArrowRight}>Browse soup packs</Button>
          </div>
        )}
      </section>
    </PageShell>
  );
}
