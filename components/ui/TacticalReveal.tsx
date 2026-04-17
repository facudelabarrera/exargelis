"use client"

import React, { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Registramos el plugin fuera del componente para evitar re-registros
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

type AnimationType = "clip-up" | "draw-line-x" | "draw-line-y" | "fade-hard"

interface TacticalRevealProps {
  children: React.ReactNode
  animation?: AnimationType
  delay?: number
  className?: string
}

export default function TacticalReveal({
  children,
  animation = "clip-up",
  delay = 0,
  className = "",
}: TacticalRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const el = containerRef.current
    if (!el) return

    // Configuración base del ScrollTrigger
    const scrollConfig = {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none reverse", // Se reproduce al bajar, se revierte al subir (opcional, ajusta si prefieres que solo ocurra una vez con "play none none none")
    }

    switch (animation) {
      case "clip-up":
        gsap.fromTo(
          el,
          {
            clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
            y: 40,
            opacity: 0,
          },
          {
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power4.out",
            delay: delay,
            scrollTrigger: scrollConfig,
          }
        )
        break

      case "draw-line-x":
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: "left" },
          {
            scaleX: 1,
            duration: 1,
            ease: "power3.inOut",
            delay: delay,
            scrollTrigger: scrollConfig,
          }
        )
        break

      case "draw-line-y":
        gsap.fromTo(
          el,
          { scaleY: 0, transformOrigin: "top" },
          {
            scaleY: 1,
            duration: 1,
            ease: "power3.inOut",
            delay: delay,
            scrollTrigger: scrollConfig,
          }
        )
        break

      case "fade-hard":
        gsap.fromTo(
          el,
          { opacity: 0, filter: "blur(4px)" },
          {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.8,
            ease: "power2.out",
            delay: delay,
            scrollTrigger: scrollConfig,
          }
        )
        break
    }
  }, { scope: containerRef, dependencies: [animation, delay] })

  // Para las líneas, el div base debe comportarse de manera diferente
  const isLine = animation.includes("draw-line")

  return (
    <div ref={containerRef} className={`${isLine ? 'block' : 'inline-block w-full'} ${className}`}>
      {children}
    </div>
  )
}
