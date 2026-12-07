import { useId } from "react"
import { cn } from "@/lib/utils"

/**
 * The Aegis mark: a shield, open at the top, with three rising arrows.
 * The arrows stand for the agents working inside the shield.
 * Drawn as vector so it stays sharp at any size and takes the text colour.
 */
export function AegisMark({ className }: { className?: string }) {
  const gid = `aegis-arrow-${useId().replace(/:/g, "")}`
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("h-9 w-9", className)}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="currentColor" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      {/* Shield halves */}
      <path
        d="M28.5 6.5Q19 13.5 9 17.5V26Q9 44 26 57.5"
        stroke="currentColor"
        strokeWidth="3.6"
      />
      <path
        d="M35.5 6.5Q45 13.5 55 17.5V26Q55 44 38 57.5"
        stroke="currentColor"
        strokeWidth="3.6"
      />
      {/* Three agents rising */}
      <g fill={`url(#${gid})`}>
        <path d="M30.3 24h-4.3L32 12l6 12h-4.3v36l-1.7 1-1.7-1z" />
        <path d="M25.3 29.5v23.5l2.9 1.8V27l-6 5.2z" />
        <path d="M38.7 29.5v23.5l-2.9 1.8V27l6 5.2z" />
      </g>
    </svg>
  )
}

export function ShieldLogo({
  className,
  tone = "ink",
}: {
  className?: string
  tone?: "ink" | "light"
}) {
  return (
    <span
      className={cn(
        "flex items-center gap-2.5",
        tone === "ink" ? "text-primary" : "text-primary-foreground",
        className,
      )}
    >
      <AegisMark />
      <span className="flex flex-col leading-none">
        <span className="text-[1.05rem] font-semibold tracking-[0.32em]">
          AEGIS
        </span>
        <span
          className={cn(
            "mt-1 font-mono text-[0.58rem] uppercase tracking-[0.2em]",
            tone === "ink" ? "text-muted-foreground" : "text-primary-foreground/60",
          )}
        >
          Agentic AI
        </span>
      </span>
      <span className="sr-only">Ascend Aegis</span>
    </span>
  )
}
