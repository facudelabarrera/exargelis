import Image from "next/image"

export function Footer() {
  return (
    <footer className="relative w-full bg-background">
      <div className="mx-auto max-w-[1400px] px-6 pb-16 pt-24 md:px-10 md:pb-20 md:pt-32">
        <div className="grid grid-cols-1 gap-12 border-t border-zinc-900 pt-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <Image
              src="/logo.avif"
              alt="Exargelis"
              width={140}
              height={36}
              className="h-8 w-auto object-contain"
            />
            <p className="mt-6 max-w-sm text-sm font-light leading-relaxed text-zinc-500">
              Inteligencia operacional para organizaciones que no pueden
              permitirse errar.
            </p>
          </div>

          <div className="md:col-span-2">
            <div className="meta mb-6">Oficinas</div>
            <ul className="space-y-2 text-sm font-light text-zinc-400">
              <li>Bogotá</li>
              <li>Madrid</li>
              <li>Ciudad de México</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="meta mb-6">Contacto</div>
            <ul className="space-y-2 text-sm font-light text-zinc-400">
              <li>ops@exargelis.com</li>
              <li>+57 (1) 000 0000</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="meta mb-6">Legal</div>
            <ul className="space-y-2 text-sm font-light text-zinc-400">
              <li>Privacidad</li>
              <li>Confidencialidad</li>
            </ul>
          </div>
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="meta">
            © 2026 Exargelis — Todos los derechos reservados
          </div>
          <div className="meta inline-flex items-center gap-2">
            <span className="h-1 w-1 bg-accent" />
            <span>v4.2 / Build 2026.04</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
