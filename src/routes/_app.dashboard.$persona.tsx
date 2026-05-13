import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useSession } from "@/lib/session";
import { personas } from "@/lib/personas";
import { PermissionDenied } from "@/components/onevo/States";
import { Button } from "@/components/ui/button";
import { DashboardPage } from "@/components/onevo/DashboardPage";

// Map dashboard slug -> persona role
const slugToPersona = {
  owner: personas.find(p => p.slug === "tenant-owner")!,
  hr: personas.find(p => p.slug === "hr-admin")!,
  manager: personas.find(p => p.slug === "manager")!,
  employee: personas.find(p => p.slug === "employee")!,
  it: personas.find(p => p.slug === "it-admin")!,
  finance: personas.find(p => p.slug === "finance-admin")!,
} as const;

type Slug = keyof typeof slugToPersona;

export const Route = createFileRoute("/_app/dashboard/$persona")({
  head: ({ params }) => {
    const p = (slugToPersona as any)[params.persona];
    return { meta: [{ title: p ? `${p.badge} dashboard — ONEVO` : "Dashboard — ONEVO" }] };
  },
  component: PersonaDashboard,
});

function PersonaDashboard() {
  const { persona: slug } = useParams({ from: "/_app/dashboard/$persona" });
  const { role } = useSession();
  const persona = slugToPersona[slug as Slug];

  if (!persona) {
    return (
      <div className="p-8">
        <PermissionDenied requiredRole="valid persona" />
      </div>
    );
  }

  if (role !== persona.role) {
    return (
      <div className="p-6">
        <div className="grid place-items-center px-6 py-20 text-center">
          <PermissionDenied requiredRole={persona.badge} />
          <div className="mt-4 flex gap-2">
            <Link to="/dashboard"><Button variant="outline">Back to my dashboard</Button></Link>
            <Link to="/login/$persona" params={{ persona: persona.slug }}>
              <Button>Sign in as {persona.badge}</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <DashboardPage />;
}

