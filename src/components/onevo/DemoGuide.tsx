import { useEffect, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Sparkles, X, ChevronRight, ChevronLeft, CheckCircle2, Play, Wrench } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useSession } from "@/lib/session";
import type { Role } from "@/mock/data";
import { personas } from "@/lib/personas";

interface Step {
  title: string; body: string; to: string; role?: Role; cta: string;
}

const STEPS: Step[] = [
  { title: "1. HR admin dashboard", body: "Workforce KPIs, headcount trends and approval queue all in one place.", to: "/dashboard", role: "hr_admin", cta: "Open dashboard" },
  { title: "2. Open an employee profile", body: "See full employment data, attendance and leave at a glance.", to: "/hr/employees", cta: "Browse employees" },
  { title: "3. Approve a leave request", body: "Manager-style approval flow with calendar awareness.", to: "/hr/leave", cta: "Open leave inbox" },
  { title: "4. Review attendance & monitoring", body: "Cross-reference attendance with productivity signals.", to: "/monitoring/overview", cta: "Open monitoring" },
  { title: "5. Open a project board", body: "Drag-and-drop Kanban with task drawers.", to: "/work/projects/PR-101", cta: "Open project" },
  { title: "6. Convert chat to tasks with AI", body: "Use the AI assistant to extract tasks from #engineering.", to: "/chat", cta: "Open team chat" },
  { title: "7. Triage the approvals inbox", body: "Unified inbox: leave, expense, access, equipment.", to: "/inbox", cta: "Open inbox" },
  { title: "8. Check subscription entitlements", body: "See enabled modules, seats, AI tokens and add-ons.", to: "/settings/subscription", cta: "Open subscription" },
  { title: "9. Developer console: tenant health", body: "Switch to Platform Admin to see SaaS-wide health.", to: "/admin/health", role: "platform_admin", cta: "Open developer console" },
];

const KEY = "onevo:demo-step";
const KEY_OPEN = "onevo:demo-open";

export function DemoGuide() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const { setRole, role } = useSession();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: r => r.location.pathname });

  const switchPersona = (p: typeof personas[number]) => {
    setRole(p.role);
    navigate({ to: p.redirect });
  };


  useEffect(() => {
    const s = parseInt(localStorage.getItem(KEY) ?? "0", 10);
    setStep(Number.isFinite(s) ? s : 0);
    setOpen(localStorage.getItem(KEY_OPEN) === "true");
  }, []);
  useEffect(() => { localStorage.setItem(KEY, String(step)); }, [step]);
  useEffect(() => { localStorage.setItem(KEY_OPEN, String(open)); }, [open]);

  const current = STEPS[step];
  const onCurrentRoute = pathname.startsWith(current.to);
  const pct = ((step + 1) / STEPS.length) * 100;

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-xs font-medium text-background shadow-lg ring-1 ring-foreground/10 hover:opacity-95"
      >
        <Play className="h-3.5 w-3.5 text-primary" />
        Demo walkthrough
        <span className="rounded-full bg-primary/20 px-1.5 py-0.5 text-[10px] text-primary">{step + 1}/{STEPS.length}</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 w-[340px] overflow-hidden rounded-xl border bg-surface shadow-2xl">
      <div className="flex items-center justify-between border-b bg-gradient-to-r from-primary/10 to-secondary/10 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <Sparkles className="h-3.5 w-3.5 text-primary" /> Demo storyline
        </div>
        <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Step {step + 1} of {STEPS.length}</span>
          <span>{Math.round(pct)}%</span>
        </div>
        <Progress value={pct} className="h-1" />
        <div className="mt-4 text-sm font-semibold">{current.title}</div>
        <p className="mt-1 text-xs text-muted-foreground">{current.body}</p>
        {current.role && (
          <button
            onClick={() => setRole(current.role!)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-dashed bg-muted/40 px-2 py-1 text-[11px] text-muted-foreground hover:bg-muted"
          >
            View as <span className="font-medium capitalize text-foreground">{current.role.replace("_", " ")}</span>
          </button>
        )}
        <div className="mt-4 flex items-center justify-between gap-2">
          <Button size="sm" variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)} className="h-8 gap-1 text-xs">
            <ChevronLeft className="h-3 w-3" />Back
          </Button>
          {onCurrentRoute ? (
            step < STEPS.length - 1 ? (
              <Button size="sm" className="h-8 gap-1 text-xs" onClick={() => setStep(step + 1)}>
                <CheckCircle2 className="h-3 w-3" />Next step<ChevronRight className="h-3 w-3" />
              </Button>
            ) : (
              <Button size="sm" className="h-8 gap-1 text-xs" onClick={() => { setStep(0); setOpen(false); }}>
                <CheckCircle2 className="h-3 w-3" />Finish demo
              </Button>
            )
          ) : (
            <Link to={current.to as never}>
              <Button size="sm" className="h-8 gap-1 text-xs">{current.cta}<ChevronRight className="h-3 w-3" /></Button>
            </Link>
          )}
        </div>

        <details className="mt-4 rounded-md border bg-muted/30 p-2">
          <summary className="flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
            <Wrench className="h-3 w-3" /> Demo Tools — switch persona
          </summary>
          <div className="mt-2 grid grid-cols-2 gap-1">
            {personas.map(p => (
              <button key={p.slug} onClick={() => switchPersona(p)}
                className={`rounded-md border px-2 py-1 text-left text-[10px] transition ${role === p.role ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted"}`}>
                {p.badge}
              </button>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
