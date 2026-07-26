import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader, Button } from "@/components/folak/ui";
import { Mail, Phone, MapPin, MessageSquare, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Folak" },
      { name: "description", content: "Talk to the Folak team — support, catering, press, partnerships." },
      { property: "og:title", content: "Contact — Folak" },
      { property: "og:description", content: "Talk to the Folak team." },
    ],
  }),
});

function Contact() {
  return (
    <PageShell>
      <PageHeader eyebrow="Contact" title="Say hello." description="Support, catering enquiries, press, or a chef partnership — we're one form away." />
      <section className="mx-auto max-w-6xl px-6 md:px-8 pb-20">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <form className="surface-card p-8 md:p-10 space-y-5">
            {[
              { l: "Full name", p: "Adaeze O." },
              { l: "Email", p: "adaeze@folak.co", type: "email" },
              { l: "Subject", p: "Corporate catering for 60" },
            ].map(f => (
              <label key={f.l} className="block">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{f.l}</div>
                <input type={f.type ?? "text"} placeholder={f.p}
                  className="mt-2 h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm outline-none transition-colors focus:border-primary" />
              </label>
            ))}
            <label className="block">
              <div className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2"><MessageSquare className="size-3.5"/> Message</div>
              <textarea rows={5} placeholder="Tell us what you have in mind…"
                className="mt-2 w-full resize-none rounded-2xl border border-border bg-card p-4 text-sm outline-none focus:border-primary" />
            </label>
            <Button size="lg" icon={ArrowRight} type="submit">Send message</Button>
          </form>
          <div className="space-y-4">
            {[
              { i: Mail, t: "Email", v: "hello@folak.co" },
              { i: Phone, t: "Phone", v: "+234 800 FOLAK 00" },
              { i: MapPin, t: "Studio", v: "14 Bourdillon Rd, Ikoyi, Lagos" },
            ].map(x => (
              <div key={x.t} className="surface-card p-6 hover-lift flex items-start gap-4">
                <div className="grid size-11 place-items-center rounded-2xl bg-primary-soft text-primary"><x.i className="size-5"/></div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{x.t}</div>
                  <div className="mt-1 font-display text-lg">{x.v}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
