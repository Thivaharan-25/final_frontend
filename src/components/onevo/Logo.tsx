export function OnevoLogo({ size = 28, withWordmark = true }: { size?: number; withWordmark?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
        <rect width="32" height="32" rx="8" fill="url(#g)" />
        <path d="M10 16a6 6 0 1 1 12 0 6 6 0 0 1-12 0Zm6-3.2a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" fill="white"/>
        <circle cx="23" cy="9" r="2.2" fill="#F5A623"/>
        <defs>
          <linearGradient id="g" x1="0" x2="32" y1="0" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00B78E"/>
            <stop offset="1" stopColor="#004C3F"/>
          </linearGradient>
        </defs>
      </svg>
      {withWordmark && (
        <span className="text-base font-semibold tracking-tight">
          ONEVO<span className="text-primary">.</span>
        </span>
      )}
    </div>
  );
}
