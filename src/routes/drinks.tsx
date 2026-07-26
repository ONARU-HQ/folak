import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, MealCard, MEALS } from "@/components/folak/ui";

export const Route = createFileRoute("/drinks")({
  component: () => (
    <PageShell>
      <PageHeader eyebrow="Drinks" title="Cold, spiced, house-made." description="Folak chapman, zobo, tigernut, kunu — mixed to order, chilled to arrival." />
      <div className="mx-auto max-w-7xl px-6 md:px-8 py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MEALS.slice().reverse().slice(0, 6).map((m, i) => <MealCard key={i} meal={{...m, id: `d-${i}`}} />)}
        </div>
      </div>
    </PageShell>
  ),
  head: () => ({
    meta: [
      { title: "Drinks — Folak" },
      { name: "description", content: "House-made Folak chapman, zobo, tigernut and kunu — chilled to arrival." },
      { property: "og:title", content: "Drinks — Folak" },
      { property: "og:description", content: "House-made Nigerian drinks, chilled to arrival." },
    ],
  }),
});
