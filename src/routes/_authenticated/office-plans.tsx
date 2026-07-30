import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { PageShell, PageHeader, Button, Badge } from "@/components/folak/ui";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Briefcase, Clock, Users, Pause, Play, XCircle, ArrowRight, Receipt } from "lucide-react";

export const Route = createFileRoute("/_authenticated/office-plans")({
  component: OfficePlans,
  head: () => ({
    meta: [
      { title: "Your Office Lunch Plans — Folak" },
      { name: "description", content: "Manage your Folak office lunch subscriptions — pause, resume, cancel and review invoices." },
      { property: "og:title", content: "Your Office Lunch Plans — Folak" },
      { property: "og:description", content: "Manage recurring office lunch plans and invoices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const DAY_LABEL: Record<number, string> = { 1: "Mon", 2: "Tue", 3: "Wed", 4: "Thu", 5: "Fri", 6: "Sat", 7: "Sun" };
const STATUS_TONE = { active: "success", paused: "warning", pending: "info", cancelled: "danger" } as const;

function OfficePlans() {
  const { user } = useAuth();
  const qc = useQueryClient();

  const { data: subs, isLoading } = useQuery({
    queryKey: ["office-subs", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("office_subscriptions").select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const { data: invoices } = useQuery({
    queryKey: ["office-invoices", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("office_invoices").select("*").order("period_start", { ascending: false }).limit(12);
      if (error) throw error;
      return data;
    },
  });

  const setStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: "active" | "paused" | "cancelled" }) => {
      const { error } = await supabase.from("office_subscriptions")
        .update({ status, paused_at: status === "paused" ? new Date().toISOString() : null })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["office-subs"] }),
  });

  return (
    <PageShell>
      <PageHeader eyebrow="Office lunch" title="Your plans."
        description="Pause for public holidays, resume when the team is back, and keep every invoice in one place.">
        <Button as="link" to="/office" icon={ArrowRight}>New plan</Button>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-8">
        {isLoading && (
          <div className="grid gap-4 md:grid-cols-2">
            {[0, 1].map((i) => <div key={i} className="h-56 animate-pulse rounded-4xl bg-secondary" />)}
          </div>
        )}

        {!isLoading && (subs?.length ?? 0) === 0 && (
          <div className="surface-card p-12 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary"><Briefcase className="size-6" /></div>
            <h2 className="mt-5 font-display text-3xl">No plans yet.</h2>
            <p className="mx-auto mt-2 max-w-sm text-muted-foreground">Build a recurring lunch plan for your team in under a minute.</p>
            <Link to="/office" className="mt-6 inline-block"><Button size="lg" icon={ArrowRight}>Build a plan</Button></Link>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {subs?.map((s) => (
            <article key={s.id} className="surface-card p-7 hover-lift">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="truncate font-display text-2xl">{s.company_name}</h2>
                  <p className="mt-1 text-sm capitalize text-muted-foreground">{s.plan_type} plan · {s.contact_name}</p>
                </div>
                <Badge tone={STATUS_TONE[s.status as keyof typeof STATUS_TONE] ?? "neutral"}>{s.status}</Badge>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                <Metric icon={Users} label="People" value={String(s.employee_count)} />
                <Metric icon={Clock} label="Time" value={String(s.delivery_time).slice(0, 5)} />
                <Metric icon={Receipt} label="Monthly" value={`₦${Math.round(s.monthly_kobo / 100).toLocaleString()}`} />
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {(s.delivery_days as number[]).map((d) => (
                  <span key={d} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">{DAY_LABEL[d] ?? d}</span>
                ))}
              </div>

              {Array.isArray(s.meal_rotation) && s.meal_rotation.length > 0 && (
                <p className="mt-4 line-clamp-2 text-xs text-muted-foreground">
                  Rotation: {(s.meal_rotation as string[]).join(" · ")}
                </p>
              )}

              {s.status !== "cancelled" && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.status === "paused" ? (
                    <Button size="sm" icon={Play} onClick={() => setStatus.mutate({ id: s.id, status: "active" })}>Resume</Button>
                  ) : (
                    <Button size="sm" variant="outlined" icon={Pause} onClick={() => setStatus.mutate({ id: s.id, status: "paused" })}>Pause</Button>
                  )}
                  <Button size="sm" variant="ghost" icon={XCircle}
                    onClick={() => setStatus.mutate({ id: s.id, status: "cancelled" })}>Cancel</Button>
                </div>
              )}
            </article>
          ))}
        </div>

        {(invoices?.length ?? 0) > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-3xl">Invoices</h2>
            <div className="surface-card mt-4 divide-y divide-border p-2">
              {invoices!.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between gap-4 px-4 py-4">
                  <div>
                    <div className="font-medium">{inv.invoice_number}</div>
                    <div className="text-xs text-muted-foreground">{inv.period_start} → {inv.period_end}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-display text-lg tabular-nums">₦{Math.round(inv.amount_kobo / 100).toLocaleString()}</span>
                    <Badge tone={inv.status === "paid" ? "success" : "warning"}>{inv.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </PageShell>
  );
}

function Metric({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-secondary/60 px-2 py-3">
      <Icon className="mx-auto size-3.5 text-muted-foreground" />
      <div className="mt-1 font-display text-base tabular-nums">{value}</div>
      <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}
