import type { AnchorHTMLAttributes } from "react"
import { ArrowRight } from "./vectors"

type CtaVariant = "primary" | "secondary"

type CtaLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: CtaVariant
  label: string
}

export function CtaLink({ variant = "primary", label, ...props }: CtaLinkProps) {
  const base =
    "cta-horizontal inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-medium transition-colors"

  const styles: Record<CtaVariant, string> = {
    primary: "bg-zinc-50 text-zinc-950 hover:bg-accent",
    secondary: "border border-zinc-700 text-zinc-300 hover:border-accent hover:text-accent",
  }

  return (
    <a className={`${base} ${styles[variant]}`} {...props}>
      <span>{label}</span>
      <ArrowRight className="h-2.5 w-5" />
    </a>
  )
}
