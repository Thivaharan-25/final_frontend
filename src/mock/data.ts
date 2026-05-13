// Static mock data for ONEVO prototype. Deterministic for consistent demos.

export type Role = "employee" | "manager" | "hr_admin" | "it_admin" | "tenant_owner" | "platform_admin" | "finance_admin";

export interface Employee {
  id: string;
  name: string;
  email: string;
  title: string;
  department: string;
  location: string;
  manager?: string;
  status: "Active" | "On Leave" | "Probation" | "Inactive";
  joined: string; // ISO
  phone: string;
  avatarColor: string;
  employmentType: "Full-time" | "Part-time" | "Contract" | "Intern";
  leaveBalance: number;
}

const colors = [
  "#00B78E", "#00A3E0", "#F5A623", "#7C3AED", "#EC4899",
  "#0EA5E9", "#10B981", "#F97316", "#6366F1", "#14B8A6",
];

const firstNames = ["Aarav","Priya","Liam","Olivia","Noah","Emma","Ravi","Sara","Wei","Mei","Diego","Sofia","Yusuf","Aisha","Jonas","Lena","Hiro","Yuki","Carlos","Ana","Tomas","Eva","Idris","Zara","Kai","Maya","Ben","Lucy","Omar","Nina","Ethan","Mia","Leo","Iris","Nico","Tara","Sami","Anya","Felix","Ada"];
const lastNames = ["Sharma","Patel","Smith","Johnson","Chen","Lin","Garcia","Lopez","Kim","Park","Müller","Schmidt","Rossi","Costa","Tanaka","Saito","Khan","Ahmed","Nguyen","Tran","Silva","Souza","Cohen","Levi","Brown","Davis","Wilson","Taylor","Singh","Kaur","Wang","Liu","Andersen","Berg","Romano","Conti","Eriksson","Larsen","Mendez","Reyes"];
const titles = ["Software Engineer","Senior Engineer","Engineering Manager","Product Manager","Designer","HR Generalist","HR Manager","Recruiter","Finance Analyst","CFO","CTO","CEO","Sales Lead","Account Executive","Customer Success","DevOps Engineer","Data Scientist","Marketing Manager","Content Writer","Office Manager"];
const departments = ["Engineering","Product","Design","HR","Finance","Sales","Marketing","Customer Success","Operations","Legal"];
const locations = ["Bangalore, IN","San Francisco, US","London, UK","Berlin, DE","Singapore, SG","Remote","Sydney, AU","Toronto, CA"];

function seedRand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const rand = seedRand(42);
const pick = <T,>(arr: T[]) => arr[Math.floor(rand() * arr.length)];

export const employees: Employee[] = Array.from({ length: 42 }, (_, i) => {
  const fn = pick(firstNames);
  const ln = pick(lastNames);
  const name = `${fn} ${ln}`;
  const dept = pick(departments);
  const loc = pick(locations);
  const title = pick(titles);
  const joinedYear = 2018 + Math.floor(rand() * 7);
  const joinedMonth = 1 + Math.floor(rand() * 12);
  const joinedDay = 1 + Math.floor(rand() * 28);
  return {
    id: `EMP-${String(1001 + i)}`,
    name,
    email: `${fn.toLowerCase()}.${ln.toLowerCase()}@onevo.work`,
    title,
    department: dept,
    location: loc,
    status: rand() > 0.92 ? "On Leave" : rand() > 0.95 ? "Probation" : "Active",
    joined: `${joinedYear}-${String(joinedMonth).padStart(2,"0")}-${String(joinedDay).padStart(2,"0")}`,
    phone: `+1 555-${String(1000 + Math.floor(rand()*8999)).padStart(4,"0")}`,
    avatarColor: colors[i % colors.length],
    employmentType: rand() > 0.85 ? "Contract" : rand() > 0.95 ? "Intern" : "Full-time",
    leaveBalance: 8 + Math.floor(rand() * 15),
    manager: i > 5 ? `EMP-${String(1001 + Math.floor(rand() * 5))}` : undefined,
  };
});

export const currentUserId = "EMP-1006";
export const currentUser = employees.find(e => e.id === currentUserId)!;

export const departmentsList = departments.map(name => ({
  name,
  headcount: employees.filter(e => e.department === name).length,
}));

export type LeaveStatus = "Pending" | "Approved" | "Rejected";
export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: "Annual" | "Sick" | "Personal" | "Parental";
  from: string;
  to: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  submitted: string;
}

export const leaveRequests: LeaveRequest[] = [
  { id: "LV-001", employeeId: "EMP-1006", type: "Annual", from: "2026-05-18", to: "2026-05-22", days: 5, reason: "Family vacation", status: "Pending", submitted: "2026-05-08" },
  { id: "LV-002", employeeId: "EMP-1012", type: "Sick", from: "2026-05-11", to: "2026-05-12", days: 2, reason: "Flu", status: "Approved", submitted: "2026-05-10" },
  { id: "LV-003", employeeId: "EMP-1018", type: "Personal", from: "2026-05-25", to: "2026-05-25", days: 1, reason: "Medical appointment", status: "Pending", submitted: "2026-05-09" },
  { id: "LV-004", employeeId: "EMP-1006", type: "Sick", from: "2026-04-02", to: "2026-04-03", days: 2, reason: "Migraine", status: "Approved", submitted: "2026-04-01" },
  { id: "LV-005", employeeId: "EMP-1023", type: "Parental", from: "2026-06-01", to: "2026-08-30", days: 90, reason: "Parental leave", status: "Pending", submitted: "2026-05-05" },
  { id: "LV-006", employeeId: "EMP-1031", type: "Annual", from: "2026-05-20", to: "2026-05-23", days: 4, reason: "Personal trip", status: "Pending", submitted: "2026-05-07" },
  { id: "LV-007", employeeId: "EMP-1009", type: "Annual", from: "2026-03-10", to: "2026-03-15", days: 6, reason: "Wedding", status: "Approved", submitted: "2026-02-20" },
  { id: "LV-008", employeeId: "EMP-1041", type: "Sick", from: "2026-05-09", to: "2026-05-09", days: 1, reason: "Doctor", status: "Rejected", submitted: "2026-05-08" },
];

export interface Workspace {
  id: string;
  name: string;
  description: string;
  members: number;
  projects: number;
  color: string;
  icon: string;
}
export const workspaces: Workspace[] = [
  { id: "ws-eng", name: "Engineering", description: "Platform, infra and product engineering", members: 24, projects: 8, color: "#00B78E", icon: "Code2" },
  { id: "ws-product", name: "Product & Design", description: "Roadmap, research and design system", members: 12, projects: 5, color: "#7C3AED", icon: "Compass" },
  { id: "ws-gtm", name: "Go-to-market", description: "Sales, marketing and customer success", members: 18, projects: 6, color: "#F5A623", icon: "Megaphone" },
  { id: "ws-ops", name: "People & Ops", description: "HR, finance and internal operations", members: 9, projects: 4, color: "#00A3E0", icon: "Users" },
];

export type TaskStatus = "Backlog" | "Todo" | "In Progress" | "Review" | "Done";
export type Priority = "Low" | "Medium" | "High" | "Urgent";
export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  assigneeId: string;
  due: string;
  tags: string[];
  projectId: string;
  comments: { id: string; authorId: string; text: string; at: string }[];
  checklist: { id: string; text: string; done: boolean }[];
}

export interface Project {
  id: string;
  name: string;
  workspaceId: string;
  description: string;
  progress: number;
  status: "On track" | "At risk" | "Off track";
  due: string;
}

export const projects: Project[] = [
  { id: "PR-101", workspaceId: "ws-eng", name: "ONEVO 2.0 Platform", description: "Multi-tenant rewrite", progress: 64, status: "On track", due: "2026-09-30" },
  { id: "PR-102", workspaceId: "ws-eng", name: "Mobile Companion App", description: "iOS + Android employee app", progress: 32, status: "At risk", due: "2026-08-15" },
  { id: "PR-103", workspaceId: "ws-product", name: "Q3 Roadmap Planning", description: "Discovery & prioritization", progress: 80, status: "On track", due: "2026-06-01" },
  { id: "PR-104", workspaceId: "ws-gtm", name: "Enterprise Launch", description: "Tier-1 enterprise GTM", progress: 45, status: "On track", due: "2026-07-20" },
  { id: "PR-105", workspaceId: "ws-ops", name: "Annual Performance Cycle", description: "Q2 reviews", progress: 22, status: "At risk", due: "2026-06-30" },
  { id: "PR-106", workspaceId: "ws-eng", name: "AI Assistant Phase 2", description: "Agentic workflows", progress: 18, status: "On track", due: "2026-10-10" },
];

const taskTitles = [
  "Implement tenant provisioning API","Design login screen variants","Refactor permissions service","Write Q3 OKRs",
  "Sales deck refresh","Customer onboarding flow","Migrate legacy data","Add SAML SSO","Performance review template",
  "Mobile push notifications","Audit log dashboard","Integrate AI summarizer","Build approval inbox","Update employee directory filters",
  "Set up monitoring alerts","Quarterly all-hands prep","Vendor contract review","Bug: leave balance miscalc",
  "RBAC matrix doc","Localize French strings","Refactor Kanban dnd","API rate limiting","Stripe billing webhook",
  "Onboarding email sequence","Helpdesk macros","Salesforce sync v2","Refresh design tokens","Accessibility audit",
];

export const tasks: Task[] = taskTitles.map((t, i) => {
  const r = seedRand(100 + i);
  const statuses: TaskStatus[] = ["Backlog","Todo","In Progress","Review","Done"];
  const prios: Priority[] = ["Low","Medium","High","Urgent"];
  const project = projects[Math.floor(r() * projects.length)];
  const assignee = employees[Math.floor(r() * employees.length)];
  return {
    id: `T-${String(2001 + i)}`,
    title: t,
    description: "Detailed scope, acceptance criteria and links go here. " + t + ".",
    status: statuses[Math.floor(r() * statuses.length)],
    priority: prios[Math.floor(r() * prios.length)],
    assigneeId: assignee.id,
    due: `2026-0${5 + Math.floor(r() * 4)}-${String(1 + Math.floor(r()*27)).padStart(2,"0")}`,
    tags: [project.workspaceId === "ws-eng" ? "engineering" : "ops", Math.random() > 0.5 ? "q2" : "q3"],
    projectId: project.id,
    comments: i % 3 === 0 ? [
      { id: "c1", authorId: employees[2].id, text: "Looks good, shipping today.", at: "2026-05-10T10:24:00Z" },
      { id: "c2", authorId: employees[5].id, text: "Can we add unit tests?", at: "2026-05-10T11:02:00Z" },
    ] : [],
    checklist: i % 2 === 0 ? [
      { id: "k1", text: "Spec written", done: true },
      { id: "k2", text: "Implementation", done: false },
      { id: "k3", text: "Tests", done: false },
    ] : [],
  };
});

export interface ChatChannel {
  id: string;
  name: string;
  kind: "channel" | "dm";
  unread: number;
  lastMessage: string;
  members: string[];
}
export const channels: ChatChannel[] = [
  { id: "ch-general", name: "general", kind: "channel", unread: 3, lastMessage: "Welcome new joiners!", members: employees.slice(0, 30).map(e=>e.id) },
  { id: "ch-eng", name: "engineering", kind: "channel", unread: 0, lastMessage: "Deploy queued", members: employees.slice(0, 12).map(e=>e.id) },
  { id: "ch-design", name: "design", kind: "channel", unread: 1, lastMessage: "New mocks in Figma", members: employees.slice(0, 8).map(e=>e.id) },
  { id: "ch-random", name: "random", kind: "channel", unread: 0, lastMessage: "Coffee break ☕", members: employees.slice(0, 25).map(e=>e.id) },
  { id: "dm-priya", name: employees[3].name, kind: "dm", unread: 2, lastMessage: "Can we sync at 3?", members: [currentUserId, employees[3].id] },
  { id: "dm-leo", name: employees[7].name, kind: "dm", unread: 0, lastMessage: "Thanks!", members: [currentUserId, employees[7].id] },
];

export interface ChatMessage { id: string; channelId: string; authorId: string; text: string; at: string; }
export const messages: ChatMessage[] = [
  { id: "m1", channelId: "ch-general", authorId: employees[1].id, text: "Hey team — our Q2 review is on Friday. Slides in the doc!", at: "2026-05-12T09:10:00Z" },
  { id: "m2", channelId: "ch-general", authorId: employees[2].id, text: "🎉 Welcome to our 3 new joiners this week!", at: "2026-05-12T09:14:00Z" },
  { id: "m3", channelId: "ch-general", authorId: employees[5].id, text: "Reminder: timesheets due by EOD.", at: "2026-05-12T10:01:00Z" },
  { id: "m4", channelId: "ch-eng", authorId: employees[4].id, text: "Deploy to staging is green ✅", at: "2026-05-12T08:30:00Z" },
  { id: "m5", channelId: "ch-eng", authorId: employees[6].id, text: "On-call rotation updated for next week.", at: "2026-05-12T08:42:00Z" },
  { id: "m6", channelId: "ch-design", authorId: employees[3].id, text: "Pushed v2 of the dashboard mocks.", at: "2026-05-12T07:55:00Z" },
  { id: "m7", channelId: "dm-priya", authorId: employees[3].id, text: "Can we sync at 3?", at: "2026-05-12T11:00:00Z" },
];

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  at: string;
  read: boolean;
  kind: "leave" | "task" | "mention" | "system";
}
export const notifications: NotificationItem[] = [
  { id: "n1", title: "Leave request pending", body: "Aisha Khan requested 4 days off", at: "2026-05-12T08:00:00Z", read: false, kind: "leave" },
  { id: "n2", title: "Mentioned in #engineering", body: "Wei Lin: @you can you review the PR?", at: "2026-05-12T09:30:00Z", read: false, kind: "mention" },
  { id: "n3", title: "Task assigned", body: "T-2014: Update employee directory filters", at: "2026-05-12T07:10:00Z", read: false, kind: "task" },
  { id: "n4", title: "Performance cycle opens Monday", body: "Manager reviews due May 30", at: "2026-05-11T16:00:00Z", read: true, kind: "system" },
];

export interface ApprovalItem {
  id: string;
  kind: "Leave" | "Expense" | "Access" | "Equipment";
  title: string;
  requesterId: string;
  amount?: string;
  at: string;
  status: "Pending" | "Approved" | "Rejected";
  detail: string;
}
export const approvals: ApprovalItem[] = [
  { id: "AP-01", kind: "Leave", title: "Annual leave — 5 days", requesterId: "EMP-1031", at: "2026-05-08", status: "Pending", detail: "May 20-23" },
  { id: "AP-02", kind: "Expense", title: "Conference travel", requesterId: "EMP-1012", amount: "$1,240", at: "2026-05-09", status: "Pending", detail: "ProductCon SF" },
  { id: "AP-03", kind: "Access", title: "Production DB read access", requesterId: "EMP-1018", at: "2026-05-10", status: "Pending", detail: "Time-bound 14 days" },
  { id: "AP-04", kind: "Equipment", title: "MacBook Pro 16\"", requesterId: "EMP-1023", amount: "$3,200", at: "2026-05-10", status: "Pending", detail: "Replacement" },
  { id: "AP-05", kind: "Expense", title: "Team dinner", requesterId: "EMP-1009", amount: "$420", at: "2026-05-07", status: "Approved", detail: "Q1 closeout" },
];

export const headcountTrend = [
  { month: "Nov", value: 36 },{ month: "Dec", value: 37 },{ month: "Jan", value: 39 },
  { month: "Feb", value: 40 },{ month: "Mar", value: 41 },{ month: "Apr", value: 41 },{ month: "May", value: 42 },
];
export const attendanceWeek = [
  { day: "Mon", present: 38, absent: 4 },{ day: "Tue", present: 40, absent: 2 },
  { day: "Wed", present: 39, absent: 3 },{ day: "Thu", present: 41, absent: 1 },
  { day: "Fri", present: 36, absent: 6 },
];
export const productivityWeek = [
  { day: "Mon", focus: 5.2 },{ day: "Tue", focus: 6.4 },{ day: "Wed", focus: 5.8 },
  { day: "Thu", focus: 6.9 },{ day: "Fri", focus: 4.7 },
];

export interface CalendarEvent {
  id: string; title: string; date: string; type: "Holiday" | "Leave" | "Meeting" | "Birthday";
}
export const calendarEvents: CalendarEvent[] = [
  { id: "e1", title: "Company Off-site", date: "2026-05-15", type: "Meeting" },
  { id: "e2", title: "Memorial Day", date: "2026-05-25", type: "Holiday" },
  { id: "e3", title: "Priya's Leave", date: "2026-05-18", type: "Leave" },
  { id: "e4", title: "Aarav's Birthday", date: "2026-05-14", type: "Birthday" },
  { id: "e5", title: "Town Hall", date: "2026-05-20", type: "Meeting" },
  { id: "e6", title: "Sara's Leave", date: "2026-05-22", type: "Leave" },
  { id: "e7", title: "Quarterly Review", date: "2026-05-28", type: "Meeting" },
];

export const tenant = {
  name: "Acme Corp",
  shortName: "Acme",
  primary: "#00B78E",
  accent: "#F5A623",
  domain: "acme.onevo.work",
  modules: {
    hr: true, work: true, chat: true, monitoring: false, documents: false, ai: true,
  },
};
