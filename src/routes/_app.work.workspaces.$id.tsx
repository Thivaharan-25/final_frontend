import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/StatCard";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { workspaces, projects } from "@/mock/data";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/_app/work/workspaces/$id")({
  head: () => ({ meta: [{ title: "Workspace — ONEVO" }] }),
  loader: ({ params }) => {
    const w = workspaces.find(x => x.id === params.id);
    if (!w) throw notFound();
    return { workspace: w };
  },
  component: WorkspaceDetail,
});

function WorkspaceDetail() {
  const { workspace: w } = Route.useLoaderData();
  const ps = projects.filter(p => p.workspaceId === w.id);
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title={w.name} description={w.description}/>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ps.map(p => (
          <Link key={p.id} to="/work/projects/$id" params={{id:p.id}}>
            <Card className="h-full transition hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="font-semibold">{p.name}</div>
                  <Badge className={
                    p.status === "On track" ? "bg-success/15 text-success border-0" :
                    p.status === "At risk" ? "bg-warning/15 text-warning border-0" :
                    "bg-destructive/15 text-destructive border-0"
                  }>{p.status}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-4 flex items-center gap-3">
                  <Progress value={p.progress} className="h-1.5"/>
                  <span className="w-10 text-xs font-medium tabular-nums text-muted-foreground">{p.progress}%</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Due {p.due}</span>
                  <span className="inline-flex items-center gap-1 text-primary">Open <ArrowRight className="h-3 w-3"/></span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
