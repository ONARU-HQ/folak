import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppFrame } from "@/components/folak/app-shell";

export const Route = createFileRoute("/app")({
  component: () => (
    <AppFrame>
      <Outlet />
    </AppFrame>
  ),
  head: () => ({
    meta: [
      { title: "Folak App — Premium Nigerian food, delivered warm" },
      { name: "description", content: "The Folak mobile app — order homemade Nigerian food from the Folak Kitchen." },
      { property: "og:title", content: "Folak App" },
      { property: "og:description", content: "Premium Nigerian food, one tap away." },
    ],
  }),
});
