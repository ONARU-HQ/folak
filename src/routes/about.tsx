import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, IMG, Badge } from "@/components/folak/ui";
import { Heart, ChefHat, Leaf } from "lucide-react";

export const Route = createFileRoute("/about")({
  component: About,
  head: () => ({
    meta: [
      { title: "About — Folak" },
      { name: "description", content: "Folak is a small team of chefs, packers, and riders on a mission to redefine Nigerian homemade food." },
      { property: "og:title", content: "About — Folak" },
      { property: "og:description", content: "Redefining Nigerian homemade food." },
    ],
  }),
});

function About() {
  return (
    <PageShell>
      <PageHeader eyebrow="Our story" title="Homemade, elevated." description="Folak started in a Lekki kitchen in 2022, with a stubborn belief that Nigerian home cooking deserves the same care as any Michelin plate." />
      <section className="mx-auto max-w-5xl px-6 md:px-8 py-16 space-y-10 text-lg leading-relaxed text-muted-foreground">
        <p>We built Folak because we were tired of choosing between food that felt like home and food that looked like it was worth the price. So we do both. Every dish comes from a verified home chef, cooked in small batches, packed by hand, and delivered warm — usually within 32 minutes.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { i: ChefHat, t: "180+ chefs", d: "Verified home kitchens across Lagos." },
            { i: Heart, t: "12,000+ meals", d: "Delivered warm, weekly." },
            { i: Leaf, t: "0 shortcuts", d: "No reheats. No bulk cook. Ever." },
          ].map(x => (
            <div key={x.t} className="surface-card p-6 hover-lift text-foreground">
              <div className="mb-4 grid size-12 place-items-center rounded-2xl gradient-gold text-primary-foreground shadow-gold"><x.i className="size-5"/></div>
              <div className="font-display text-2xl">{x.t}</div>
              <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 md:px-8 pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[IMG.hero, IMG.egusi, IMG.suya].map((src,i)=>(
            <div key={i} className="aspect-[4/5] overflow-hidden rounded-3xl shadow-elev">
              <img src={src} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 hover:scale-105"/>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
