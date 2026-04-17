import { TacticalNav } from "@/components/exargelis/TacticalNav"
import { HeroSection } from "@/components/exargelis/HeroSection"
import { IsarFramework } from "@/components/exargelis/IsarFramework"
import { ProcessTimeline } from "@/components/exargelis/ProcessTimeline"
import { BrutalistForm } from "@/components/exargelis/BrutalistForm"
import { Footer } from "@/components/exargelis/footer"

const NAV_ITEMS = [
  { href: "#framework", label: "Framework" },
  { href: "#metodo",    label: "Método"    },
  { href: "#contacto",  label: "Contacto"  },
]

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-background text-foreground">
      <TacticalNav items={NAV_ITEMS} />
      <HeroSection />
      <IsarFramework />
      <ProcessTimeline />
      <BrutalistForm />
      <Footer />
    </main>
  )
}
