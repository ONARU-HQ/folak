import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { PageShell, PageHeader, Button, Badge } from "@/components/folak/ui";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Soup, ShieldAlert, Save, CalendarDays, Phone, MapPin } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/soup-requests")({
  component: AdminSoupRequests,
  head: () => ({
    meta: [
      { title: "Bulk Soup Operations — Folak Admin" },
      { name: "description", content: "Folak kitchen dashboard for bulk soup requests: status, delivery schedule, quotes and internal notes." },
      { property: "og:title", content: "Bulk Soup Operations — Folak Admin" },
      { property: "og:description", content: "Manage bulk soup requests, delivery schedule and kitchen notes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const STATUSES = ["requested", "quoted", "deposit_paid", "confirmed", "completed", "cancelled"] as const;
const TONE: Record<string, "info" | "gold" | "success" | "danger"> = {
  requested: "info", quoted: "gold", deposit_paid: "gold", confirmed: "success",
  completed: "success", cancelled: "danger",
};

type Row = {
  id: string; request_number: string; status: string; event_date: string;
  event_location: string; contact_name: string; contact_phone: string; contact_email: string;
  guest_count: number; notes: string | null; admin_notes: string | null;
  menu_selection: any; budget_kobo: number | null; quoted_kobo: number | null; created_at: string;
};

function AdminSoupRequests() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [filter, setFilter] = useState<string>("all");

  const { data: isAdmin, isLoading: roleLoading } = useQuery({
    queryKey: ["is-admin", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", user!.id);
      if (error) throw error;
      return (data ?? []).some((r) => r.role === "admin");
    },
  });

  const { data, isLoading } = useQuery({
    queryKey: ["admin-soup-requests"],
    enabled: !!isAdmin,
    queryFn: async () => {
      const { data, error } = await supabase.from("catering_requests").select("*")
        .eq("event_type", "Bulk soup order").order("event_date", { ascending: true });
      if (error) throw error;
      return data as unknown as Row[];
    },
  });

  const save = useMutation({
    mutationFn: async ({ id, patch }: { id: string; patch: { status: (typeof STATUSES)[number]; event_date: string; admin_notes: string; quoted_kobo: number | null } }) => {
      const { error } = await supabase.from("catering_requests").update(patch).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-soup-requests"] }),
  });

  if (roleLoading) return <PageShell><div className="mx-auto max-w-5xl px-6 py-24"><div className="h-48 animate-pulse rounded-4xl bg-secondary" /></div></PageShell>;

  if (!isAdmin) {
    return (
      <PageShell>
        <section className="mx-auto max-w-lg px-6 py-28 text-center">
          <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-destructive/10 text-destructive"><ShieldAlert className="size-6" /></div>
          <h1 className="mt-5 font-display text-3xl">Kitchen team only.</h1>
          <p className="mt-2 text-muted-foreground">This dashboard is limited to Folak administrators.</p>
        </section>
      </PageShell>
    );
  }

  const rows = (data ?? []).filter((r) => filter === "all" || r.status === filter);
  const upcoming = (data ?? []).filter((r) => !["completed", "cancelled"].includes(r.status));

  return (
    <PageShell>
      <PageHeader eyebrow="Kitchen operations" title="Bulk soup requests."
        description="Every pot on the schedule — update status, move delivery dates, quote and leave notes for the kitchen." />

      <section className="mx-auto max-w-6xl px-6 pb-20 md:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="Open requests" value={String(upcoming.length)} />
          <Stat label="Litres scheduled" value={String(upcoming.reduce((a, r) => a + (Number(r.menu_selection?.quantity) || 0), 0))} />
          <Stat label="Quoted value" value={`₦${Math.round(upcoming.reduce((a, r) => a + (r.quoted_kobo ?? r.budget_kobo ?? 0), 0) / 100).toLocaleString()}`} />
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {["all", ...STATUSES].map((s) => (
            <button key={s} type="button" onClick={() => setFilter(s)}
              className={`h-9 rounded-full px-4 text-xs font-medium capitalize transition-all ${filter === s ? "gradient-gold text-primary-foreground shadow-gold" : "border border-border text-muted-foreground hover:text-foreground"}`}>
              {s.replace("_", " ")}
            </button>
          ))}
        </div>

        {isLoading && <div className="mt-8 h-48 animate-pulse rounded-4xl bg-secondary" />}

        {!isLoading && rows.length === 0 && (
          <div className="surface-card mt-8 p-12 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-soft text-primary"><Soup className="size-6" /></div>
            <h2 className="mt-5 font-display text-2xl">Nothing in this lane.</h2>
          </div>
        )}

        <div className="mt-8 space-y-4">
          {rows.map((r) => (
            <article key={r.id} className="surface-card p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">{r.request_number}</div>
                  <h2 className="mt-1 font-display text-2xl">
                    {Array.isArray(r.menu_selection?.soups) && r.menu_selection.soups.length ? r.menu_selection.soups.join(" · ") : "Bulk soup order"}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {r.menu_selection?.quantity ?? "—"} × {r.menu_selection?.size ?? "—"}
                    {r.menu_selection?.swallow ? ` · ${r.menu_selection.swallow}` : ""}
                  </p>
                </div>
                <Badge tone={TONE[r.status] ?? "neutral"}>{r.status.replace("_", " ")}</Badge>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <Fact icon={CalendarDays} label="Delivery" value={r.event_date} />
                <Fact icon={MapPin} label="Address" value={r.event_location} />
                <Fact icon={Phone} label="Contact" value={`${r.contact_name} · ${r.contact_phone}`} />
              </div>

              <form
                className="mt-5 grid gap-4 sm:grid-cols-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget as HTMLFormElement);
                  const quoted = String(f.get("quoted") ?? "").trim();
                  save.mutate({
                    id: r.id,
                    patch: {
                      status: String(f.get("status")) as (typeof STATUSES)[number],
                      event_date: String(f.get("event_date")),
                      admin_notes: String(f.get("admin_notes")),
                      quoted_kobo: quoted ? Math.round(Number(quoted) * 100) : null,
                    },
                  });
                }}
              >
                <label className="rounded-2xl border border-border p-4">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Status</span>
                  <select name="status" defaultValue={r.status} className="mt-2 w-full bg-transparent text-sm capitalize outline-none">
                    {STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
                  </select>
                </label>
                <label className="rounded-2xl border border-border p-4">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Delivery date</span>
                  <input name="event_date" type="date" defaultValue={r.event_date} className="mt-2 w-full bg-transparent text-sm outline-none" />
                </label>
                <label className="rounded-2xl border border-border p-4">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Quote (₦)</span>
                  <input name="quoted" type="number" min={0} defaultValue={r.quoted_kobo != null ? Math.round(r.quoted_kobo / 100) : ""} className="mt-2 w-full bg-transparent text-sm outline-none" />
                </label>
                <label className="rounded-2xl border border-border p-4 sm:col-span-3">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">Kitchen notes</span>
                  <textarea name="admin_notes" rows={2} defaultValue={r.admin_notes ?? ""} placeholder="Pot assignments, protein sourcing, driver instructions…" className="mt-2 w-full resize-none bg-transparent text-sm outline-none" />
                </label>
                {r.notes && <p className="rounded-2xl bg-secondary/60 px-4 py-3 text-sm text-muted-foreground sm:col-span-3">Customer: {r.notes}</p>}
                <div className="sm:col-span-3">
                  <Button type="submit" size="sm" icon={Save} disabled={save.isPending}>{save.isPending ? "Saving…" : "Save changes"}</Button>
                </div>
              </form>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="surface-card p-6">
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-2 font-display text-4xl tabular-nums">{value}</div>
    </div>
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
