import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Github, GitBranch, GitPullRequest, GitCommit, CheckCircle2, XCircle, Plug } from "lucide-react";

export const Route = createFileRoute("/_app/settings/repositories")({ component: ReposPage });

const repos = [
  { name: "acme/web", provider: "GitHub", branches: 12, prs: 8, ci: "passing", lastCommit: "2 min ago" },
  { name: "acme/mobile", provider: "GitHub", branches: 7, prs: 5, ci: "failing", lastCommit: "27 min ago" },
  { name: "acme/api", provider: "GitLab", branches: 9, prs: 3, ci: "passing", lastCommit: "1 hour ago" },
  { name: "acme/infra", provider: "Bitbucket", branches: 4, prs: 1, ci: "passing", lastCommit: "Yesterday" },
];

const activity = [
  { type: "commit", text: "Wei Chen pushed 3 commits to acme/mobile · main", time: "2 min ago", task: "ENG-403" },
  { type: "pr", text: "Noah Kim opened PR #142 in acme/web — Refactor auth provider", time: "12 min ago", task: "ENG-404" },
  { type: "ci", text: "CI passed on acme/api · feat/billing-webhook", time: "31 min ago", task: "PLT-88" },
  { type: "ci", text: "CI failed on acme/mobile · fix/push-token (3 tests)", time: "44 min ago", task: "ENG-403" },
  { type: "pr", text: "Aarav Sharma merged PR #58 in acme/infra — terraform 1.7 upgrade", time: "2 hours ago", task: "OPS-12" },
];

function ReposPage() {
  const [tab, setTab] = useState("repos");
  return (
    <div>
      <PageHeader
        title="Repositories & IDE"
        description="Connect GitHub / GitLab / Bitbucket and link commits, PRs, and CI runs to ONEVO tasks."
        actions={<Button size="sm" className="gap-1.5"><Plug className="h-4 w-4" /> Connect repository</Button>}
      />
      <div className="space-y-5 p-6">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList><TabsTrigger value="repos">Repositories</TabsTrigger><TabsTrigger value="activity">Activity feed</TabsTrigger><TabsTrigger value="ide">VS Code extension</TabsTrigger></TabsList>

          <TabsContent value="repos" className="mt-4">
            <div className="grid gap-3 md:grid-cols-2">
              {repos.map(r => (
                <Card key={r.name} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2"><Github className="h-4 w-4 text-muted-foreground" /><div><div className="text-sm font-semibold">{r.name}</div><div className="text-xs text-muted-foreground">{r.provider}</div></div></div>
                    {r.ci === "passing"
                      ? <Badge className="border-0 bg-primary/15 text-primary text-[10px]"><CheckCircle2 className="mr-1 h-3 w-3" />CI passing</Badge>
                      : <Badge className="border-0 bg-destructive/15 text-destructive text-[10px]"><XCircle className="mr-1 h-3 w-3" />CI failing</Badge>}
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded border bg-surface p-2"><div className="text-muted-foreground">Branches</div><div className="font-semibold">{r.branches}</div></div>
                    <div className="rounded border bg-surface p-2"><div className="text-muted-foreground">Open PRs</div><div className="font-semibold">{r.prs}</div></div>
                    <div className="rounded border bg-surface p-2"><div className="text-muted-foreground">Last commit</div><div className="font-semibold">{r.lastCommit}</div></div>
                  </div>
                  <Button size="sm" variant="outline" className="mt-3 w-full">Open repository</Button>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="activity" className="mt-4">
            <Card className="p-4">
              <div className="mb-3 text-sm font-semibold">Repository activity</div>
              <div className="relative space-y-3 border-l-2 border-muted pl-5">
                {activity.map((a, i) => (
                  <div key={i} className="relative">
                    <span className="absolute -left-[26px] top-1 grid h-4 w-4 place-items-center rounded-full bg-background ring-2 ring-muted">
                      {a.type === "commit" && <GitCommit className="h-3 w-3 text-primary" />}
                      {a.type === "pr" && <GitPullRequest className="h-3 w-3 text-secondary" />}
                      {a.type === "ci" && (a.text.includes("passed") ? <CheckCircle2 className="h-3 w-3 text-primary" /> : <XCircle className="h-3 w-3 text-destructive" />)}
                    </span>
                    <div className="text-sm">{a.text}</div>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground"><span>{a.time}</span><Badge variant="outline" className="text-[9px]">linked → {a.task}</Badge></div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="ide" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="p-5">
                <div className="mb-2 flex items-center gap-2"><GitBranch className="h-5 w-5 text-primary" /><div className="text-base font-semibold">ONEVO for VS Code</div></div>
                <p className="text-sm text-muted-foreground">Pull your assigned tasks, start branches named from task IDs, and post status updates without leaving the editor.</p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-primary" /> Task list in sidebar</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-primary" /> Branch from task</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-primary" /> Smart commit → status update</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-primary" /> AI assistant in editor</li>
                </ul>
                <Button className="mt-4 w-full">Install for VS Code</Button>
              </Card>
              <Card className="overflow-hidden">
                <div className="grid h-12 place-items-center bg-[#1e1e1e] text-xs text-white/60">VS Code · Explorer</div>
                <div className="grid grid-cols-[180px_1fr] text-xs">
                  <div className="space-y-1 bg-[#252526] p-3 text-white/80">
                    <div className="font-semibold uppercase tracking-wider text-white/40">ONEVO Tasks</div>
                    <div className="rounded bg-primary/30 px-2 py-1 text-white">▸ ENG-403 push token</div>
                    <div className="px-2 py-1">▸ ENG-404 refactor auth</div>
                    <div className="px-2 py-1">▸ ENG-405 screenshots</div>
                  </div>
                  <div className="bg-[#1e1e1e] p-3 font-mono text-white/80">
                    <div className="text-white/40"># status: in progress</div>
                    <div>$ onevo branch ENG-403</div>
                    <div className="text-primary">→ checked out fix/eng-403-push-token</div>
                    <div>$ git commit -m "ENG-403 refresh push token"</div>
                    <div className="text-primary">→ task moved to Review · CI running</div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
