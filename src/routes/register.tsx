import { createFileRoute } from "@tanstack/react-router";

import { AuthPage } from "@/components/auth-page";
import { routeMeta } from "@/lib/route-meta";

export const Route = createFileRoute("/register")({
  component: () => <AuthPage mode="register" />,
  head: () => ({ meta: routeMeta("Join KaushalKriti", "Create a local demo maker or customer profile on KaushalKriti.") }),
});