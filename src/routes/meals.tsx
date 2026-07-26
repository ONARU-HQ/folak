import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, MealCard, MEALS } from "@/components/folak/ui";

export const Route = createFileRoute("/meals")({
  component: () => (
    <PageShell>
      <PageHeader eyebrow="Meals" title="Rice, grill, protein." description="Full plates for full days — party jollof, fried rice, suya platters and everything in between." />
      <div className="mx-auto max-w-7xl px-6 md:px-8 py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...MEALS, ...MEALS].slice(0, 8).map((m, i) => <MealCard key={i} meal={{...m, id: `${m.id}-${i}`}} />)}
        </div>
      </div>
    </PageShell>
  ),
  head: () => ({
    meta: [
      { title: "Meals — Folak" },
      { name: "description", content: "Premium Nigerian meals — jollof, fried rice, suya platters and more, delivered warm." },
      { property: "og:title", content: "Meals — Folak" },
      { property: "og:description", content: "Premium Nigerian meals delivered warm." },
    ],
  }),
});
