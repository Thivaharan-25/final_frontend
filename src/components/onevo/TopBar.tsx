import { useState } from "react";
import { Bell, Search, Sparkles, Sun, Moon } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { notifications as seedNotifs } from "@/mock/data";
import { AIAssistant } from "@/components/onevo/AIAssistant";
import { Breadcrumbs } from "@/components/onevo/Breadcrumbs";
import { formatDistanceToNow } from "date-fns";

export function TopBar() {
  const [aiOpen, setAiOpen] = useState(false);
  const [notifs, setNotifs] = useState(seedNotifs);
  const [dark, setDark] = useState(false);
  const unread = notifs.filter(n => !n.read).length;

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-surface/80 px-3 backdrop-blur md:px-4">
      <SidebarTrigger className="md:hidden" />
      <Breadcrumbs />
      <div className="relative ml-2 hidden flex-1 max-w-sm md:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search… (⌘K)" className="h-9 pl-9 bg-surface-alt border-transparent" />
      </div>
      <div className="flex-1 md:hidden" />


      <Button variant="ghost" size="icon" onClick={toggleDark} aria-label="Toggle theme">
        {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-4 w-4" />
            {unread > 0 && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-80 p-0">
          <div className="flex items-center justify-between border-b p-3">
            <div className="font-medium text-sm">Notifications</div>
            <Button variant="ghost" size="sm" className="h-7 text-xs"
              onClick={() => setNotifs(notifs.map(n => ({ ...n, read: true })))}>
              Mark all read
            </Button>
          </div>
          <div className="max-h-96 overflow-auto">
            {notifs.map(n => (
              <div key={n.id} className="flex gap-3 border-b p-3 last:border-0 hover:bg-muted/40">
                <div className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? "bg-transparent" : "bg-primary"}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-sm font-medium">{n.title}</div>
                    <Badge variant="outline" className="text-[10px] capitalize">{n.kind}</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">{n.body}</div>
                  <div className="mt-1 text-[11px] text-muted-foreground">
                    {formatDistanceToNow(new Date(n.at), { addSuffix: true })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      <Button onClick={() => setAiOpen(true)} className="h-9 gap-1.5 bg-gradient-to-r from-primary to-secondary text-white hover:opacity-95">
        <Sparkles className="h-4 w-4" />
        <span className="hidden sm:inline">Ask AI</span>
      </Button>

      <AIAssistant open={aiOpen} onOpenChange={setAiOpen} />
    </header>
  );
}
