import { IMG } from "@/components/folak/ui";
import folakMark from "@/assets/folak-mark.png";

/**
 * Onboarding — matches the approved reference screen:
 * dark stage, floating platter, "Satisfy your cravings.", pager dots,
 * cream "Order Now" pill.
 */
export function OnboardingScreen({ onDone }: { onDone: () => void }) {
  return (
    <div className="folak-night fixed inset-0 z-[60] overflow-hidden bg-background text-foreground">
      {/* Warm ambient glows */}
      <div className="absolute -left-32 top-1/4 size-96 rounded-full bg-gold/15 blur-[120px]" />
      <div className="absolute -right-24 bottom-0 size-80 rounded-full bg-burnt/10 blur-[110px]" />

      <div className="relative flex h-full flex-col">
        <header className="flex items-center justify-between px-5 pt-6">
          <div className="flex items-center gap-2.5">
            <img src={folakMark} alt="Folak Catering Services" className="size-9" />
            <span className="leading-none">
              <span className="block font-display text-lg font-semibold tracking-tight">Folak</span>
              <span className="block text-[8px] font-semibold uppercase tracking-[0.3em] text-gold">
                Catering Services
              </span>
            </span>
          </div>
          <button
            onClick={onDone}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Skip
          </button>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <div className="relative animate-float">
            <div className="absolute -inset-10 rounded-full bg-gold/20 blur-3xl" />
            <img
              src={IMG.catering}
              alt="A Folak catering platter"
              className="relative size-64 rounded-full object-cover shadow-lux ring-1 ring-white/10"
              fetchPriority="high"
            />
          </div>
          <h1 className="mt-12 font-display text-4xl font-medium leading-tight">
            Satisfy your
            <br />
            cravings.
          </h1>
          <div className="mt-6 flex items-center gap-1.5" aria-hidden>
            <span className="h-1.5 w-6 rounded-full bg-cream" />
            <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50" />
            <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50" />
          </div>
        </main>

        <footer className="flex flex-col items-center gap-4 px-8 pb-[max(env(safe-area-inset-bottom),36px)]">
          <button
            onClick={onDone}
            className="h-14 w-full max-w-xs rounded-2xl bg-cream text-base font-semibold text-warm-black shadow-lux transition-transform active:scale-[0.97]"
          >
            Order Now
          </button>
        </footer>
      </div>
    </div>
  );
}
