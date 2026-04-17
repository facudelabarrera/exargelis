import { CapacityBars, PulseWave, TerrainContour, ThreatRadial } from "./vectors"
import { LayerCard, type Layer } from "./LayerCard"

const LAYERS: Layer[] = [
  {
    number: "01",
    title: "Morfología",
    description:
      "Mapeamos la geografía física, social y económica del territorio. Identificamos patrones, nodos críticos y flujos que estructuran el espacio operativo.",
    tag: "DATA_INDEX_ACTIVE",
    bg: "bg-zinc-950",
    illustration: (
      <TerrainContour className="h-full w-full text-accent/70" strokeWidth={1} />
    ),
  },
  {
    number: "02",
    title: "Amenaza",
    description:
      "Caracterizamos actores, capacidades e intenciones. Construimos el perfil de riesgo contextual sobre el terreno real, sin abstracciones genéricas.",
    tag: "THREAT_VECTOR_OK",
    bg: "bg-zinc-900",
    illustration: (
      <ThreatRadial className="h-full w-full text-accent/75" strokeWidth={1} />
    ),
  },
  {
    number: "03",
    title: "Respuesta",
    description:
      "Diseñamos protocolos y cadenas de decisión. Cada respuesta está calibrada al nivel de amenaza y a la morfología específica del territorio.",
    tag: "PROTOCOL_SYNC",
    bg: "bg-[#0a0a0a]",
    illustration: (
      <PulseWave className="h-full w-full text-accent/70" strokeWidth={1} />
    ),
  },
  {
    number: "04",
    title: "Capacidades",
    description:
      "Evaluamos recursos humanos, tecnológicos y logísticos disponibles. Cerramos la brecha entre lo necesario y lo desplegable.",
    tag: "CAPABILITY_AUDIT",
    bg: "bg-[#111111]",
    illustration: (
      <CapacityBars className="h-full w-full text-accent/75" strokeWidth={1} />
    ),
  },
]

export function IsarFramework() {
  return (
    <section id="framework" className="relative w-full bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-32 md:px-10 md:py-48">
        <div className="flex items-start justify-between gap-10">
          <div className="meta">/ 002 — Framework</div>
          <div className="meta inline-flex items-center gap-2 text-right text-accent">
            <span className="h-1.5 w-1.5 bg-accent" />
            <span>ISAR-P</span>
          </div>
        </div>

        <h2 className="font-display tracking-display mt-20 max-w-4xl text-balance text-5xl font-light leading-[0.9] text-zinc-50 md:mt-32 md:text-7xl">
          Cuatro capas de análisis.
          <br />
          <span className="text-zinc-500">Una sola decisión.</span>
        </h2>

        <p className="tracking-body mt-12 max-w-xl text-lg font-light leading-relaxed text-zinc-400 md:text-xl">
          El framework ISAR-P es nuestra arquitectura para convertir
          inteligencia bruta en respuesta operativa calibrada.
        </p>
      </div>

      <div id="stack-scroll" className="relative">
        {LAYERS.map((layer, i) => (
          <LayerCard
            key={layer.number}
            layer={layer}
            index={i}
            total={LAYERS.length}
          />
        ))}
      </div>
    </section>
  )
}
