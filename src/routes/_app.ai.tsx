import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { aiActionHistory, aiTokenUsage, aiInsights } from "@/mock/phase2";
import { SeverityBadge } from "@/components/onevo/SeverityBadge";
import { StatCard } from "@/components/onevo/StatCard";
import { Sparkles, Zap, MessageSquare, Activity, FileText } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { formatDistanceToNow } from "date-fns";

export const Route = createFileRoute("/_app/ai")({
  component: () => (
    <div>
      <PageHeader title="AI assistant" description="Your agentic copilot for HR, work and monitoring."
        actions={<Button className="bg-gradient-to-r from-primary to-secondary text-white"><Sparkles className="mr-1.5 h-4 w-4" />Open chat</Button>} />
      <div className="space-y-5 p-6">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
          <StatCard label="AI actions today" value="14" delta={28} icon={Sparkles} />
          <StatCard label="Tokens used" value={`${(aiTokenUsage.used/1000).toFixed(1)}k`} hint={`of ${(aiTokenUsage.limit/1000).toFixed(0)}k`} icon={Zap} />
          <StatCard label="Reports generated" value="8" icon={FileText} />
          <StatCard label="Tasks created by AI" value="23" delta={12} icon={Activity} />
        </div>

        <Card className="p-4">
          <div className="flex items-center justify-between"><div className="text-sm font-medium">Token usage · {aiTokenUsage.plan}</div><Link to="/settings/subscription" className="text-xs text-primary hover:underline">Manage plan →</Link></div>
          <Progress value={(aiTokenUsage.used/aiTokenUsage.limit)*100} className="mt-3 h-2" />
          <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>{(aiTokenUsage.used/1000).toFixed(1)}k used</span><span>{((aiTokenUsage.limit-aiTokenUsage.used)/1000).toFixed(1)}k remaining</span></div>
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-4">
            <div className="mb-3 text-sm font-medium">AI-generated insights</div>
            <div className="space-y-2">
              {aiInsights.map(i => (
                <div key={i.id} className="rounded-lg border p-3">
                  <div className="flex items-center justify-between gap-2"><div className="text-sm font-medium">{i.title}</div><SeverityBadge severity={i.severity} /></div>
                  <div className="mt-1 text-xs text-muted-foreground">{i.body}</div>
                  <div className="mt-2 flex flex-wrap gap-1">{i.sources.map(s => <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>)}</div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-4">
            <div className="mb-3 flex items-center justify-between"><div className="text-sm font-medium">Action history</div><Badge variant="outline" className="text-[10px]">Last 24h</Badge></div>
            <div className="space-y-2">
              {aiActionHistory.map(a => (
                <div key={a.id} className="flex items-start justify-between gap-3 rounded-md border p-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium">{a.title}</div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">{formatDistanceToNow(new Date(a.at),{addSuffix:true})} · {a.tokens} tokens · {a.type}</div>
                  </div>
                  <Badge variant="outline" className={a.status==="completed"?"bg-success/10 text-success border-success/30 text-[10px]":"bg-warning/10 text-warning border-warning/30 text-[10px]"}>{a.status==="completed"?"Done":"Review"}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card className="p-5">
          <div className="text-sm font-medium">Suggested prompts</div>
          <p className="mt-1 text-xs text-muted-foreground">Use the Ask AI button in the top bar to start any of these.</p>
          <div className="mt-3 grid gap-2 md:grid-cols-2">
            {["Summarize today's team activity","Find employees with attendance issues this week","Create tasks from this chat discussion","Generate leave trend summary","Explain productivity drop for the frontend team","Draft a parental leave policy update"].map(s => (
              <div key={s} className="flex items-start gap-2 rounded-md border p-3 text-sm"><MessageSquare className="mt-0.5 h-4 w-4 text-primary shrink-0" />{s}</div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  ),
});
