"use client"

import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { AccentDot, CornerBrackets, Crosshair, OrbWire } from "./vectors"
import { CtaLink } from "./CtaLink"

gsap.registerPlugin(useGSAP)

function Word({ children }: { children: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.15em] -mb-[0.15em]">
      <span className="inline-block" data-word>
        {children}
      </span>
    </span>
  )
}

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } })

      // Title words reveal from below
      tl.from("[data-word]", {
        y: "110%",
        opacity: 0,
        duration: 1.1,
        stagger: 0.08,
      })

      // Meta labels + CTA fade in
      tl.from("[data-fade]", {
        y: 16,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
      }, "-=0.5")
    },
    { scope: containerRef },
  )

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-background"
    >
      <div
        aria-hidden
        className="hero-glow animate-drift pointer-events-none absolute inset-0"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-24 hidden md:block"
      >
        <OrbWire className="rotate-slow h-[480px] w-[480px] text-accent/30" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute bottom-40 left-[42%] hidden md:block"
      >
        <Crosshair className="h-10 w-10 text-accent/60" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-[1400px] flex-col justify-between px-6 pt-40 pb-24 md:px-10 md:pt-48 md:pb-32">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-6 md:inset-10"
        >
          <CornerBrackets size={18} className="opacity-60" />
        </div>

        {/* Top meta */}
        <div className="flex items-start justify-between gap-6">
          <div className="meta flex items-center gap-2" data-fade>
            <AccentDot />
            <span>Sistema activo / v4.2</span>
          </div>
          <div className="meta text-right" data-fade>
            Bogotá
            <br />
            4.7110° N · 74.0721° W
          </div>
        </div>

        {/* Title */}
        <div className="flex flex-col gap-16 md:gap-24">
          <h1 className="font-display tracking-display-xl text-balance text-5xl font-light leading-[0.95] text-zinc-50 md:text-[5.5rem]">
            <Word>Seguridad</Word>{" "}
            <Word>Operativa</Word>{" "}
            <Word>Inteligente</Word>
            <br />
            <span className="text-zinc-500">
              <Word>Minería,</Word>{" "}
              <Word>Energía</Word>{" "}
              <Word>y</Word>{" "}
              <Word>Logística</Word>
            </span>
          </h1>

          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <p
              className="tracking-body max-w-xl text-pretty text-xl font-light leading-snug text-zinc-400 md:text-2xl"
              data-fade
            >
              Convertimos territorio y amenaza en decisiones accionables.
            </p>

            <div className="relative flex flex-wrap items-center gap-x-4 gap-y-4 p-4" data-fade>
              <CornerBrackets size={12} />
              <CtaLink href="#contacto" label="Solicitar Auditoría" variant="primary" />
              <CtaLink href="#framework" label="Ver Framework" variant="secondary" />
            </div>
          </div>
        </div>

        {/* Bottom meta */}
        <div className="mt-24 flex items-end justify-between gap-6 md:mt-32">
          <div className="meta max-w-[220px] leading-relaxed" data-fade>
            <span className="text-accent">Framework ISAR-P</span>
            <br />
            Cuatro capas de análisis
          </div>
          <div className="meta text-right" data-fade>
            Scroll
            <br />↓
          </div>
        </div>
      </div>
    </section>
  )
}
