import { createFileRoute, Outlet } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppFrame } from "@/components/folak/app-shell";
import { OnboardingScreen } from "@/components/folak/onboarding";

const INTRO_KEY = "folak-onboarded-v1";

/**
 * Mobile app shell — the onboarding stage always plays first
 * (once per session, front-end only; the backend is untouched).
 */
function AppLayout() {
  const [showIntro, setShowIntro] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem(INTRO_KEY)) setShowIntro(true);
  }, []);

  const finishIntro = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode — skip persistence, onboarding just won't be remembered */
    }
    setLeaving(true);
    window.setTimeout(() => setShowIntro(false), 320);
  };

  return (
    <>
      <AppFrame>
        <Outlet />
      </AppFrame>
      {showIntro && (
        <div
          className={`transition-opacity duration-300 ${
            leaving ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <OnboardingScreen onDone={finishIntro} />
        </div>
      )}
    </>
  );
}

export const Route = createFileRoute("/app")({
  component: AppLayout,
  head: () => ({
    meta: [
      { title: "Folak App — Premium Nigerian food, delivered warm" },
      { name: "description", content: "The Folak mobile app — order homemade Nigerian food from the Folak Kitchen." },
      { property: "og:title", content: "Folak App" },
      { property: "og:description", content: "Premium Nigerian food, one tap away." },
    ],
  }),
});
