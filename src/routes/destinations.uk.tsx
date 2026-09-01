import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/destinations/uk")({
  beforeLoad: () => {
    throw redirect({
      to: "/visa/uk",
    });
  },
});
