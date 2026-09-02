import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/destinations/$country")({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/visa/$country",
      params: { country: params.country },
    });
  },
});
