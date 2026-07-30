import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageShell, PageHeader, Button, Badge } from "@/components/folak/ui";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { CalendarDays, MapPin, Users, ArrowRight, UtensilsCrossed } from "lucide-react";

export const Route = createFileRoute("/_authenticated/catering-status")({
  component: CateringStatus,
  head: () => ({
    meta: [
      { title: "Catering Requests — Folak" },
      { name: "description", content: "Track your Folak catering quotations, deposits and booking status." },
      { property: "og:title", content: "Catering Requests — Folak" },
      { property: "og:description", content: "Track quotations, deposits and booking status." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const STEPS = ["requested", "quoted", "deposit_paid", "confirmed", "completed"] as const;
const STATUS_TONE: Record<string, "info" | "gold" | "success" | "danger"> = {
  requested: "info", quoted: "gold", deposit_paid: "gold", confirmed: "success",
  completed: "success", cancelled: "danger",
};

function CateringStatus() {
  const { user } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["catering-requests", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.from("catering_requests").select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <PageShell>
      <PageHeader eyebrow="Corporate catering" title="Your requests."
        description="From first enquiry to the last plate cleared — follow every booking here.">
        <Button as="link" to="/catering" icon={ArrowRight}>New request</Button>
      </PageHeader>

      <section className="mx-auto max-w-5xl px-6 pb-20 md:px-8">
        {isLoading && <div className="h-48 animate-pulse rounded-4xl bg-secondary" />}

        {!isLoading && (data?.length ?? 0) === 0 && (
          <div className="surface-card p-12 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary"><UtensilsCrossed className="size-6" /></div>
            <h2 className="mt-5 font-display text-3xl">No catering requests yet.</h2>
            <p className="mx-auto mt-2 max-w-sm text-muted-foreground">Tell us about your event and we'll send a quotation within 24 hours.</p>
            <Link to="/catering" className="mt-6 inline-block"><Button size="lg" icon={ArrowRight}>Request a quote</Button></Link>
          </div>
        )}

        <div className="space-y-4">
          {data?.map((r) => {
            const idx = STEPS.indexOf(r.status as (typeof STEPS)[number]);
            return (
              <article key={r.id} className="surface-card p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{r.request_number}</div>
                    <h2 className="mt-1 font-display text-2xl capitalize">{r.event_type}</h2>
                  </div>
                  <Badge tone={STATUS_TONE[r.status] ?? "neutral"}>{String(r.status).replace("_", " ")}</Badge>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <Fact icon={Users} label="Guests" value={String(r.guest_count)} />
                  <Fact icon={CalendarDays} label="Date" value={r.event_date} />
                  <Fact icon={MapPin} label="Location" value={r.event_location} />
                </div>

                {r.quoted_kobo != null && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-primary-soft px-5 py-4">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-primary/70">Quotation</div>
                      <div className="font-display text-3xl tabular-nums text-primary">₦{Math.round(r.quoted_kobo / 100).toLocaleString()}</div>
                    </div>
                    {r.deposit_paid_at
                      ? <Badge tone="success">Deposit received</Badge>
                      : <Button size="sm" icon={ArrowRight}>Pay deposit</Button>}
                  </div>
                )}

                {r.status !== "cancelled" && (
                  <ol className="mt-6 flex items-center gap-2">
                    {STEPS.map((s, i) => (
                      <li key={s} className="flex-1">
                        <div className={`h-1.5 rounded-full ${i <= idx ? "gradient-gold" : "bg-secondary"}`} />
                        <div className={`mt-2 text-[10px] font-semibold uppercase tracking-widest ${i <= idx ? "text-primary" : "text-muted-foreground"}`}>
                          {s.replace("_", " ")}
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}

function Fact({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-secondary/60 px-4 py-3">
      <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        <Icon className="size-3" /> {label}
      </div>
      <div className="mt-1 truncate text-sm font-medium">{value}</div>
    </div>
  );
}
