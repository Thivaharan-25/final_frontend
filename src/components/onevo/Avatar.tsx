import { cn } from "@/lib/utils";

export function UserAvatar({
  name, color = "#00B78E", size = 32, className,
}: { name: string; color?: string; size?: number; className?: string }) {
  const initials = name.split(" ").map(p => p[0]).slice(0, 2).join("").toUpperCase();
  return (
    <div
      className={cn("inline-flex items-center justify-center rounded-full font-medium text-white shrink-0", className)}
      style={{ width: size, height: size, background: color, fontSize: size * 0.4 }}
      aria-label={name}
    >
      {initials}
    </div>
  );
}
