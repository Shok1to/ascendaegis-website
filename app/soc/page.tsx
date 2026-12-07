import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BellRing,
  ClipboardCheck,
  FileText,
  Radar,
  ScanSearch,
  ScrollText,
  ShieldCheck,
  Siren,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Reveal } from "@/components/parallax"

export const metadata: Metadata = {
  title: "Aegis SOC | Agentic security operations | Ascend Aegis",
  description:
    "Aegis SOC is an agentic security operations centre. AI agents triage alerts, investigate cases, run threat hunts and draft detections and responses. An analyst approves every action.",
}

const MAIL =
  "mailto:info@aaegis-ai.com?subject=Aegis%20SOC%20design%20partner"

const agents = [
  {
    icon: BellRing,
    title: "Alert triage",
    body: "Agents spot-check incoming alerts, add context and separate the noise from the alerts that need a case.",
  },
  {
    icon: ScanSearch,
    title: "Case investigation",
    body: "For each case, an agent gathers evidence, follows leads step by step and writes up what it found, with notes analysts can add to.",
  },
  {
    icon: Siren,
    title: "Response planning",
    body: "Agents propose response actions, such as containment steps or escalation. Each action waits in an approval queue.",
  },
  {
    icon: Radar,
    title: "Threat hunting",
    body: "Analysts start a hunt from a hypothesis. Agents search across the data and return what matches, with the reasoning shown.",
  },
  {
    icon: ShieldCheck,
    title: "Detection engineering",
    body: "Agents draft new detection rules from what investigations and hunts turn up, ready for an engineer to review.",
  },
  {
    icon: FileText,
    title: "Reporting",
    body: "Agents draft incident and period reports. A lead reviews and approves them before they are shared.",
  },
]

const guardrails = [
  {
    icon: ClipboardCheck,
    title: "Approval before action",
    body: "No response action runs until an analyst approves it. Analysts can approve, reject or escalate.",
  },
  {
    icon: ScrollText,
    title: "Everything on the record",
    body: "Every agent step, note, approval and decision is written to an audit log you can review.",
  },
  {
    icon: ScanSearch,
    title: "Reasoning you can check",
    body: "Agents show the evidence and steps behind each finding, so analysts can check the work instead of trusting it.",
  },
]

const flow = [
  "Alert",
  "Spot-check",
  "Case",
  "Investigate",
  "Propose response",
  "Analyst approves",
  "Audit log",
]

const faqs = [
  {
    q: "What is an agentic SOC?",
    a: "A security operations centre (SOC) where AI agents carry out the repetitive steps of security work: triaging alerts, gathering evidence, investigating cases and drafting responses. Analysts direct the work and make the decisions.",
  },
  {
    q: "Does Aegis SOC take actions on its own?",
    a: "No. Agents can investigate and propose actions, but a response action only runs after an analyst approves it. Every step is recorded in the audit log.",
  },
  {
    q: "Is Aegis SOC available?",
    a: "Aegis SOC is running in our lab environment. We are looking for a small number of security teams to work with us as design partners.",
  },
  {
    q: "How does it relate to the Aegis Sleep Tool?",
    a: "Both products use the same Aegis agent loop: watch, investigate, draft, approve, record. The Sleep Tool watches a night of sleep. Aegis SOC watches a network.",
  },
]

export default function SocPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-primary text-primary-foreground">
          <div className="bg-grid absolute inset-0" aria-hidden="true" />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.7_0.16_62/0.28),transparent_55%)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <Reveal className="max-w-3xl">
              <p className="eyebrow text-soc">
                Product 02 &middot; Aegis SOC
              </p>
              <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                An agentic SOC that never stops watching.
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-primary-foreground/85">
                Aegis SOC agents triage alerts, investigate cases, hunt for
                threats and draft the response, around the clock. Your
                analysts approve every action, and every step is on the
                record.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="bg-soc text-primary hover:bg-soc/90"
                  render={<Link href={MAIL} />}
                >
                  Become a design partner
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  render={<Link href="#how-it-works" />}
                >
                  How it works
                </Button>
              </div>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-soc/40 px-3 py-1 text-xs text-soc-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-soc" />
                Running in the Aegis lab &middot; design partners wanted
              </p>
            </Reveal>

            {/* Flow strip */}
            <Reveal delay={200} className="mt-16">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-xs">
                {flow.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span
                      className={
                        step === "Analyst approves"
                          ? "rounded-md border border-soc bg-soc/15 px-3 py-1.5 text-soc-soft"
                          : "rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-1.5 text-primary-foreground/85"
                      }
                    >
                      {step}
                    </span>
                    {i < flow.length - 1 && (
                      <span className="text-primary-foreground/40" aria-hidden="true">
                        &rarr;
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* Agents */}
        <section
          id="how-it-works"
          className="scroll-mt-16 border-b border-border bg-background"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-accent">What the agents do</p>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                The repetitive work of a SOC, done by agents
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
                Security teams get more alerts than they can read. Aegis SOC
                gives each part of the work to an agent, so analysts spend
                their time on decisions instead of first-pass triage.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {agents.map((a, i) => (
                <Reveal key={a.title} delay={i * 80} className="bg-card p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-soc/15 text-[oklch(0.5_0.14_55)]">
                    <a.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {a.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {a.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Guardrails */}
        <section className="border-b border-primary-foreground/10 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-signal">Human in command</p>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Agents propose. Analysts decide.
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-primary-foreground/85">
                An agent that can act on a network has to be held to account.
                Aegis SOC is built around three guardrails.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {guardrails.map((g, i) => (
                <Reveal
                  key={g.title}
                  delay={i * 120}
                  className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 p-7"
                >
                  <g.icon className="h-6 w-6 text-soc" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-semibold">{g.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
                    {g.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-b border-border bg-background">
          <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <Reveal>
              <p className="eyebrow text-accent">Questions</p>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                About Aegis SOC
              </h2>
            </Reveal>
            <div className="mt-10 space-y-4">
              {faqs.map((item, i) => (
                <Reveal key={item.q} delay={i * 80}>
                  <details className="group rounded-xl border border-border bg-card p-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-foreground marker:content-none">
                      {item.q}
                      <span className="shrink-0 text-muted-foreground transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-20 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Work with us on Aegis SOC
              </h2>
              <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
                We are looking for security teams to try Aegis SOC on real
                alert volume and help shape it.
              </p>
            </div>
            <Button
              size="lg"
              className="bg-soc text-primary hover:bg-soc/90"
              render={<Link href={MAIL} />}
            >
              Email info@aaegis-ai.com
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
