import { createFileRoute } from "@tanstack/react-router";

import { AuthPage } from "@/components/auth-page";
import { routeMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/login")({
  component: () => <AuthPage mode="login" />,
  head: () => ({ meta: routeMeta("Log in | KaushalKriti", "Return to your KaushalKriti maker or customer demo space.") }),
});