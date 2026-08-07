import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { PageShell, PageHeader, Button, Badge } from "@/components/folak/ui";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Soup, CalendarDays, MapPin, ArrowRight, Pencil, Check, X } from "lucide-react";

export const Route = createFileRoute("/_authenticated/soup-status")({
  component: SoupStatus,
  head: () => ({
    meta: [
      { title: "Bulk Soup Orders — Folak" },
      { name: "description", content: "Track your Folak bulk soup orders and update delivery date, address and notes." },
      { property: "og:title", content: "Bulk Soup Orders — Folak" },
      { property: "og:description", content: "Track progress and manage delivery details for your bulk soup orders." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const STEPS = ["requested", "quoted", "deposit_paid", "confirmed", "completed"] as const;
const TONE: Record<string, "info" | "gold" | "success" | "danger"> = {
  requested: "info", quoted: "gold", deposit_paid: "gold", confirmed: "success",
  completed: "success", cancelled: "danger",
};

type Row = {
  id: string; request_number: string; status: string; event_date: string;
  event_location: string; notes: string | null; guest_count: number;
  contact_phone: string; menu_selection: any; budget_kobo: number | null; quoted_kobo: number | null;
};

function SoupStatus() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [editing, setEditing] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["soup-requests", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("catering_requests")
        .select("*")
        .eq("event_type", "Bulk soup order")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as unknown as Row[];
    },
  });

  const save = useMutation({
    mutationFn: async (v: { id: string; event_date: string; event_location: string; contact_phone: string; notes: string }) => {
      const { id, ...patch } = v;
      const { error } = await supabase.from("catering_requests").update(patch).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { setEditing(null); qc.invalidateQueries({ queryKey: ["soup-requests"] }); },
  });

  return (
    <PageShell>
      <PageHeader eyebrow="Bulk soups" title="Your pots, tracked."
        description="Every bulk soup order, its delivery slot and where it is in our kitchen.">
        <Button as="link" to="/soups" icon={ArrowRight}>New bulk order</Button>
      </PageHeader>

      <section className="mx-auto max-w-5xl px-6 pb-20 md:px-8">
        {isLoading && <div className="h-48 animate-pulse rounded-4xl bg-secondary" />}

        {!isLoading && (data?.length ?? 0) === 0 && (
          <div className="surface-card p-12 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary"><Soup className="size-6" /></div>
            <h2 className="mt-5 font-display text-3xl">No bulk soup orders yet.</h2>
            <p className="mx-auto mt-2 max-w-sm text-muted-foreground">Build a pot list, pick your litres and we'll confirm your delivery slot.</p>
            <Link to="/soups" className="mt-6 inline-block"><Button size="lg" icon={ArrowRight}>Order by the litre</Button></Link>
          </div>
        )}

        <div className="space-y-4">
          {data?.map((r) => {
            const idx = STEPS.indexOf(r.status as (typeof STEPS)[number]);
            const soups: string[] = Array.isArray(r.menu_selection?.soups) ? r.menu_selection.soups : [];
            const editable = r.status === "requested" || r.status === "quoted";
            const amount = r.quoted_kobo ?? r.budget_kobo;
            return (
              <article key={r.id} className="surface-card p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{r.request_number}</div>
                    <h2 className="mt-1 font-display text-2xl">
                      {soups.length ? soups.join(" · ") : "Bulk soup order"}
                    </h2>
                    {r.menu_selection?.size && (
                      <p className="mt-1 text-sm text-muted-foreground">
                        {r.menu_selection.quantity} × {r.menu_selection.size}
                        {r.menu_selection.swallow ? ` · ${r.menu_selection.swallow}` : ""}
                      </p>
                    )}
                  </div>
                  <Badge tone={TONE[r.status] ?? "neutral"}>{r.status.replace("_", " ")}</Badge>
                </div>

                {editing === r.id ? (
                  <form
                    className="mt-6 grid gap-4 sm:grid-cols-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const f = new FormData(e.currentTarget as HTMLFormElement);
                      save.mutate({
                        id: r.id,
                        event_date: String(f.get("event_date")),
                        event_location: String(f.get("event_location")),
                        contact_phone: String(f.get("contact_phone")),
                        notes: String(f.get("notes")),
                      });
                    }}
                  >
                    <label className="rounded-2xl border border-border p-4">
                      <span className="text-xs uppercase tracking-widest text-muted-foreground">Delivery date</span>
                      <input name="event_date" type="date" required defaultValue={r.event_date} className="mt-2 w-full bg-transparent text-sm outline-none" />
                    </label>
                    <label className="rounded-2xl border border-border p-4">
                      <span className="text-xs uppercase tracking-widest text-muted-foreground">Phone</span>
                      <input name="contact_phone" required defaultValue={r.contact_phone} className="mt-2 w-full bg-transparent text-sm outline-none" />
                    </label>
                    <label className="rounded-2xl border border-border p-4 sm:col-span-2">
                      <span className="text-xs uppercase tracking-widest text-muted-foreground">Delivery address</span>
                      <input name="event_location" required defaultValue={r.event_location} className="mt-2 w-full bg-transparent text-sm outline-none" />
                    </label>
                    <label className="rounded-2xl border border-border p-4 sm:col-span-2">
                      <span className="text-xs uppercase tracking-widest text-muted-foreground">Notes for the kitchen</span>
                      <textarea name="notes" rows={3} defaultValue={r.notes ?? ""} className="mt-2 w-full resize-none bg-transparent text-sm outline-none" />
                    </label>
                    {save.isError && <p className="text-sm text-destructive sm:col-span-2">Could not save changes.</p>}
                    <div className="flex gap-3 sm:col-span-2">
                      <Button type="submit" icon={Check} disabled={save.isPending}>{save.isPending ? "Saving…" : "Save changes"}</Button>
                      <Button variant="outlined" icon={X} onClick={() => setEditing(null)}>Cancel</Button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <Fact icon={CalendarDays} label="Delivery date" value={r.event_date} />
                      <Fact icon={MapPin} label="Delivery address" value={r.event_location} />
                    </div>
                    {r.notes && <p className="mt-3 rounded-2xl bg-secondary/60 px-4 py-3 text-sm text-muted-foreground">{r.notes}</p>}
                  </>
                )}

                {amount != null && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-primary-soft px-5 py-4">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-primary/70">{r.quoted_kobo != null ? "Quotation" : "Estimate"}</div>
                      <div className="font-display text-3xl tabular-nums text-primary">₦{Math.round(amount / 100).toLocaleString()}</div>
                    </div>
                    {editable && editing !== r.id && (
                      <Button variant="outlined" size="sm" icon={Pencil} onClick={() => setEditing(r.id)}>Edit delivery details</Button>
                    )}
                  </div>
                )}

                {amount == null && editable && editing !== r.id && (
                  <Button variant="outlined" size="sm" className="mt-5" icon={Pencil} onClick={() => setEditing(r.id)}>Edit delivery details</Button>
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
