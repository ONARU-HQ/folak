import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, MealCard, MEALS } from "@/components/folak/ui";

export const Route = createFileRoute("/soups")({
  component: () => {
    const list = MEALS.filter(m => m.category === "soups").concat(MEALS.slice(0, 4));
    return (
      <PageShell>
        <PageHeader eyebrow="Soups" title="The soul of the plate." description="Egusi, ogbono, banga, afang — slow-cooked, deeply seasoned, ladled generously." />
        <div className="mx-auto max-w-7xl px-6 md:px-8 py-14">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.slice(0, 6).map((m, i) => <MealCard key={i} meal={{...m, id: `s-${i}`}} />)}
          </div>
        </div>
      </PageShell>
    );
  },
  head: () => ({
    meta: [
      { title: "Soups — Folak" },
      { name: "description", content: "Slow-cooked Nigerian soups — egusi, ogbono, banga, afang." },
      { property: "og:title", content: "Soups — Folak" },
      { property: "og:description", content: "Slow-cooked Nigerian soups." },
    ],
  }),
});
