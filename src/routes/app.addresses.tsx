import { createFileRoute } from "@tanstack/react-router";
import { AppBackBar, StickyCTA } from "@/components/folak/app-shell";
import { Home, Briefcase, MapPin, Plus, Check, MoreHorizontal } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/app/addresses")({
  component: Addresses,
  head: () => ({
    meta: [
      { title: "Address book — Folak" },
      { name: "description", content: "Manage where Folak delivers your food." },
      { property: "og:title", content: "Address book — Folak" },
      { property: "og:description", content: "Manage your Folak addresses." },
    ],
  }),
});

const ADDR = [
  { id: "home", i: Home, l: "Home", a: "14B Bourdillon Rd, Ikoyi", h: "Flat 3 · Ring 2x on arrival" },
  { id: "work", i: Briefcase, l: "Work", a: "Civic Towers, Ozumba Mbadiwe", h: "Reception on the 4th floor" },
  { id: "other", i: MapPin, l: "Mum's place", a: "22 Alexander Ave, Ikoyi", h: "Yellow gate" },
] as const;

function Addresses() {
  const [sel, setSel] = useState<string>("home");
  return (
    <>
      <AppBackBar title="Address book" />
      <div className="px-5 pb-40 space-y-3">
        {ADDR.map((a) => {
          const on = sel === a.id;
          return (
            <button
              key={a.id}
              onClick={() => setSel(a.id)}
              className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors ${
                on ? "border-primary bg-primary-soft" : "border-border bg-card"
              }`}
            >
              <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${on ? "gradient-gold text-primary-foreground shadow-gold" : "bg-secondary"}`}>
                <a.i className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className="truncate text-sm font-semibold">{a.l}</div>
                  {on && (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold text-primary-foreground">
                      DEFAULT
                    </span>
                  )}
                </div>
                <div className="mt-0.5 truncate text-xs text-foreground">{a.a}</div>
                <div className="mt-0.5 truncate text-[11px] text-muted-foreground">{a.h}</div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`grid size-6 place-items-center rounded-full border ${on ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                  {on && <Check className="size-3.5" />}
                </span>
                <button aria-label="More" className="text-muted-foreground">
                  <MoreHorizontal className="size-4" />
                </button>
              </div>
            </button>
          );
        })}
      </div>

      <StickyCTA>
        <button className="flex w-full items-center justify-center gap-2 rounded-2xl gradient-gold px-5 py-4 text-primary-foreground shadow-gold text-sm font-semibold">
          <Plus className="size-4" /> Add new address
        </button>
      </StickyCTA>
    </>
  );
}
