import type React from "react"
import { AIBackground } from "@/components/ai-background"

export default function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen">
      <AIBackground />
      {children}
    </div>
  )
}
