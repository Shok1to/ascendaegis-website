import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ParallaxLayer, Reveal } from "@/components/parallax"
import { AegisMark } from "@/components/shield-logo"

const facts = [
  { label: "Company", value: "Ascend Aegis Corporation, Toronto" },
  { label: "Focus", value: "Agentic AI for high-stakes work" },
  {
    label: "Product 01",
    value: "Aegis Sleep Tool · in clinical validation",
    dot: "bg-sleep-soft",
  },
  {
    label: "Product 02",
    value: "Aegis SOC · running in our lab",
    dot: "bg-soc",
  },
  { label: "Principle", value: "A person approves every decision" },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <ParallaxLayer
        speed={-0.25}
        className="absolute inset-x-0 -inset-y-[20%]"
      >
        <div className="bg-grid h-full w-full" aria-hidden="true" />
      </ParallaxLayer>
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.56_0.15_245/0.35),transparent_55%)]"
        aria-hidden="true"
      />
      <AegisMark className="pointer-events-none absolute -right-24 -bottom-24 h-[28rem] w-[28rem] text-primary-foreground opacity-[0.07] lg:right-10" />

      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_340px]">
          <Reveal>
            <p className="eyebrow text-signal">
              Ascend Aegis &middot; Agentic AI &middot; Toronto
            </p>
            <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Purpose-built AI.
              <br />
              Powerful possibilities.
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/85">
              Our AI agents handle complex analysis, surface critical
              insights and support human experts across high-stakes
              environments &mdash; from healthcare diagnostics to
              cybersecurity operations.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="bg-background text-foreground hover:bg-background/90"
                render={<Link href="/#products" />}
              >
                See our products
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                render={<Link href="/#contact" />}
              >
                Talk to us
              </Button>
            </div>
          </Reveal>

          <Reveal
            delay={150}
            as="dl"
            className="grid gap-5 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-7 backdrop-blur-sm"
          >
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs uppercase tracking-wide text-primary-foreground/60">
                  {fact.label}
                </dt>
                <dd className="mt-1 flex items-center gap-2 text-sm font-medium text-primary-foreground">
                  {fact.dot && (
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${fact.dot}`}
                      aria-hidden="true"
                    />
                  )}
                  {fact.value}
                </dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
