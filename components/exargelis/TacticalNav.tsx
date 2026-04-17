"use client"

import { useRef, useState } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import Image from "next/image"
import Link from "next/link"

gsap.registerPlugin(useGSAP)

export type NavItem = {
  href: string
  label: string
  ariaLabel?: string
}

type Props = {
  items: NavItem[]
  activeHref?: string
}

export function TacticalNav({ items, activeHref }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([])
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([])
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  // Initialize fill spans to scaleY:0
  useGSAP(
    () => {
      fillRefs.current.forEach((fill) => {
        if (fill) gsap.set(fill, { scaleY: 0, transformOrigin: "bottom" })
      })
      if (mobileMenuRef.current) {
        gsap.set(mobileMenuRef.current, { autoAlpha: 0, y: -8 })
      }
    },
    { scope: containerRef },
  )

  const handleEnter = (i: number) => {
    const fill = fillRefs.current[i]
    const label = labelRefs.current[i]
    if (!fill || !label) return
    gsap.killTweensOf([fill, label])
    gsap.to(fill, { scaleY: 1, duration: 0.22, ease: "power3.out", transformOrigin: "bottom" })
    gsap.to(label, { color: "#000000", duration: 0.15, ease: "none" })
  }

  const handleLeave = (i: number) => {
    const fill = fillRefs.current[i]
    const label = labelRefs.current[i]
    if (!fill || !label) return
    gsap.killTweensOf([fill, label])
    gsap.to(fill, { scaleY: 0, duration: 0.18, ease: "power2.in", transformOrigin: "bottom" })
    gsap.to(label, { color: "#71717a", duration: 0.2, ease: "none" })
  }

  const toggleMobile = () => {
    const next = !mobileOpen
    setMobileOpen(next)

    const btn = hamburgerRef.current
    const menu = mobileMenuRef.current
    if (!btn || !menu) return

    const lines = btn.querySelectorAll<HTMLSpanElement>("[data-line]")
    if (next) {
      gsap.to(lines[0], { rotation: 45, y: 3, duration: 0.25, ease: "power3.out" })
      gsap.to(lines[1], { rotation: -45, y: -3, duration: 0.25, ease: "power3.out" })
      gsap.to(menu, { autoAlpha: 1, y: 0, duration: 0.25, ease: "power3.out" })
    } else {
      gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.2, ease: "power2.in" })
      gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.2, ease: "power2.in" })
      gsap.to(menu, { autoAlpha: 0, y: -8, duration: 0.18, ease: "power2.in" })
    }
  }

  return (
    <div ref={containerRef} className="fixed inset-x-0 top-0 z-[99]">
      {/* ── Main bar ── */}
      <nav
        aria-label="Primary"
        className="flex w-full items-center justify-between border-b border-zinc-800 bg-[#050505]"
      >
        {/* Isologo — left */}
        <Link href="/" aria-label="Inicio" className="flex h-12 w-12 shrink-0 items-center justify-center border-r border-zinc-800">
          <Image
            src="/isologo.png"
            alt="Exargelis"
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
            priority
          />
        </Link>

        {/* Desktop items — right */}
        <ul role="menubar" className="hidden items-stretch md:flex">
          {items.map((item, i) => (
            <li key={item.href} role="none" className="flex items-stretch">
              <Link
                role="menuitem"
                href={item.href}
                aria-label={item.ariaLabel ?? item.label}
                aria-current={activeHref === item.href ? "page" : undefined}
                className="relative flex items-center overflow-hidden px-6 py-3.5"
                onMouseEnter={() => handleEnter(i)}
                onMouseLeave={() => handleLeave(i)}
              >
                {/* Fill block — sweeps from bottom */}
                <span
                  aria-hidden
                  ref={(el) => { fillRefs.current[i] = el }}
                  className="absolute inset-0 bg-zinc-50"
                />
                {/* Label */}
                <span
                  ref={(el) => { labelRefs.current[i] = el }}
                  className="relative z-10 font-sans text-xs font-medium tracking-wide text-zinc-500"
                >
                  {item.label}
                </span>
              </Link>
              <span aria-hidden className="w-px self-stretch bg-zinc-800" />
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          ref={hamburgerRef}
          onClick={toggleMobile}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className="flex h-12 w-12 shrink-0 flex-col items-center justify-center gap-[5px] border-l border-zinc-800 md:hidden"
        >
          <span data-line aria-hidden className="block h-px w-4 bg-zinc-400" />
          <span data-line aria-hidden className="block h-px w-4 bg-zinc-400" />
        </button>
      </nav>

      {/* ── Mobile dropdown ── */}
      <div
        ref={mobileMenuRef}
        className="border-b border-zinc-800 bg-[#050505] md:hidden"
      >
        <ul className="flex flex-col">
          {items.map((item, i) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={activeHref === item.href ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className="block px-5 py-3.5 font-sans text-xs font-medium tracking-wide text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-950"
              >
                {item.label}
              </Link>
              {i < items.length - 1 && (
                <span aria-hidden className="block h-px bg-zinc-800" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
