import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/login/")({
  head: () => ({ meta: [{ title: "Sign in — ONEVO" }] }),
  component: () => <Navigate to="/login/$persona" params={{ persona: "hr-admin" }} replace />,
});
