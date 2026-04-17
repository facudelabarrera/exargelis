import type { Metadata } from "next"
import { DM_Sans, JetBrains_Mono } from "next/font/google"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider"
import "./globals.css"

// Body: DM Sans (leve tracking negativo)
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body-src",
  display: "swap",
  weight: ["300", "400", "500", "600"],
})

// Display: GCNorthSans Neo Modern (self-hosted, tracking muy negativo)
const northSans = localFont({
  variable: "--font-display-src",
  display: "swap",
  preload: true,
  src: [
    { path: "../public/fonts/GCNorthSans-Thin.ttf", weight: "100", style: "normal" },
    { path: "../public/fonts/GCNorthSans-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "../public/fonts/GCNorthSans-Light.ttf", weight: "300", style: "normal" },
    { path: "../public/fonts/GCNorthSans-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/GCNorthSans-Medium.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/GCNorthSans-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/GCNorthSans-Bold.ttf", weight: "700", style: "normal" },
    { path: "../public/fonts/GCNorthSans-ExtraBold.ttf", weight: "800", style: "normal" },
  ],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-src",
  display: "swap",
  weight: ["400", "500"],
})

export const metadata: Metadata = {
  title: "EXARGELIS — Inteligencia Operacional",
  description:
    "Convertimos territorio y amenaza en decisiones accionables. Framework ISAR-P para seguridad corporativa y gubernamental.",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${dmSans.variable} ${northSans.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <body className="font-sans antialiased bg-background text-zinc-200">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
