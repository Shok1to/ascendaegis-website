import { Reveal } from "@/components/parallax"

/**
 * The Aegis agent loop: the method both products share.
 * (File name kept from the earlier "Our approach" section.)
 */
const steps = [
  {
    n: "01",
    title: "Watch",
    body: "Agents take in the raw stream as it arrives.",
    sleep: "Overnight sleep study signals",
    soc: "Security alerts and logs",
  },
  {
    n: "02",
    title: "Investigate",
    body: "Agents check quality, gather context and follow leads, step by step.",
    sleep: "Signal quality checks and AASM scoring",
    soc: "Alert spot-checks, case investigation, threat hunts",
  },
  {
    n: "03",
    title: "Draft",
    body: "Generative AI writes up what was found and proposes what to do next.",
    sleep: "Draft sleep report",
    soc: "Draft response plan, detection or report",
  },
  {
    n: "04",
    title: "Approve",
    body: "A qualified person reviews the draft and makes the decision.",
    sleep: "Sleep physician signs off",
    soc: "Analyst approves or rejects each action",
  },
  {
    n: "05",
    title: "Record",
    body: "Every step by agents and people is kept in an audit trail.",
    sleep: "Full record for regulators",
    soc: "Audit log of every agent action",
  },
]

export function Bottleneck() {
  return (
    <section className="relative overflow-hidden border-b border-primary-foreground/10 bg-primary text-primary-foreground">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-signal">The Aegis agent loop</p>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Agents do the first pass. People make the call.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-primary-foreground/85">
            Every Aegis product follows the same five steps. Agentic AI
            carries the work through its steps, and generative AI writes it
            up. No decision is made without a person approving it.
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-primary-foreground/15 bg-primary-foreground/15 lg:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal
              key={s.title}
              as="li"
              delay={i * 100}
              className="flex flex-col bg-primary p-6"
            >
              <span className="font-mono text-xs text-signal">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">
                {s.body}
              </p>
              <div className="mt-auto space-y-3 pt-6">
                <p className="flex items-start gap-2 text-xs leading-relaxed text-primary-foreground/85">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-sleep-soft" />
                  <span>
                    <span className="sr-only">Sleep Tool: </span>
                    {s.sleep}
                  </span>
                </p>
                <p className="flex items-start gap-2 text-xs leading-relaxed text-primary-foreground/85">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-soc" />
                  <span>
                    <span className="sr-only">SOC: </span>
                    {s.soc}
                  </span>
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap gap-5 text-xs text-primary-foreground/70">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sleep-soft" /> Aegis Sleep
            Tool
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-soc" /> Aegis SOC
          </span>
        </div>
      </div>
    </section>
  )
}
