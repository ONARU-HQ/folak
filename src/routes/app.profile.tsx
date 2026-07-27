import { createFileRoute } from "@tanstack/react-router";
import { AppTopBar, ListRow } from "@/components/folak/app-shell";
import { Gift, Heart, MapPin, Receipt, Share2, CreditCard, Bell, HelpCircle, LogOut, Shield } from "lucide-react";

export const Route = createFileRoute("/app/profile")({
  component: Profile,
  head: () => ({
    meta: [
      { title: "Profile — Folak" },
      { name: "description", content: "Your Folak account, addresses and preferences." },
      { property: "og:title", content: "Profile — Folak" },
      { property: "og:description", content: "Your Folak account." },
    ],
  }),
});

function Profile() {
  return (
    <>
      <AppTopBar />
      <section className="px-5 pt-1">
        <div className="surface-card flex items-center gap-4 p-4">
          <div className="relative">
            <div className="grid size-16 place-items-center rounded-2xl gradient-gold text-primary-foreground font-display text-2xl shadow-gold">
              T
            </div>
            <span className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full bg-background border-2 border-background">
              <span className="grid size-full place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                G
              </span>
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate font-display text-lg font-medium">Tolu Adeyemi</div>
            <div className="truncate text-xs text-muted-foreground">tolu@folak.co · Gold tier</div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <Stat label="Orders" value="24" />
          <Stat label="Points" value="1,240" />
          <Stat label="Saved" value="₦8k" />
        </div>
      </section>

      <section className="mt-6 px-5">
        <div className="mb-2 px-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Your Folak
        </div>
        <div className="surface-card p-1">
          <ListRow icon={Gift} label="Rewards" hint="1,240 pts · Gold" to="/app/rewards" />
          <ListRow icon={Share2} label="Refer & earn" hint="Give ₦2,000 · get ₦2,000" to="/app/referral" />
          <ListRow icon={Heart} label="Saved meals" hint="12 dishes" to="/app/saved" />
          <ListRow icon={Receipt} label="Past orders" hint="24 orders" to="/app/orders" />
          <ListRow icon={MapPin} label="Address book" hint="3 saved" to="/app/addresses" />
        </div>
      </section>

      <section className="mt-6 px-5">
        <div className="mb-2 px-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Settings
        </div>
        <div className="surface-card p-1">
          <ListRow icon={CreditCard} label="Payment methods" hint="Visa ending 4242" />
          <ListRow icon={Bell} label="Notifications" hint="Push, SMS, email" />
          <ListRow icon={Shield} label="Privacy & security" />
          <ListRow icon={HelpCircle} label="Help centre" />
          <ListRow icon={LogOut} label="Sign out" tone="danger" />
        </div>
        <div className="mt-6 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
          Folak · v2.4.0
        </div>
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-secondary/60 px-3 py-3 text-center">
      <div className="font-display text-lg font-medium tabular-nums">{value}</div>
      <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
    </div>
  );
}
