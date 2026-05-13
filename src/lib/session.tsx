import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Role } from "@/mock/data";
import { currentUser } from "@/mock/data";

interface Session {
  role: Role;
  setRole: (r: Role) => void;
  user: typeof currentUser;
  signedIn: boolean;
  signIn: () => void;
  signOut: () => void;
}

const Ctx = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>("hr_admin");
  const [signedIn, setSignedIn] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const r = localStorage.getItem("onevo:role") as Role | null;
    const s = localStorage.getItem("onevo:signedIn");
    if (r) setRoleState(r);
    if (s !== null) setSignedIn(s === "true");
  }, []);

  const setRole = (r: Role) => {
    setRoleState(r);
    if (typeof window !== "undefined") localStorage.setItem("onevo:role", r);
  };

  return (
    <Ctx.Provider value={{
      role, setRole, user: currentUser, signedIn,
      signIn: () => { setSignedIn(true); localStorage.setItem("onevo:signedIn", "true"); },
      signOut: () => { setSignedIn(false); localStorage.setItem("onevo:signedIn", "false"); },
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useSession() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSession must be used inside SessionProvider");
  return ctx;
}
