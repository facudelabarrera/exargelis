import Image from "next/image"
import { CtaLink } from "./CtaLink"

export function TopBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-6 py-5 md:px-10">
        <a href="#" className="flex items-center">
          <Image
            src="/logo.avif"
            alt="Exargelis"
            width={120}
            height={32}
            className="h-7 w-auto object-contain"
            priority
          />
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          <a
            href="#framework"
            className="meta transition-colors hover:text-zinc-50"
          >
            Framework
          </a>
          <a
            href="#metodo"
            className="meta transition-colors hover:text-zinc-50"
          >
            Método
          </a>
          <a
            href="#contacto"
            className="meta transition-colors hover:text-zinc-50"
          >
            Contacto
          </a>
        </nav>

        <CtaLink href="#contacto" label="Solicitar Auditoría" variant="secondary" />
      </div>
    </header>
  )
}
