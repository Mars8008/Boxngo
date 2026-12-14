type IconProps = { className?: string };

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function PhoneIcon({ className = "size-[1.125rem]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" strokeWidth="1.8" className={`shrink-0 ${className}`} {...line}>
      <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z" />
    </svg>
  );
}

export function ChevronIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" strokeWidth="2" className={`shrink-0 ${className}`} {...line}>
      <path d="m7.5 4 6 6-6 6" />
    </svg>
  );
}

export function PinIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" strokeWidth="1.6" className={`shrink-0 ${className}`} {...line}>
      <path d="M10 18s6-5.5 6-10a6 6 0 1 0-12 0c0 4.5 6 10 6 10ZM10 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
    </svg>
  );
}

export function HouseIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" strokeWidth="1.6" className={`shrink-0 ${className}`} {...line}>
      <path d="m3 9 7-6 7 6v8H3Z" />
    </svg>
  );
}

export function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 26 26" strokeWidth="1.8" className="size-[1.625rem]" {...line}>
      <path d={open ? "m6 6 14 14M20 6 6 20" : "M3 8h20M3 18h20"} />
    </svg>
  );
}

export function PlayIcon({ className = "size-14" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="32" fill="#fff" />
      <path d="m26 21 18 11-18 11Z" fill="var(--color-brand)" />
    </svg>
  );
}

export function StarIcon({ className = "size-[1.0625rem]" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="m10 1.5 2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7Z" />
    </svg>
  );
}

export function GoogleLogo({ className = "size-[1.875rem]" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export function YelpLogo({ className = "size-[1.875rem]" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="#E00707" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M22.6 3.2c2-.5 3.4.8 3.3 2.9l-.9 15.1c-.2 2.4-2.7 2.8-3.9.9L12.7 9.6c-1-1.7-.5-3.2 1.2-4 2.6-1.2 5.6-2 8.7-2.4Z" />
      <path d="m29.1 20.8 5.1-7.2c1.1-1.5 2.8-1.6 4-.2 1.7 1.9 2.9 4 3.7 6.3.6 1.8-.2 3.2-2 3.7l-8.5 2.2c-2.3.6-3.7-2.7-2.3-4.8Z" />
      <path d="m30.6 28.3 8.5 2.6c1.8.6 2.5 2 1.8 3.7-1 2.3-2.3 4.3-4.2 6-1.3 1.2-3 1-4-.6l-4.6-7.6c-1.3-2.1.1-4.8 2.5-4.1Z" />
      <path d="M25.7 32.6v8.9c0 1.9-1.2 3-3.1 2.7-2.5-.4-4.7-1.2-6.8-2.6-1.5-1-1.8-2.6-.6-4l5.8-6.8c1.6-1.9 4.7-.8 4.7 1.8Z" />
      <path d="m19.6 28.5-8.5 2.7c-1.8.6-3.2-.3-3.4-2.2-.3-2.5 0-4.9.7-7.2.6-1.8 2-2.4 3.7-1.6l8 3.8c2.2 1 1.9 3.8-.5 4.5Z" />
    </svg>
  );
}
