import type { ReactNode } from "react"
import { CornerBrackets } from "./vectors"

export type Layer = {
  number: string
  title: string
  description: string
  tag: string
  bg: string
  illustration: ReactNode
}

export function LayerCard({
  layer,
  index,
  total,
}: {
  layer: Layer
  index: number
  total: number
}) {
  return (
    <div
      id={`layer-${layer.number}`}
      className={`sticky top-0 min-h-screen w-full overflow-hidden ${layer.bg}`}
      style={{ zIndex: index + 1 }}
    >
      <div className="relative mx-auto flex min-h-screen max-w-[1400px] flex-col justify-between gap-16 px-6 py-20 md:px-10 md:py-28">
        <div className="flex items-start justify-between gap-6">
          <div className="meta">
            Capa {layer.number} / {String(total).padStart(2, "0")}
          </div>
          <div className="meta inline-flex items-center gap-2 text-right">
            <span className="h-1.5 w-1.5 bg-accent" />
            <span className="text-accent">[{layer.tag}]</span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-16 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <div className="font-display tracking-display-xl text-[34vw] font-light leading-[0.78] text-zinc-50 md:text-[18vw]">
              {layer.number}
            </div>
          </div>

          <div className="flex flex-col items-start gap-10 md:col-span-6 md:gap-12">
            <div className="relative w-full max-w-md border border-zinc-800/60">
              <CornerBrackets size={14} />
              <div className="flex items-center justify-between border-b border-zinc-800/60 px-3 py-2">
                <span className="meta">ISAR / {layer.number}</span>
                <span className="meta text-accent">LIVE</span>
              </div>
              <div className="aspect-[320/200] w-full p-3">
                {layer.illustration}
              </div>
            </div>

            <h3 className="font-display tracking-display text-5xl font-light leading-[0.92] text-zinc-50 md:text-6xl">
              {layer.title}
            </h3>

            <p className="tracking-body max-w-lg text-pretty text-base font-light leading-relaxed text-zinc-400 md:text-lg">
              {layer.description}
            </p>
          </div>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="meta">ISAR-P / Capa {layer.number}</div>
          <div className="meta text-right">
            {index < total - 1 ? "Continuar ↓" : "Fin de secuencia"}
          </div>
        </div>
      </div>
    </div>
  )
}
