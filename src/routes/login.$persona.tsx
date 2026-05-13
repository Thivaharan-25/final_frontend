import { createFileRoute, Link, Navigate, useNavigate, useParams } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { OnevoLogo } from "@/components/onevo/Logo";
import { useSession } from "@/lib/session";
import { tenant } from "@/mock/data";
import { personas, personaBySlug } from "@/lib/personas";
import { Sparkles, Building2, ShieldCheck, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/login/$persona")({
  head: ({ params }) => {
    const p = personaBySlug(params.persona);
    return { meta: [{ title: p ? `${p.badge} — Sign in · ONEVO` : "Sign in · ONEVO" }] };
  },
  component: PersonaLoginPage,
});

function PersonaLoginPage() {
  const { persona: slug } = useParams({ from: "/login/$persona" });
  const persona = personaBySlug(slug);
  const { signIn, setRole } = useSession();
  const navigate = useNavigate();

  if (!persona) return <Navigate to="/login/hr-admin" replace />;

  const [email, setEmail] = useState(persona.email);
  const [password, setPassword] = useState(persona.password);

  useEffect(() => {
    setEmail(persona.email);
    setPassword(persona.password);
  }, [persona.slug]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setRole(persona.role);
    signIn();
    navigate({ to: persona.redirect });
  };

  const isPlatform = persona.scope === "platform";

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* LEFT — Brand panel */}
      <div className={`relative hidden overflow-hidden p-10 text-white lg:flex lg:flex-col lg:justify-between ${isPlatform ? "bg-[#0B1220]" : "bg-[var(--gradient-hero)]"}`}>
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 0, transparent 40%), radial-gradient(circle at 80% 60%, #00B78E 0, transparent 50%)" }} />
        <div className="relative flex items-center gap-3">
          <OnevoLogo size={36} />
          {isPlatform && (
            <div className="ml-2 flex flex-col leading-tight">
              <span className="text-xs font-semibold tracking-wide">PLATFORM</span>
              <span className="text-[10px] uppercase tracking-wider text-white/50">Developer Console</span>
            </div>
          )}
        </div>
        <div className="relative max-w-md">
          {isPlatform ? (
            <>
              <Badge variant="outline" className="mb-3 border-warning/40 bg-warning/10 text-warning">Internal · staff only</Badge>
              <h2 className="text-3xl font-semibold leading-tight">ONEVO Platform Console</h2>
              <p className="mt-3 text-white/70">
                Manage all tenants, provisioning, system health, billing and platform-wide audit logs.
                This console is not visible to tenants.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { i: Building2, t: "Tenants", d: "Multi-tenant lifecycle" },
                  { i: ShieldCheck, t: "Security", d: "Platform audit + RBAC" },
                  { i: Sparkles, t: "AI gateway", d: "Token & cost controls" },
                  { i: ShieldCheck, t: "SLA", d: "Uptime & incident health" },
                ].map(f => (
                  <div key={f.t} className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                    <f.i className="mb-2 h-5 w-5 text-[#7CE5C9]" />
                    <div className="text-sm font-medium">{f.t}</div>
                    <div className="mt-0.5 text-xs text-white/60">{f.d}</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7CE5C9]" />
                Tenant · {tenant.name}
              </div>
              <h2 className="text-3xl font-semibold leading-tight">{persona.heading.replace("Sign in to ", "")}</h2>
              <p className="mt-3 text-white/70">{persona.subheading}</p>
              <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-white/10 text-sm font-semibold">A</div>
                  <div>
                    <div className="text-sm font-medium">{tenant.name}</div>
                    <div className="text-xs text-white/60">acme.onevo.com</div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] text-white/60">
                  <div className="rounded-md bg-white/5 p-2"><div className="text-sm text-white">42</div>employees</div>
                  <div className="rounded-md bg-white/5 p-2"><div className="text-sm text-white">5/7</div>modules</div>
                  <div className="rounded-md bg-white/5 p-2"><div className="text-sm text-white">Business</div>plan</div>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="relative text-xs text-white/50">© 2026 ONEVO Inc.</div>
      </div>

      {/* RIGHT — Form */}
      <div className="flex items-center justify-center bg-surface p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-8 flex justify-center"><OnevoLogo size={32} /></div>

          <div className="mb-8">
            <div className="mb-3 flex items-center gap-2">
              <Badge variant="outline" className={isPlatform ? "border-warning/40 bg-warning/10 text-warning" : "border-primary/30 bg-primary/10 text-primary"}>
                {persona.badge}
              </Badge>
              {!isPlatform && (
                <span className="text-xs text-muted-foreground">acme.onevo.com</span>
              )}
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">{persona.heading}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{persona.subheading}</p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <Label htmlFor="email">Work email</Label>
              <Input id="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1.5 h-10" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a className="text-xs text-primary hover:underline" href="#">Forgot?</a>
              </div>
              <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1.5 h-10" />
            </div>
            <Button type="submit" className="h-10 w-full">Sign in as {persona.badge}</Button>

            <div className="relative my-4 text-center text-xs text-muted-foreground">
              <span className="relative z-10 bg-surface px-2">demo credentials pre-filled</span>
              <span className="absolute left-0 right-0 top-1/2 -z-0 border-t" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button type="button" variant="outline" className="h-10" disabled={isPlatform}>Google SSO</Button>
              <Button type="button" variant="outline" className="h-10" disabled={isPlatform}>Microsoft</Button>
            </div>
          </form>

          <details className="mt-8 rounded-md border bg-muted/30 p-3">
            <summary className="cursor-pointer text-xs font-medium text-muted-foreground">Demo Tools — switch persona</summary>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {personas.map(p => (
                <Link key={p.slug} to="/login/$persona" params={{ persona: p.slug }}
                  className={`rounded-md border px-2 py-1.5 text-[11px] transition ${p.slug === persona.slug ? "border-primary bg-primary/10 text-primary" : "hover:bg-muted"}`}>
                  {p.badge}
                </Link>
              ))}
            </div>
          </details>

          <Link to="/login/hr-admin" className="mt-4 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3 w-3" /> Back to default sign-in
          </Link>
        </div>
      </div>
    </div>
  );
}
