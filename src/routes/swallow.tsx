import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, MealCard, MEALS } from "@/components/folak/ui";

export const Route = createFileRoute("/swallow")({
  component: () => (
    <PageShell>
      <PageHeader eyebrow="Swallow" title="Pounded, smooth, warm." description="Pounded yam, eba, semo, amala, fufu — hand-portioned and wrapped hot." />
      <div className="mx-auto max-w-7xl px-6 md:px-8 py-14">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MEALS.slice(0, 6).map((m, i) => <MealCard key={i} meal={{...m, id: `sw-${i}`}} />)}
        </div>
      </div>
    </PageShell>
  ),
  head: () => ({
    meta: [
      { title: "Swallow — Folak" },
      { name: "description", content: "Pounded yam, eba, semo, amala, fufu — hand-portioned and wrapped hot." },
      { property: "og:title", content: "Swallow — Folak" },
      { property: "og:description", content: "Hand-portioned swallow, warm to the door." },
    ],
  }),
});
