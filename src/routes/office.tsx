import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell, SectionTitle, Button, Badge, IMG } from "@/components/folak/ui";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import {
  Briefcase, CalendarDays, Clock, Users, ArrowRight, Check, ShieldCheck, Receipt,
} from "lucide-react";

export const Route = createFileRoute("/office")({
  component: OfficeLunch,
  head: () => ({
    meta: [
      { title: "Office Lunch Plans — Folak" },
      { name: "description", content: "Recurring office lunch delivered from Folak's own kitchen. Choose days, time, employee count and meal rotation. Pause or resume anytime." },
      { property: "og:title", content: "Office Lunch Plans — Folak" },
      { property: "og:description", content: "Daily, weekly and monthly lunch plans for Lagos teams." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat"] as const;
const DAY_LABEL: Record<string, string> = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat" };
const PLANS = [
  { id: "daily", name: "Daily", blurb: "Pay as you go, per delivery day.", perHead: 4500 },
  { id: "weekly", name: "Weekly", blurb: "Billed every Friday. 5% off.", perHead: 4275 },
  { id: "monthly", name: "Monthly", blurb: "Invoiced monthly. 12% off.", perHead: 3960 },
] as const;
const ROTATION = [
  "Party Jollof + Chicken", "Ofada & Ayamase", "Egusi + Pounded Yam", "Fried Rice + Turkey",
  "Efo Riro + Semo", "Yaji Suya Bowl", "Native Jollof + Fish", "Pepper Soup + Yam",
];

function OfficeLunch() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [employees, setEmployees] = useState(25);
  const [plan, setPlan] = useState<(typeof PLANS)[number]["id"]>("monthly");
  const [days, setDays] = useState<string[]>(["mon", "tue", "wed", "thu", "fri"]);
  const [time, setTime] = useState("12:30");
  const [rotation, setRotation] = useState<string[]>(ROTATION.slice(0, 5));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const perHead = PLANS.find((p) => p.id === plan)!.perHead;
  const monthly = useMemo(
    () => Math.round(perHead * employees * days.length * 4.33),
    [perHead, employees, days.length],
  );

  function toggle<T>(list: T[], v: T, set: (x: T[]) => void) {
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!user) {
      nav({ to: "/auth", search: { redirect: "/office" } });
      return;
    }
    if (days.length === 0) { setError("Pick at least one delivery day."); return; }
    setBusy(true);
    try {
      const { error: err } = await supabase.from("office_subscriptions").insert({
        user_id: user.id,
        company_name: company,
        contact_name: contact,
        contact_phone: phone,
        contact_email: email,
        employee_count: employees,
        plan_type: plan,
        delivery_days: days,
        delivery_time: `${time}:00`,
        meal_rotation: rotation,
        monthly_kobo: monthly * 100,
        status: "pending",
      });
      if (err) throw err;
      nav({ to: "/office-plans" });
    } catch (err: any) {
      setError(err?.message ?? "Could not create your plan");
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageShell>
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 gradient-warm" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-20 md:px-8 md:py-28 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div>
            <Badge tone="gold" dot={false}><Briefcase className="size-3" /> Office Lunch Plans</Badge>
            <h1 className="mt-5 font-display text-5xl font-medium tracking-tight md:text-7xl">
              Lunch your team <em className="text-primary">actually looks forward to.</em>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Cooked in Folak's own kitchen, delivered hot to your office on the days and time you choose. Daily, weekly or monthly — pause anytime.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button as="a" href="#builder" size="lg" icon={ArrowRight}>Build your plan</Button>
              {user && <Button as="link" to="/office-plans" size="lg" variant="outlined">Manage plans</Button>}
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
              {["One kitchen, one standard", "Consolidated invoicing", "Pause & resume anytime"].map((x) => (
                <span key={x} className="inline-flex items-center gap-2"><Check className="size-4 text-primary" />{x}</span>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-4xl shadow-lux ring-1 ring-border">
            <img src={IMG.catering} alt="Office lunch spread from the Folak kitchen" width={1600} height={1200}
              loading="eager" fetchPriority="high" decoding="async" className="size-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8">
        <SectionTitle align="center" eyebrow="Plans" title="Three ways to feed the team." />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PLANS.map((p) => (
            <button key={p.id} type="button" onClick={() => setPlan(p.id)}
              className={`surface-card hover-lift p-8 text-left transition-all ${plan === p.id ? "ring-2 ring-primary" : ""}`}>
              <div className="font-display text-2xl">{p.name}</div>
              <p className="mt-2 text-sm text-muted-foreground">{p.blurb}</p>
              <div className="mt-6 font-display text-4xl tabular-nums">₦{p.perHead.toLocaleString()}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground">per head / day</div>
            </button>
          ))}
        </div>
      </section>

      <section id="builder" className="mx-auto max-w-7xl border-t border-border/60 px-6 py-20 md:px-8">
        <SectionTitle eyebrow="Subscription builder" title="Design your recurring plan."
          description="Set it once. We handle the rest — kitchen scheduling, delivery and invoices." />

        <form onSubmit={submit} className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div className="surface-card space-y-8 p-8 md:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Company" value={company} onChange={setCompany} placeholder="Terra Capital" required />
              <Input label="Contact name" value={contact} onChange={setContact} placeholder="Tolu Adeyemi" required />
              <Input label="Phone" value={phone} onChange={setPhone} placeholder="0801 234 5678" required />
              <Input label="Work email" type="email" value={email} onChange={setEmail} placeholder="ops@company.com" required />
            </div>

            <div>
              <Label icon={Users}>Employees</Label>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-display text-5xl tabular-nums">{employees}</span>
                <span className="text-muted-foreground">people per delivery</span>
              </div>
              <input type="range" min={5} max={500} value={employees}
                onChange={(e) => setEmployees(+e.target.value)} className="mt-4 w-full accent-primary" />
              <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>5</span><span>500</span></div>
            </div>

            <div>
              <Label icon={CalendarDays}>Delivery days</Label>
              <div className="mt-3 flex flex-wrap gap-2">
                {DAYS.map((d) => (
                  <button key={d} type="button" onClick={() => toggle(days, d, setDays)}
                    aria-pressed={days.includes(d)}
                    className={`h-11 rounded-2xl px-5 text-sm font-medium transition-all ${days.includes(d) ? "gradient-gold text-primary-foreground shadow-gold" : "border border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
                    {DAY_LABEL[d]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label icon={Clock}>Delivery time</Label>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)}
                  className="mt-3 h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm outline-none transition-colors focus:border-primary" />
              </div>
              <div>
                <Label icon={Receipt}>Plan</Label>
                <select value={plan} onChange={(e) => setPlan(e.target.value as any)}
                  className="mt-3 h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm outline-none transition-colors focus:border-primary">
                  {PLANS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
            </div>

            <div>
              <Label icon={Briefcase}>Meal rotation</Label>
              <p className="mt-1 text-xs text-muted-foreground">Pick the dishes we rotate through each cycle.</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {ROTATION.map((m) => (
                  <button key={m} type="button" onClick={() => toggle(rotation, m, setRotation)}
                    aria-pressed={rotation.includes(m)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition-all ${rotation.includes(m) ? "border-primary bg-primary-soft text-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}>
                    {m}
                    {rotation.includes(m) && <Check className="size-4" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="surface-card gradient-noir p-8 text-cream md:p-10 lg:sticky lg:top-24">
            <div className="text-xs uppercase tracking-widest text-cream/60">Estimated monthly</div>
            <div className="mt-3 font-display text-5xl tabular-nums">₦{monthly.toLocaleString()}</div>
            <div className="mt-2 text-sm text-cream/60">
              {employees} people · {days.length} day{days.length === 1 ? "" : "s"}/week · ₦{perHead.toLocaleString()} per head
            </div>
            <div className="my-8 border-t border-cream/10" />
            <ul className="space-y-3 text-sm">
              {["Hot delivery at your chosen time", "Rotating menu, no repeats in a week", "Single monthly invoice", "Pause, resume or cancel anytime"].map((x) => (
                <li key={x} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="size-3" /></span>
                  {x}
                </li>
              ))}
            </ul>
            {error && <div className="mt-6 rounded-xl bg-destructive/20 px-3 py-2 text-xs text-cream">{error}</div>}
            <Button type="submit" size="lg" className="mt-8 w-full" icon={ArrowRight} disabled={busy}>
              {busy ? "Creating…" : user ? "Create plan" : "Sign in to create plan"}
            </Button>
            <p className="mt-4 flex items-center gap-2 text-xs text-cream/50">
              <ShieldCheck className="size-3.5" /> No card required — we invoice after confirmation.
            </p>
            {user && (
              <Link to="/office-plans" className="mt-4 block text-center text-xs text-cream/70 underline underline-offset-4">
                View existing plans
              </Link>
            )}
          </div>
        </form>
      </section>
    </PageShell>
  );
}

function Label({ icon: Icon, children }: { icon: any; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
      <Icon className="size-3.5" /> {children}
    </span>
  );
}

function Input({ label, value, onChange, ...rest }: any) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</span>
      <input {...rest} value={value} onChange={(e) => onChange(e.target.value)}
        className="mt-2 h-12 w-full rounded-2xl border border-border bg-card px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary" />
    </label>
  );
}
