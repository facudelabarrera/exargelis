import { AccentDot, ArrowRight, CornerBrackets, Crosshair, OrbWire } from "./vectors"

type Field = {
  id: string
  label: string
  placeholder: string
  type?: string
  long?: boolean
}

const FIELDS: Field[] = [
  { id: "nombre", label: "Nombre completo", placeholder: "Ana Martínez" },
  { id: "organizacion", label: "Organización", placeholder: "Entidad o empresa" },
  { id: "email", label: "Correo seguro", placeholder: "ana@entidad.com", type: "email" },
  {
    id: "contexto",
    label: "Contexto operativo",
    placeholder: "Describa brevemente su necesidad",
    long: true,
  },
]

const TIMELINE_ITEMS = [
  { k: "T+00h", v: "Acuse de recibo cifrado" },
  { k: "T+24h", v: "Asignación de analista" },
  { k: "T+72h", v: "Primera evaluación operativa" },
]

export function BrutalistForm() {
  return (
    <section
      id="contacto"
      className="relative w-full overflow-hidden bg-background"
    >
      <div className="relative mx-auto max-w-[1400px] px-6 py-32 md:px-10 md:py-48">
        <div className="flex items-start justify-between gap-10">
          <div className="meta">/ 004 — Protocolo de inicio</div>
          <div className="meta inline-flex items-center gap-2 text-right">
            <AccentDot />
            <span>Canal seguro · TLS 1.3</span>
          </div>
        </div>

        <h2 className="font-display tracking-display-xl mt-20 max-w-5xl text-balance text-6xl font-light leading-[0.9] text-zinc-50 md:mt-28 md:text-[8.5vw]">
          Inicie su
          <br />
          <span className="text-zinc-500">evaluación.</span>
        </h2>

        <form className="mt-24 grid grid-cols-1 gap-12 md:mt-32 md:grid-cols-12 md:gap-16">
          <aside className="relative md:col-span-4">
            <div className="sticky top-24 flex flex-col gap-10">
              <div className="flex items-center gap-3">
                <Crosshair className="h-6 w-6 text-accent" strokeWidth={1} />
                <span className="meta text-accent">Cronograma</span>
              </div>

              <ul className="flex flex-col gap-6 border-l border-zinc-800 pl-6">
                {TIMELINE_ITEMS.map((it) => (
                  <li key={it.k} className="flex items-baseline gap-6">
                    <span className="meta w-12 shrink-0 text-accent">{it.k}</span>
                    <span className="tracking-body text-base font-light text-zinc-300 md:text-lg">
                      {it.v}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-4 hidden h-44 w-44 md:block">
                <OrbWire className="rotate-slow h-full w-full text-accent/40" strokeWidth={1} />
              </div>

              <p className="tracking-body max-w-xs text-sm font-light leading-relaxed text-zinc-500">
                Todas las comunicaciones se procesan bajo acuerdo de
                confidencialidad. No compartimos información con terceros.
              </p>
            </div>
          </aside>

          <div className="flex flex-col gap-14 md:col-span-8">
            {FIELDS.map((f, i) => (
              <FormField
                key={f.id}
                index={i + 1}
                total={FIELDS.length}
                id={f.id}
                label={f.label}
                placeholder={f.placeholder}
                type={f.type}
                long={f.long}
              />
            ))}

            <div className="relative mt-8 border border-zinc-800 bg-[#070707]">
              <CornerBrackets />

              <div className="flex flex-col items-stretch gap-0 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-2 border-b border-zinc-800 px-6 py-6 md:border-b-0 md:border-r md:px-10 md:py-8">
                  <span className="meta inline-flex items-center gap-2">
                    <AccentDot />
                    <span>Listo para transmitir</span>
                  </span>
                  <span className="tracking-display font-display text-2xl font-light leading-tight text-zinc-50 md:text-3xl">
                    Transmitir al búfer operativo
                  </span>
                </div>

                <div className="flex shrink-0 items-center px-6 py-6 md:px-10 md:py-8">
                  <button
                    type="submit"
                    className="cta-horizontal group inline-flex items-center justify-center gap-3 bg-zinc-50 px-8 py-5 text-sm font-medium text-zinc-950 transition-colors hover:bg-accent"
                  >
                    <span className="whitespace-nowrap">Enviar solicitud</span>
                    <ArrowRight className="h-2.5 w-5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>

            <p className="meta max-w-lg leading-relaxed">
              Al enviar acepta el tratamiento de datos bajo los términos de
              confidencialidad de Exargelis.
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}

function FormField({
  id,
  label,
  placeholder,
  type = "text",
  long = false,
  index,
  total,
}: {
  id: string
  label: string
  placeholder: string
  type?: string
  long?: boolean
  index: number
  total: number
}) {
  return (
    <div className="group relative">
      <div className="flex items-baseline justify-between">
        <label
          htmlFor={id}
          className="tracking-body text-xs font-medium uppercase tracking-[0.12em] text-zinc-500 transition-colors group-focus-within:text-accent"
          style={{ letterSpacing: "0.12em" }}
        >
          <span className="text-accent">[{String(index).padStart(2, "0")}</span>
          <span className="text-zinc-600"> / {String(total).padStart(2, "0")}]</span>
          <span className="ml-3">{label}</span>
        </label>
        <span className="meta opacity-60">requerido</span>
      </div>

      {long ? (
        <textarea
          id={id}
          rows={2}
          placeholder={placeholder}
          className="tracking-display mt-5 w-full resize-none border-b border-zinc-800 bg-transparent pb-4 text-2xl font-light text-zinc-50 placeholder:text-zinc-700 focus:border-accent focus:outline-none md:text-3xl"
        />
      ) : (
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          className="tracking-display mt-5 w-full border-b border-zinc-800 bg-transparent pb-4 text-2xl font-light text-zinc-50 placeholder:text-zinc-700 focus:border-accent focus:outline-none md:text-3xl"
        />
      )}
    </div>
  )
}
