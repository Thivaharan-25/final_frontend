# ONEVO Phase 1 Prototype Plan

Build a frontend-only, interactive enterprise SaaS prototype for ONEVO HR & Work Management. No backend — all data is static/mock held in TypeScript files and React state. TanStack Router for navigation, Tailwind v4 + shadcn for UI, Recharts for charts.

## Design system

Map PRD palette into `src/styles.css` (oklch equivalents) as semantic tokens:
- `--primary` = #00B78E (teal-green), `--primary-dark` = #004C3F
- `--secondary` = #00A3E0, `--accent` = #F5A623
- `--background` #F8FAFC, `--surface` #FFFFFF, `--muted` #F1F5F9
- `--foreground` #0F172A, `--muted-foreground` #64748B, `--border` #CBD5E1
- `--success` #15803D, `--warning` #D97706, `--destructive` #DC2626
- Add gradient + soft shadow tokens for hero cards
- Typography: Inter (UI), tabular nums for tables; consistent radius `0.625rem`
- Both light + dark variants

## Information architecture (routes)

```
/login                     Tenant-branded login (mock auth → sets role in localStorage)
/                          Redirects to role dashboard
/_app/                     App shell (sidebar + topbar + AI drawer + notif center)
  dashboard                Role-aware dashboard (HR / Manager / Employee)
  hr/
    overview               HR dashboard (headcount, turnover, leave, charts)
    employees              Directory (table, filters, search)
    employees/$id          Employee profile (tabs: overview, jobs, leave, docs)
    leave                  Leave requests (my requests + team approvals tabs)
    attendance             Attendance dashboard + heat map
    calendar               Org calendar (holidays, leave, events)
  work/
    overview               Work dashboard (my tasks, project health)
    workspaces             Workspace grid
    workspaces/$id         Workspace home
    projects/$id           Project Kanban (drag-less click-to-move + drawer)
  chat                     Team chat (channels + DMs, mock messages)
  inbox                    Approval inbox (leave, expense, access — approve/reject)
  settings/tenant          Tenant settings (branding, modules, roles)
```

## App shell components

- `AppSidebar` — collapsible, sectioned (HR, Work, Admin), active-state, role-filtered items, tenant logo at top
- `TopBar` — global search, notification bell (popover with feed), AI assistant toggle, role switcher (Employee / Manager / HR Admin / Platform Admin) for demo
- `AIAssistantDrawer` — right-side sheet, suggested prompts ("Summarize my week", "Draft leave request", "Find Jane's manager"), fake streaming responses, message history
- `NotificationCenter` — popover list with read/unread, categorized
- `CommandPalette` (Cmd-K) — quick nav

## Phase 1 screens

1. **Login** — split layout, tenant logo, gradient panel with product pitch, mock SSO buttons; submit routes to `/`.
2. **Role dashboards** — HR sees workforce KPIs + charts (headcount trend, attrition, leave balance, attendance %); Manager sees team tasks + approvals; Employee sees today (clock-in, tasks, announcements, leave balance).
3. **HR dashboard** — KPI cards, headcount-by-department bar chart, gender/location donuts, recent joiners/leavers tables.
4. **Employee directory** — searchable/filterable table (department, location, status), avatar + role, row click → profile, bulk actions UI.
5. **Employee profile** — header card, tabbed sections, edit drawer (mock save toast).
6. **Leave** — "Request Leave" dialog (date range, type, reason), my requests table, approvals tab with approve/reject buttons updating status.
7. **Attendance** — today summary, weekly bar chart, monthly heat map grid, late/early lists.
8. **Calendar** — month view (custom grid) with color-coded events; click event → drawer.
9. **Work dashboard** — my open tasks, due-this-week, project health cards, productivity sparkline.
10. **Workspaces** — card grid (icon, name, members, project count); click → workspace home with project list.
11. **Project Kanban** — columns Backlog/Todo/In Progress/Review/Done; task cards (assignee, priority, tags, due); click → task detail drawer with comments, checklist, activity; "Move status" buttons.
12. **Team chat** — Slack-like layout: channel list + thread view, mocked messages, input box, presence dots, attachments preview.
13. **Approval inbox** — unified list of pending items with approve/reject (state updates locally + toast).
14. **Tenant settings** — branding (logo upload preview, accent color picker writing CSS var live), modules toggles, roles & permissions table, billing summary.

## Mock data

Single `src/mock/` directory with employees (~40), departments, leave requests, attendance records, projects (~6), tasks (~50), workspaces (~4), chat channels/messages, notifications, approvals. Use deterministic seed data so demo is consistent.

## Interactivity

- Role switcher in topbar swaps dashboard + sidebar items (stored in `localStorage` + Zustand-light context)
- Drawers/modals via shadcn `Sheet` and `Dialog`
- All approve/reject, status-move, send-message, request-leave actions update local state + show `sonner` toast
- AI assistant: typed prompt → fake 800ms streamed canned response based on prompt keywords

## Charts

Recharts: line (headcount trend), bar (department headcount, attendance), donut (composition), area (productivity). All themed via CSS vars.

## Responsive

- Sidebar collapses to icon rail < lg, becomes Sheet < md
- Tables → card lists on mobile
- Kanban → horizontal scroll with snap on mobile
- Chat → channel list as Sheet on mobile

## Out of scope (Phase 2+, navigation stubs only)

Monitoring/productivity deep dives, document collaboration editor, platform admin tenant provisioning, subscription/billing flows, advanced analytics, onboarding wizards. Sidebar will show these grayed with "Coming soon" badge so structure is visible.

## Technical notes

- TanStack Router file-based routes under `src/routes/_app/...` with `_app.tsx` layout that renders shell + `<Outlet />`; `/login` and `/` outside the layout
- No real auth — `useSession()` hook reading from `localStorage` with default seeded user
- No Lovable Cloud needed for Phase 1 (purely UX prototype, per user instruction)
- Each route file defines its own `head()` meta
- Recharts + lucide-react (already common); add `recharts` if missing

## Deliverable for this turn

Implement everything above as Phase 1. Subsequent turns can layer Monitoring, Documents, Platform Console, Analytics deep dives, and real backend wiring.
