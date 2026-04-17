import { CornerBrackets } from "./vectors"
import TacticalReveal from "@/components/ui/TacticalReveal"

type Step = {
  number: string
  title: string
  description: string
}

const STEPS: Step[] = [
  {
    number: "01",
    title: "Delimitar",
    description:
      "Definimos el perímetro operativo y los objetivos estratégicos. Sin alcance claro, no hay inteligencia útil.",
  },
  {
    number: "02",
    title: "Observar",
    description:
      "Recolección sistemática sobre el terreno. Fuentes abiertas, humanas y técnicas, integradas en un solo flujo.",
  },
  {
    number: "03",
    title: "Analizar",
    description:
      "Procesamos la información contra el framework ISAR-P. Patrones, correlaciones y anomalías emergen del ruido.",
  },
  {
    number: "04",
    title: "Estimar",
    description:
      "Calculamos probabilidades, escenarios y ventanas de oportunidad. Cuantificamos lo que otros solo intuyen.",
  },
  {
    number: "05",
    title: "Recomendar",
    description:
      "Entregamos decisiones accionables, priorizadas y auditables. Listas para ejecutar, no para archivar.",
  },
]

export function ProcessTimeline() {
  return (
    <section id="metodo" className="relative w-full bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-32 md:px-10 md:py-48">

        {/* Section label */}
        <div className="relative flex items-start justify-between gap-10 px-4 py-4">
          <CornerBrackets size={12} className="opacity-70" />
          <div className="meta">/ 003 — Modus Operandi</div>
          <div className="meta inline-flex items-center gap-2 text-right">
            <span className="h-1.5 w-1.5 bg-accent" />
            <span>5 Fases</span>
          </div>
        </div>

        {/* Title */}
        <TacticalReveal animation="clip-up" className="mt-20 md:mt-32">
          <h2 className="font-display tracking-display max-w-4xl text-balance text-5xl font-light leading-[0.9] text-zinc-50 md:text-7xl">
            Del dato al juicio.
            <br />
            <span className="text-zinc-500">Secuencia completa.</span>
          </h2>
        </TacticalReveal>

      </div>

      {/* Sticky stack — full width, outside max-w container */}
      <div className="relative flex w-full flex-col border-t border-zinc-800">
        {STEPS.map((step, i) => (
          <div
            key={step.number}
            className="sticky w-full border-b border-zinc-800 bg-[#050505]"
            style={{ top: `${10 + i * 2}vh`, zIndex: 10 + i }}
          >
            <div className="mx-auto max-w-[1400px] px-6 md:px-10">
              <div className="flex flex-col items-start justify-between gap-8 py-12 md:flex-row md:items-center md:gap-16 md:py-16">

                {/* Left — number + title */}
                <div className="flex items-baseline gap-12 md:gap-16">
                  <span className="w-16 shrink-0 font-mono text-sm text-accent">[{step.number}]</span>
                  <TacticalReveal animation="clip-up">
                    <h3 className="font-display tracking-display text-4xl font-light leading-[0.9] text-zinc-100 md:text-6xl">
                      {step.title}
                    </h3>
                  </TacticalReveal>
                </div>

                {/* Right — description */}
                <TacticalReveal
                  animation="fade-hard"
                  delay={0.2}
                  className="md:w-[40%]"
                >
                  <p className="tracking-body text-lg font-light leading-relaxed text-zinc-400">
                    {step.description}
                  </p>
                </TacticalReveal>

              </div>
            </div>
          </div>
        ))}

        {/* Closing border */}
        <div className="w-full border-t border-zinc-800" />
      </div>
    </section>
  )
}
