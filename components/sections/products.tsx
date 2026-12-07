import Link from "next/link"
import { ArrowRight, Moon, ShieldCheck } from "lucide-react"
import { Reveal } from "@/components/parallax"
import { cn } from "@/lib/utils"

const products = [
  {
    number: "01",
    name: "Aegis Sleep Tool",
    icon: Moon,
    status: "In clinical validation",
    watch: "Watches a night of sleep",
    body: "Agents check an overnight sleep study for quality problems, score it in 30-second segments following AASM rules, and prepare a draft report. A sleep physician reviews it and signs off.",
    points: [
      "Validation with Canadian sleep clinics",
      "Health Canada MDEL in progress",
      "Draft report, physician sign-off",
    ],
    href: "/sleep-tool",
    cta: "Explore the Sleep Tool",
    tone: {
      bar: "bg-sleep",
      icon: "bg-sleep/10 text-sleep",
      chip: "border-sleep/30 text-sleep",
      link: "text-sleep",
    },
  },
  {
    number: "02",
    name: "Aegis SOC",
    icon: ShieldCheck,
    status: "Running in our lab",
    watch: "Watches your network",
    body: "An agentic security operations centre. Agents triage alerts, investigate cases, run threat hunts and draft detections and response plans. An analyst approves every action before it happens.",
    points: [
      "Investigation and response agents",
      "Approval gate on every action",
      "Full audit trail of agent work",
    ],
    href: "/soc",
    cta: "Explore Aegis SOC",
    tone: {
      bar: "bg-soc",
      icon: "bg-soc/15 text-[oklch(0.5_0.14_55)]",
      chip: "border-soc/40 text-[oklch(0.5_0.14_55)]",
      link: "text-[oklch(0.5_0.14_55)]",
    },
  },
]

export function Products() {
  return (
    <section
      id="products"
      className="scroll-mt-16 border-b border-border bg-background"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-accent">Products</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Two products, one way of working
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Both products keep watch over something that runs all night and
            is too large for people to read in full. The agents do that
            reading. People make the decisions.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {products.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 120}
              className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-8"
            >
              <span
                className={cn("absolute inset-x-0 top-0 h-1", p.tone.bar)}
                aria-hidden="true"
              />
              <div className="flex items-start justify-between gap-4">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-lg",
                    p.tone.icon,
                  )}
                >
                  <p.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="font-mono text-sm text-muted-foreground">
                  Product {p.number}
                </span>
              </div>
              <p className="mt-6 font-mono text-xs uppercase tracking-wide text-muted-foreground">
                {p.watch}
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                {p.name}
              </h3>
              <span
                className={cn(
                  "mt-3 inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
                  p.tone.chip,
                )}
              >
                {p.status}
              </span>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
              <ul className="mt-5 space-y-2">
                {p.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-sm text-foreground/85"
                  >
                    <span
                      className={cn(
                        "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                        p.tone.bar,
                      )}
                    />
                    {pt}
                  </li>
                ))}
              </ul>
              <Link
                href={p.href}
                className={cn(
                  "mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium underline-offset-4 hover:underline",
                  p.tone.link,
                )}
              >
                {p.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
