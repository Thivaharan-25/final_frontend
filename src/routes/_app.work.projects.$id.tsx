import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/StatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { UserAvatar } from "@/components/onevo/Avatar";
import { Plus, Calendar, Tag } from "lucide-react";
import { projects, tasks as seedTasks, employees, type Task, type TaskStatus } from "@/mock/data";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/work/projects/$id")({
  head: () => ({ meta: [{ title: "Project — ONEVO" }] }),
  loader: ({ params }) => {
    const p = projects.find(x => x.id === params.id);
    if (!p) throw notFound();
    return { project: p };
  },
  component: ProjectKanban,
});

const COLUMNS: TaskStatus[] = ["Backlog","Todo","In Progress","Review","Done"];

const priorityColor: Record<string,string> = {
  Urgent: "bg-destructive/15 text-destructive",
  High: "bg-warning/15 text-warning",
  Medium: "bg-secondary text-foreground",
  Low: "bg-muted text-muted-foreground",
};

function ProjectKanban() {
  const { project } = Route.useLoaderData();
  const [allTasks, setAllTasks] = useState<Task[]>(seedTasks);
  const [openTask, setOpenTask] = useState<Task | null>(null);
  const [newTitle, setNewTitle] = useState<Record<string,string>>({});

  const projectTasks = allTasks.filter(t => t.projectId === project.id);

  const move = (id: string, status: TaskStatus) => {
    setAllTasks(allTasks.map(t => t.id === id ? { ...t, status } : t));
    if (openTask?.id === id) setOpenTask({ ...openTask, status });
    toast.success(`Moved to ${status}`);
  };

  const addTask = (status: TaskStatus) => {
    const title = newTitle[status]?.trim();
    if (!title) return;
    const newT: Task = {
      id: `T-${Date.now()}`, title, description: "", status, priority: "Medium",
      assigneeId: employees[0].id, due: "2026-06-15", tags: ["new"], projectId: project.id,
      comments: [], checklist: [],
    };
    setAllTasks([newT, ...allTasks]);
    setNewTitle({ ...newTitle, [status]: "" });
    toast.success("Task added");
  };

  return (
    <div className="flex h-[calc(100vh-3.5rem)] flex-col">
      <div className="border-b px-4 py-4 md:px-6 lg:px-8">
        <PageHeader
          title={project.name}
          description={project.description}
          actions={<>
            <Badge className={
              project.status === "On track" ? "bg-success/15 text-success border-0" :
              project.status === "At risk" ? "bg-warning/15 text-warning border-0" :
              "bg-destructive/15 text-destructive border-0"
            }>{project.status}</Badge>
            <Button variant="outline" className="gap-1.5"><Plus className="h-4 w-4"/>New task</Button>
          </>}
        />
      </div>

      <div className="flex-1 overflow-x-auto p-4 md:p-6 lg:p-8">
        <div className="flex gap-4 min-w-fit">
          {COLUMNS.map(col => {
            const colTasks = projectTasks.filter(t => t.status === col);
            return (
              <div key={col} className="flex w-72 shrink-0 flex-col rounded-xl bg-muted/40 p-2.5">
                <div className="mb-2 flex items-center justify-between px-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{col}</span>
                    <Badge variant="outline" className="text-[10px]">{colTasks.length}</Badge>
                  </div>
                </div>
                <div className="space-y-2">
                  {colTasks.map(t => {
                    const a = employees.find(e => e.id === t.assigneeId);
                    return (
                      <button key={t.id} onClick={()=>setOpenTask(t)}
                        className="block w-full rounded-lg border bg-surface p-3 text-left shadow-[var(--shadow-card)] hover:border-primary">
                        <div className="text-sm font-medium">{t.title}</div>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <Badge className={`${priorityColor[t.priority]} border-0 text-[10px]`}>{t.priority}</Badge>
                          {t.tags.map(tag => <Badge key={tag} variant="outline" className="text-[10px]"><Tag className="mr-0.5 h-2.5 w-2.5"/>{tag}</Badge>)}
                        </div>
                        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3"/>{t.due}</span>
                          {a && <UserAvatar name={a.name} color={a.avatarColor} size={20}/>}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2 flex gap-1">
                  <Input
                    value={newTitle[col] ?? ""}
                    onChange={e => setNewTitle({...newTitle, [col]: e.target.value})}
                    onKeyDown={e => e.key === "Enter" && addTask(col)}
                    placeholder="+ Add task"
                    className="h-8 bg-surface text-xs border-dashed"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Sheet open={!!openTask} onOpenChange={(o)=>!o && setOpenTask(null)}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-xl">
          {openTask && <TaskDetail task={openTask} onMove={(s)=>move(openTask.id, s)} />}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function TaskDetail({ task, onMove }: { task: Task; onMove: (s: TaskStatus) => void }) {
  const a = employees.find(e => e.id === task.assigneeId);
  const [check, setCheck] = useState(task.checklist);
  return (
    <>
      <SheetHeader className="text-left">
        <div className="text-xs text-muted-foreground">{task.id}</div>
        <SheetTitle className="text-lg">{task.title}</SheetTitle>
      </SheetHeader>
      <div className="mt-4 grid gap-4">
        <div className="flex flex-wrap gap-2">
          {COLUMNS.map(s => (
            <Button key={s} size="sm" variant={s===task.status?"default":"outline"} onClick={()=>onMove(s)}>{s}</Button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-lg border p-3 text-sm">
          <div><div className="text-xs text-muted-foreground">Priority</div><Badge className={`${priorityColor[task.priority]} border-0 mt-1`}>{task.priority}</Badge></div>
          <div><div className="text-xs text-muted-foreground">Due</div><div className="mt-1 font-medium">{task.due}</div></div>
          <div className="col-span-2 flex items-center gap-2">
            {a && <><UserAvatar name={a.name} color={a.avatarColor} size={28}/><div><div className="text-xs text-muted-foreground">Assignee</div><div className="font-medium">{a.name}</div></div></>}
          </div>
        </div>

        <div>
          <div className="mb-2 text-sm font-medium">Description</div>
          <p className="text-sm text-muted-foreground">{task.description || "No description."}</p>
        </div>

        {check.length > 0 && (
          <div>
            <div className="mb-2 text-sm font-medium">Checklist</div>
            <div className="space-y-2">
              {check.map(c => (
                <label key={c.id} className="flex items-center gap-2 text-sm">
                  <Checkbox checked={c.done} onCheckedChange={(v)=>setCheck(check.map(x => x.id===c.id?{...x,done:!!v}:x))}/>
                  <span className={c.done?"line-through text-muted-foreground":""}>{c.text}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {task.comments.length > 0 && (
          <div>
            <div className="mb-2 text-sm font-medium">Activity</div>
            <div className="space-y-3">
              {task.comments.map(c => {
                const author = employees.find(e=>e.id===c.authorId);
                return (
                  <div key={c.id} className="flex gap-2.5">
                    {author && <UserAvatar name={author.name} color={author.avatarColor} size={28}/>}
                    <div className="rounded-lg bg-muted p-2.5 text-sm flex-1">
                      <div className="text-xs font-medium">{author?.name}</div>
                      <div>{c.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
