import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/destinations/australia")({
  beforeLoad: () => {
    throw redirect({
      to: "/visa/australia",
    });
  },
});
