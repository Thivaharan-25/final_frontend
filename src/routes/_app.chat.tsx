import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { UserAvatar } from "@/components/onevo/Avatar";
import { channels, messages as seedMessages, employees, currentUserId } from "@/mock/data";
import { Hash, Send, Search, Plus } from "lucide-react";

export const Route = createFileRoute("/_app/chat")({
  head: () => ({ meta: [{ title: "Team chat — ONEVO" }] }),
  component: ChatPage,
});

function ChatPage() {
  const [activeId, setActiveId] = useState(channels[0].id);
  const [msgs, setMsgs] = useState(seedMessages);
  const [input, setInput] = useState("");
  const active = channels.find(c => c.id === activeId)!;
  const visible = useMemo(() => msgs.filter(m => m.channelId === activeId), [msgs, activeId]);

  const send = () => {
    if (!input.trim()) return;
    setMsgs([...msgs, { id: `m-${Date.now()}`, channelId: activeId, authorId: currentUserId, text: input, at: new Date().toISOString() }]);
    setInput("");
  };

  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      <aside className="hidden w-64 shrink-0 border-r bg-surface md:flex md:flex-col">
        <div className="border-b p-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search…" className="h-9 pl-8 bg-surface-alt border-transparent" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-2">
            <div className="mb-1 flex items-center justify-between px-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Channels <Plus className="h-3 w-3 cursor-pointer"/>
            </div>
            {channels.filter(c=>c.kind==="channel").map(c => (
              <button key={c.id} onClick={()=>setActiveId(c.id)}
                className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-muted/60 ${activeId===c.id?"bg-muted font-medium":""}`}>
                <span className="flex items-center gap-1.5"><Hash className="h-3.5 w-3.5"/>{c.name}</span>
                {c.unread > 0 && <Badge className="h-5 bg-primary text-primary-foreground border-0 text-[10px]">{c.unread}</Badge>}
              </button>
            ))}
            <div className="mb-1 mt-4 flex items-center justify-between px-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Direct messages <Plus className="h-3 w-3 cursor-pointer"/>
            </div>
            {channels.filter(c=>c.kind==="dm").map(c => {
              const other = employees.find(e => c.members.includes(e.id) && e.id !== currentUserId);
              return (
                <button key={c.id} onClick={()=>setActiveId(c.id)}
                  className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-muted/60 ${activeId===c.id?"bg-muted font-medium":""}`}>
                  <span className="flex items-center gap-2">
                    <span className="relative">
                      {other && <UserAvatar name={other.name} color={other.avatarColor} size={20}/>}
                      <span className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full bg-success ring-2 ring-surface"/>
                    </span>
                    {c.name}
                  </span>
                  {c.unread > 0 && <Badge className="h-5 bg-primary text-primary-foreground border-0 text-[10px]">{c.unread}</Badge>}
                </button>
              );
            })}
          </div>
        </ScrollArea>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b px-4 py-3">
          <div>
            <div className="flex items-center gap-1.5 font-semibold">
              {active.kind === "channel" && <Hash className="h-4 w-4 text-muted-foreground"/>}
              {active.name}
            </div>
            <div className="text-xs text-muted-foreground">{active.members.length} members</div>
          </div>
          <Button variant="outline" size="sm">Details</Button>
        </header>

        <ScrollArea className="flex-1 px-4 py-4">
          <div className="space-y-4">
            {visible.map(m => {
              const author = employees.find(e => e.id === m.authorId);
              return (
                <div key={m.id} className="flex gap-3">
                  {author && <UserAvatar name={author.name} color={author.avatarColor} size={36}/>}
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold">{author?.name}</span>
                      <span className="text-xs text-muted-foreground">{new Date(m.at).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</span>
                    </div>
                    <div className="text-sm">{m.text}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>

        <form onSubmit={e=>{e.preventDefault();send();}} className="flex gap-2 border-t bg-surface p-3">
          <Input value={input} onChange={e=>setInput(e.target.value)} placeholder={`Message ${active.kind==="channel"?"#":""}${active.name}`} className="h-10"/>
          <Button type="submit" size="icon" className="h-10 w-10"><Send className="h-4 w-4"/></Button>
        </form>
      </section>
    </div>
  );
}
