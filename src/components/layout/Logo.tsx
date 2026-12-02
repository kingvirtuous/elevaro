import Link from "next/link";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function Logo({ className = "", showTagline = false }: LogoProps) {
  return (
    <Link href="#home" className={`inline-flex flex-col ${className}`.trim()} aria-label="ELEVARO home">
      <span className="text-xl font-semibold tracking-[0.28em] text-charcoal sm:text-2xl">
        ELEVARO
      </span>
      {showTagline ? (
        <span className="mt-0.5 text-[11px] tracking-[0.2em] text-muted uppercase">
          Technology, Elevated.
        </span>
      ) : null}
    </Link>
  );
}
