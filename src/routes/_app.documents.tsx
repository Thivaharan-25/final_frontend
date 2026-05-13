import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { StorageReached } from "@/components/onevo/States";
import { Folder, FileText, Upload, Search, Star, Clock, CheckCircle2, PenLine, Download, Eye, Lock, History } from "lucide-react";

export const Route = createFileRoute("/_app/documents")({ component: DocumentsPage });

const folders = [
  { id: "policies", name: "Company policies", count: 24, icon: Lock },
  { id: "hr", name: "Employee documents", count: 312, icon: FileText },
  { id: "contracts", name: "Contracts & legal", count: 56, icon: PenLine },
  { id: "ws-acme", name: "Workspace · Acme web", count: 89, icon: Folder },
  { id: "ws-mobile", name: "Workspace · Mobile app", count: 47, icon: Folder },
  { id: "shared", name: "Shared with me", count: 18, icon: Star },
];

interface Doc { id: string; name: string; folder: string; type: string; size: string; updated: string; owner: string; status: "Final" | "Draft" | "Pending approval" | "Awaiting signature"; versions: number; }

const docs: Doc[] = [
  { id: "D-001", name: "Employee handbook 2026.pdf", folder: "policies", type: "PDF", size: "2.4 MB", updated: "2 days ago", owner: "Aisha Khan", status: "Final", versions: 7 },
  { id: "D-002", name: "Code of conduct.pdf", folder: "policies", type: "PDF", size: "780 KB", updated: "1 week ago", owner: "Aisha Khan", status: "Final", versions: 3 },
  { id: "D-003", name: "Q2 OKRs — Engineering.docx", folder: "ws-acme", type: "DOCX", size: "120 KB", updated: "Today", owner: "Olivia Smith", status: "Draft", versions: 12 },
  { id: "D-004", name: "Vendor MSA — Stripe.pdf", folder: "contracts", type: "PDF", size: "1.1 MB", updated: "3 days ago", owner: "Legal", status: "Pending approval", versions: 4 },
  { id: "D-005", name: "Offer letter — Aarav Sharma.pdf", folder: "hr", type: "PDF", size: "210 KB", updated: "Yesterday", owner: "HR Bot", status: "Awaiting signature", versions: 1 },
  { id: "D-006", name: "Mobile launch plan.pptx", folder: "ws-mobile", type: "PPTX", size: "5.6 MB", updated: "4 hours ago", owner: "Liam Johnson", status: "Draft", versions: 9 },
  { id: "D-007", name: "Data retention policy.pdf", folder: "policies", type: "PDF", size: "640 KB", updated: "2 weeks ago", owner: "Compliance", status: "Final", versions: 2 },
  { id: "D-008", name: "NDA template — vendors.docx", folder: "contracts", type: "DOCX", size: "82 KB", updated: "1 month ago", owner: "Legal", status: "Final", versions: 5 },
];

const statusColor: Record<Doc["status"], string> = {
  "Final": "bg-primary/15 text-primary",
  "Draft": "bg-muted text-muted-foreground",
  "Pending approval": "bg-warning/15 text-warning",
  "Awaiting signature": "bg-accent/20 text-accent-foreground",
};

function DocumentsPage() {
  const [folder, setFolder] = useState("policies");
  const [selected, setSelected] = useState<Doc | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const filtered = docs.filter(d => d.folder === folder);

  return (
    <div>
      <PageHeader
        title="Documents"
        description="Centralized library for HR, contracts, policies, and workspace files."
        actions={
          <>
            <div className="relative"><Search className="absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" /><Input className="h-8 w-56 pl-7 text-xs" placeholder="Search documents…" /></div>
            <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
              <DialogTrigger asChild><Button size="sm" className="gap-1.5"><Upload className="h-4 w-4" /> Upload</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Upload documents</DialogTitle></DialogHeader>
                <div className="space-y-3 py-2">
                  <div className="grid place-items-center rounded-lg border-2 border-dashed bg-muted/30 px-6 py-10 text-center text-sm text-muted-foreground">
                    <Upload className="mb-2 h-6 w-6" />
                    Drag files here or <span className="ml-1 text-primary underline">browse</span>
                    <div className="mt-1 text-xs">PDF, DOCX, PPTX, XLSX up to 50 MB</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5"><Label>Folder</Label><Input defaultValue="Company policies" /></div>
                    <div className="space-y-1.5"><Label>Visibility</Label><Input defaultValue="Tenant — all employees" /></div>
                  </div>
                  <label className="flex items-center gap-2 text-xs"><input type="checkbox" /> Require acknowledgment from all employees</label>
                  <label className="flex items-center gap-2 text-xs"><input type="checkbox" /> Send for e-signature</label>
                </div>
                <DialogFooter><Button variant="outline" onClick={() => setUploadOpen(false)}>Cancel</Button><Button onClick={() => setUploadOpen(false)}>Upload</Button></DialogFooter>
              </DialogContent>
            </Dialog>
          </>
        }
      />
      <div className="space-y-4 p-6">
        <StorageReached />
        <div className="grid gap-4 md:grid-cols-[260px_1fr]">
          <Card className="p-2">
            <div className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Folders</div>
            {folders.map(f => (
              <button key={f.id} onClick={() => setFolder(f.id)} className={`flex w-full items-center justify-between rounded-md px-2 py-2 text-sm transition ${folder === f.id ? "bg-primary/10 text-primary" : "hover:bg-muted/40"}`}>
                <span className="flex items-center gap-2"><f.icon className="h-4 w-4" />{f.name}</span>
                <span className="text-xs text-muted-foreground">{f.count}</span>
              </button>
            ))}
          </Card>

          <Card className="overflow-hidden">
            <div className="flex items-center justify-between border-b bg-surface px-4 py-3">
              <div className="text-sm font-semibold">{folders.find(f => f.id === folder)?.name}</div>
              <div className="text-xs text-muted-foreground">{filtered.length} files</div>
            </div>
            <div className="divide-y">
              {filtered.length === 0 && (
                <div className="p-10 text-center text-sm text-muted-foreground">No documents yet — upload one to get started.</div>
              )}
              {filtered.map(d => (
                <Sheet key={d.id} onOpenChange={(o) => o && setSelected(d)}>
                  <SheetTrigger asChild>
                    <button className="grid w-full grid-cols-[auto_2fr_1fr_1fr_1fr_auto] items-center gap-4 px-4 py-3 text-left transition hover:bg-muted/30">
                      <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-[10px] font-bold text-primary">{d.type}</div>
                      <div><div className="text-sm font-medium">{d.name}</div><div className="text-xs text-muted-foreground">v{d.versions} · {d.size}</div></div>
                      <div className="text-xs text-muted-foreground">{d.owner}</div>
                      <div className="text-xs text-muted-foreground"><Clock className="mr-1 inline h-3 w-3" />{d.updated}</div>
                      <Badge className={`${statusColor[d.status]} border-0 text-[10px]`}>{d.status}</Badge>
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </SheetTrigger>
                  {selected && (
                    <SheetContent className="w-full overflow-y-auto sm:max-w-2xl">
                      <SheetHeader><SheetTitle className="flex items-start gap-3"><div className="grid h-12 w-12 place-items-center rounded-md bg-primary/10 text-xs font-bold text-primary">{selected.type}</div><div><div>{selected.name}</div><div className="mt-0.5 text-xs font-normal text-muted-foreground">{selected.size} · v{selected.versions} · owned by {selected.owner}</div></div></SheetTitle></SheetHeader>
                      <Tabs defaultValue="preview" className="mt-4">
                        <TabsList className="grid w-full grid-cols-4">
                          <TabsTrigger value="preview">Preview</TabsTrigger>
                          <TabsTrigger value="versions">Versions</TabsTrigger>
                          <TabsTrigger value="approval">Approval</TabsTrigger>
                          <TabsTrigger value="esign">E-sign</TabsTrigger>
                        </TabsList>
                        <TabsContent value="preview" className="mt-3">
                          <div className="grid h-[420px] place-items-center rounded-lg border bg-gradient-to-br from-muted/40 to-muted/10">
                            <div className="text-center">
                              <FileText className="mx-auto h-10 w-10 text-muted-foreground/60" />
                              <div className="mt-2 text-sm font-medium">{selected.name}</div>
                              <div className="text-xs text-muted-foreground">Document preview</div>
                              <div className="mt-3 flex justify-center gap-2"><Button size="sm" variant="outline" className="gap-1.5"><Download className="h-3.5 w-3.5" /> Download</Button><Button size="sm" className="gap-1.5"><Eye className="h-3.5 w-3.5" /> Open full</Button></div>
                            </div>
                          </div>
                        </TabsContent>
                        <TabsContent value="versions" className="mt-3 space-y-2">
                          {Array.from({ length: selected.versions }).map((_, i) => {
                            const v = selected.versions - i;
                            return (
                              <div key={v} className="flex items-center gap-3 rounded-md border bg-surface p-3">
                                <History className="h-4 w-4 text-muted-foreground" />
                                <div className="flex-1"><div className="text-sm font-medium">v{v} {v === selected.versions && <Badge variant="outline" className="ml-1 text-[10px]">Current</Badge>}</div><div className="text-xs text-muted-foreground">{selected.owner} · {i === 0 ? selected.updated : `${i} weeks ago`}</div></div>
                                <Button size="sm" variant="ghost" className="text-xs">Restore</Button>
                              </div>
                            );
                          })}
                        </TabsContent>
                        <TabsContent value="approval" className="mt-3">
                          <Card className="p-4">
                            <div className="mb-3 flex items-center gap-2 text-sm font-semibold">Approval workflow</div>
                            <div className="space-y-2">
                              {[
                                { who: "Aisha Khan (HR)", state: "approved" },
                                { who: "Legal review", state: "approved" },
                                { who: "CFO sign-off", state: "pending" },
                              ].map(s => (
                                <div key={s.who} className="flex items-center justify-between rounded-md border bg-surface p-2.5 text-sm">
                                  <span>{s.who}</span>
                                  {s.state === "approved" ? <Badge className="border-0 bg-primary/15 text-primary text-[10px]"><CheckCircle2 className="mr-1 h-3 w-3" />Approved</Badge> : <Badge variant="outline" className="text-[10px]">Pending</Badge>}
                                </div>
                              ))}
                            </div>
                          </Card>
                        </TabsContent>
                        <TabsContent value="esign" className="mt-3">
                          <Card className="p-6 text-center">
                            <PenLine className="mx-auto mb-2 h-8 w-8 text-primary" />
                            <div className="text-sm font-semibold">E-signature placeholder</div>
                            <p className="mt-1 text-xs text-muted-foreground">Send to signers via DocuSign / built-in e-sign.</p>
                            <Button className="mt-4 gap-1.5"><PenLine className="h-4 w-4" /> Send for signature</Button>
                          </Card>
                        </TabsContent>
                      </Tabs>
                    </SheetContent>
                  )}
                </Sheet>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
