import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Sparkles, Send, BarChart3, Users2, ClipboardList, MessageSquare,
  CheckCircle2, AlertTriangle, Clock, FileText, Zap, ShieldCheck, X,
} from "lucide-react";
import { aiActionHistory, aiTokenUsage } from "@/mock/phase2";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";

interface Source { type: "hr" | "monitoring" | "chat" | "policy" | "calendar"; label: string }
interface Msg {
  role: "user" | "ai";
  text: string;
  sources?: Source[];
  pendingConfirm?: { action: string; impact: string };
  tokens?: number;
}

const suggestions = [
  { icon: BarChart3, label: "Summarize today's team activity" },
  { icon: Users2, label: "Find employees with attendance issues this week" },
  { icon: ClipboardList, label: "Create tasks from this chat discussion" },
  { icon: MessageSquare, label: "Generate leave trend summary" },
  { icon: AlertTriangle, label: "Explain productivity drop for the frontend team" },
];

function fakeReply(prompt: string): Msg {
  const p = prompt.toLowerCase();
  if (p.includes("today") || p.includes("activity")) {
    return {
      role: "ai", tokens: 480,
      text: "**Today across 42 employees**\n\n• 38/42 active (90%)\n• Avg focus time: **5h 42m** (+8% vs yesterday)\n• Top app: VS Code (312h cumulative)\n• 2 anomalies flagged in Monitoring\n• 5 leave requests pending approval",
      sources: [
        { type: "monitoring", label: "Activity feed · last 24h" },
        { type: "hr", label: "Attendance · today" },
      ],
    };
  }
  if (p.includes("attendance")) {
    return {
      role: "ai", tokens: 620,
      text: "I found **4 employees** with attendance issues this week:\n\n1. Diego Garcia — 3 late arrivals (>30m)\n2. Sara Park — 2 unplanned absences\n3. Ravi Singh — 5h idle on Wed\n4. Lena Schmidt — missed clock-in twice\n\nWant me to draft check-in reminders to their managers?",
      sources: [{ type: "monitoring", label: "Activity events · 7d" }, { type: "hr", label: "Attendance log" }],
      pendingConfirm: { action: "Send 4 manager check-in messages", impact: "Will notify 4 managers via #dm" },
    };
  }
  if (p.includes("create tasks")) {
    return {
      role: "ai", tokens: 1240,
      text: "I read the last 38 messages in #engineering and identified **5 actionable tasks**:\n\n1. Refactor permissions service — assign Wei\n2. Add unit tests for leave balance — Priya\n3. Investigate flaky CI step — Liam\n4. Document the new RBAC matrix — Sara\n5. Schedule pairing on the workflow builder — Ravi\n\nReady to create them in the Engineering project?",
      sources: [{ type: "chat", label: "#engineering · last 38 msgs" }],
      pendingConfirm: { action: "Create 5 tasks in PR-101 (Engineering)", impact: "5 new tasks, 5 assignee notifications" },
    };
  }
  if (p.includes("leave")) {
    return {
      role: "ai", tokens: 540,
      text: "**Leave trend — last 90 days**\n\n• 38 requests · 31 approved · 4 rejected · 3 pending\n• Avg request: 3.2 days\n• Peak month: April (14 requests, mostly Annual)\n• Sick leave +18% vs same period last year\n• 12 employees have <5 days balance left",
      sources: [{ type: "hr", label: "Leave requests · 90d" }],
    };
  }
  if (p.includes("productivity") || p.includes("frontend")) {
    return {
      role: "ai", tokens: 720,
      text: "**Frontend team productivity dip — analysis**\n\nFocus hours dropped **8%** (6.4 → 5.9h/day) over the last week.\n\nLikely causes I detected:\n• 3 release-week sync meetings added (4.5h total)\n• 2 team members on partial leave\n• 11% increase in Slack time (release coordination)\n\nNot a tooling/policy issue. Recommend protected focus blocks next week.",
      sources: [
        { type: "monitoring", label: "Productivity · Engineering · 14d" },
        { type: "calendar", label: "Meetings · Frontend team" },
      ],
    };
  }
  return {
    role: "ai", tokens: 180,
    text: "I can summarize activity, find anomalies, draft messages, create tasks from chats, generate reports, and explain trends. Try one of the suggestions on the left.",
  };
}

const sourceIcon = { hr: Users2, monitoring: BarChart3, chat: MessageSquare, policy: ShieldCheck, calendar: Clock };
const actionTypeIcon = { summary: FileText, create: ClipboardList, lookup: Users2, report: BarChart3, search: Sparkles };

export function AIAssistant({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [tab, setTab] = useState("chat");

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { role: "user", text }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setMessages(prev => [...prev, fakeReply(text)]);
      setThinking(false);
    }, 800);
  };

  const confirmAction = (i: number, ok: boolean) => {
    setMessages(prev => prev.map((m, idx) => idx === i ? { ...m, pendingConfirm: undefined } : m));
    toast(ok ? "Action executed" : "Action discarded", {
      description: ok ? "AI completed the task. View it in action history." : "No changes were made.",
    });
  };

  const tokenPct = (aiTokenUsage.used / aiTokenUsage.limit) * 100;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col p-0 sm:max-w-xl">
        <SheetHeader className="border-b px-5 py-3">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-gradient-to-br from-primary to-secondary text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              ONEVO Assistant
              <Badge variant="outline" className="ml-1 text-[10px]">Agentic</Badge>
            </SheetTitle>
            <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}><X className="h-4 w-4" /></Button>
          </div>
          <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
            <Zap className="h-3.5 w-3.5 text-primary" />
            <div className="flex-1">
              <div className="flex justify-between"><span>{aiTokenUsage.plan}</span><span className="tabular-nums">{(aiTokenUsage.used/1000).toFixed(1)}k / {(aiTokenUsage.limit/1000).toFixed(0)}k</span></div>
              <Progress value={tokenPct} className="h-1 mt-1" />
            </div>
          </div>
        </SheetHeader>

        <Tabs value={tab} onValueChange={setTab} className="flex flex-1 flex-col overflow-hidden">
          <TabsList className="mx-5 mt-3 grid grid-cols-3">
            <TabsTrigger value="chat">Chat</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="m-0 flex flex-1 flex-col overflow-hidden data-[state=inactive]:hidden">
            <ScrollArea className="flex-1 px-5 py-4">
              {messages.length === 0 && (
                <div>
                  <p className="mb-3 text-sm text-muted-foreground">Suggested prompts</p>
                  <div className="grid gap-2">
                    {suggestions.map(s => (
                      <button
                        key={s.label}
                        onClick={() => send(s.label)}
                        className="flex items-start gap-3 rounded-lg border bg-surface p-3 text-left text-sm hover:border-primary hover:bg-muted/40 transition"
                      >
                        <s.icon className="mt-0.5 h-4 w-4 text-primary" />
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="space-y-3">
                {messages.map((m, i) => (
                  <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                    <div className={`max-w-[88%] space-y-2 ${m.role === "user" ? "" : "w-full"}`}>
                      <div className={`whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm ${
                        m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                      }`}>
                        {m.text}
                      </div>
                      {m.sources && (
                        <div className="flex flex-wrap gap-1.5">
                          {m.sources.map((s, j) => {
                            const Icon = sourceIcon[s.type];
                            return (
                              <Badge key={j} variant="outline" className="gap-1 bg-surface text-[10px] font-normal">
                                <Icon className="h-2.5 w-2.5" />{s.label}
                              </Badge>
                            );
                          })}
                        </div>
                      )}
                      {m.pendingConfirm && (
                        <div className="rounded-lg border border-warning/40 bg-warning/5 p-3">
                          <div className="flex items-start gap-2">
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
                            <div className="flex-1">
                              <div className="text-sm font-medium">Confirm sensitive action</div>
                              <div className="text-xs text-muted-foreground">{m.pendingConfirm.action}</div>
                              <div className="mt-1 text-[11px] text-muted-foreground">Impact: {m.pendingConfirm.impact}</div>
                              <div className="mt-2 flex gap-2">
                                <Button size="sm" className="h-7" onClick={() => confirmAction(i, true)}>Approve</Button>
                                <Button size="sm" variant="outline" className="h-7" onClick={() => confirmAction(i, false)}>Cancel</Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                      {m.tokens && m.role === "ai" && (
                        <div className="text-[10px] text-muted-foreground">{m.tokens} tokens · gemini-3-flash</div>
                      )}
                    </div>
                  </div>
                ))}
                {thinking && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-primary" />
                    Reasoning, checking sources…
                  </div>
                )}
              </div>
            </ScrollArea>
            <div className="border-t p-3">
              <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); send(input); }}>
                <Input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask anything…" className="h-10" />
                <Button type="submit" size="icon" className="h-10 w-10 shrink-0"><Send className="h-4 w-4" /></Button>
              </form>
            </div>
          </TabsContent>

          <TabsContent value="history" className="m-0 flex-1 overflow-auto px-5 py-4 data-[state=inactive]:hidden">
            <p className="mb-3 text-xs text-muted-foreground">Recent AI actions across this tenant</p>
            <div className="space-y-2">
              {aiActionHistory.map(a => {
                const Icon = actionTypeIcon[a.type];
                return (
                  <div key={a.id} className="flex items-start gap-3 rounded-lg border bg-surface p-3">
                    <Icon className="mt-0.5 h-4 w-4 text-primary" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium">{a.title}</div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                        <span>{formatDistanceToNow(new Date(a.at), { addSuffix: true })}</span>
                        <span>·</span>
                        <span>{a.tokens} tokens</span>
                      </div>
                    </div>
                    {a.status === "completed" && <Badge variant="outline" className="bg-success/10 text-success border-success/30 text-[10px]"><CheckCircle2 className="mr-1 h-3 w-3" />Done</Badge>}
                    {a.status === "needs_review" && <Badge variant="outline" className="bg-warning/10 text-warning border-warning/30 text-[10px]">Review</Badge>}
                  </div>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="m-0 flex-1 overflow-auto px-5 py-4 data-[state=inactive]:hidden">
            <p className="mb-3 text-xs text-muted-foreground">AI-generated insights · refreshed 12m ago</p>
            <div className="space-y-2">
              {[
                { sev: "high", title: "Engineering productivity dipped 8%", body: "Likely tied to release-week meetings.", src: "Monitoring · Calendar" },
                { sev: "medium", title: "5 employees consistently late this week", body: "Average start time pushed back 38m vs baseline.", src: "Attendance" },
                { sev: "low", title: "12 employees have <5 days leave balance", body: "Suggest a take-time-off campaign before Q3.", src: "HR" },
              ].map((i, idx) => (
                <div key={idx} className="rounded-lg border bg-surface p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-sm font-medium">{i.title}</div>
                    <Badge variant="outline" className={
                      i.sev === "high" ? "bg-destructive/10 text-destructive border-destructive/30 text-[10px]"
                      : i.sev === "medium" ? "bg-warning/10 text-warning border-warning/30 text-[10px]"
                      : "text-[10px]"
                    }>{i.sev}</Badge>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{i.body}</div>
                  <div className="mt-2 text-[11px] text-muted-foreground">Source: {i.src}</div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  );
}
