import type { Role } from "@/mock/data";

export interface Persona {
  slug: string;
  role: Role;
  email: string;
  password: string;
  redirect: string;
  heading: string;
  subheading: string;
  badge: string;
  scope: "platform" | "tenant";
}

export const personas: Persona[] = [
  {
    slug: "platform-admin",
    role: "platform_admin",
    email: "platform@onevo.com",
    password: "demo123",
    redirect: "/admin/dashboard",
    heading: "Sign in to ONEVO Platform Console",
    subheading: "Internal staff access to tenants, provisioning and system health.",
    badge: "Platform Admin",
    scope: "platform",
  },
  {
    slug: "tenant-owner",
    role: "tenant_owner",
    email: "owner@acme.com",
    password: "demo123",
    redirect: "/dashboard/owner",
    heading: "Sign in to ACME Owner Portal",
    subheading: "Tenant-wide controls, billing, plan and module entitlements.",
    badge: "Tenant Owner",
    scope: "tenant",
  },
  {
    slug: "hr-admin",
    role: "hr_admin",
    email: "hr@acme.com",
    password: "demo123",
    redirect: "/dashboard/hr",
    heading: "Sign in to ACME HR Workspace",
    subheading: "People operations, hiring, leave and performance.",
    badge: "HR Admin",
    scope: "tenant",
  },
  {
    slug: "manager",
    role: "manager",
    email: "manager@acme.com",
    password: "demo123",
    redirect: "/dashboard/manager",
    heading: "Sign in to ACME Manager Workspace",
    subheading: "Your team, approvals, projects and productivity.",
    badge: "Manager",
    scope: "tenant",
  },
  {
    slug: "employee",
    role: "employee",
    email: "employee@acme.com",
    password: "demo123",
    redirect: "/dashboard/employee",
    heading: "Sign in to ACME Employee Portal",
    subheading: "Your tasks, leave, schedule and team chat.",
    badge: "Employee",
    scope: "tenant",
  },
  {
    slug: "it-admin",
    role: "it_admin",
    email: "it@acme.com",
    password: "demo123",
    redirect: "/dashboard/it",
    heading: "Sign in to ACME Security & IT Console",
    subheading: "Devices, integrations, monitoring agents and security alerts.",
    badge: "IT Admin",
    scope: "tenant",
  },
  {
    slug: "finance-admin",
    role: "finance_admin",
    email: "finance@acme.com",
    password: "demo123",
    redirect: "/dashboard/finance",
    heading: "Sign in to ACME Billing Console",
    subheading: "Subscription, invoices, usage and billing reports.",
    badge: "Finance Admin",
    scope: "tenant",
  },
];

export const personaBySlug = (slug: string) => personas.find(p => p.slug === slug);
export const personaByRole = (role: Role) => personas.find(p => p.role === role)!;
