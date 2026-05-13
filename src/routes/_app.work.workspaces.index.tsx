import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/StatCard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Code2, Compass, Megaphone, Users } from "lucide-react";
import { workspaces, projects } from "@/mock/data";

const iconMap: Record<string, any> = { Code2, Compass, Megaphone, Users };

export const Route = createFileRoute("/_app/work/workspaces/")({
  head: () => ({ meta: [{ title: "Workspaces — ONEVO" }] }),
  component: WorkspacesPage,
});

function WorkspacesPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title="Workspaces" description="Spaces for your teams to collaborate."
        actions={<Button className="gap-1.5"><Plus className="h-4 w-4"/>New workspace</Button>} />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {workspaces.map(w => {
          const Icon = iconMap[w.icon] ?? Users;
          const wsProjects = projects.filter(p => p.workspaceId === w.id);
          return (
            <Link key={w.id} to="/work/workspaces/$id" params={{id:w.id}}>
              <Card className="group h-full transition hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{background: w.color}}>
                      <Icon className="h-5 w-5"/>
                    </div>
                    <span className="text-xs text-muted-foreground">{w.members} members</span>
                  </div>
                  <h3 className="mt-4 font-semibold tracking-tight">{w.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{w.description}</p>
                  <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
                    <span>{wsProjects.length} active project{wsProjects.length===1?"":"s"}</span>
                    <span className="text-primary group-hover:underline">Open →</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
