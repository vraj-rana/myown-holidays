import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/destinations/canada")({
  beforeLoad: () => {
    throw redirect({
      to: "/visa/canada",
    });
  },
});
