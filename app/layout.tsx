import type { Metadata } from "next"
import "./globals.css"
import CursorEffect from "@/components/CursorEffect"

export const metadata: Metadata = {
  title: "Titan AutoWorx | Repairs · Restorations · Performance — Malta",
  description:
    "Malta's multi-discipline automotive workshop. Routine servicing, classic restorations, performance tuning, motorsport prep, and everything in between.",
  keywords: [
    "car repair Malta",
    "classic car restoration Malta",
    "performance tuning Malta",
    "motorsport preparation Malta",
    "auto workshop Malta",
    "Titan AutoWorx",
  ],
  openGraph: {
    title: "Titan AutoWorx | Repairs · Restorations · Performance",
    description:
      "From routine servicing to full race prep — Malta's multi-discipline automotive workshop.",
    type: "website",
    locale: "en_GB",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <CursorEffect />
        {children}
      </body>
    </html>
  )
}
