"use client"

import { useEffect, useState } from "react"

export function DashboardBackground() {
  const [aiIcons, setAIIcons] = useState<
    Array<{ id: number; x: number; y: number; size: number; delay: number; icon: string }>
  >([])
  const [pulseDots, setPulseDots] = useState<
    Array<{ id: number; x: number; y: number; size: number; delay: number; color: string }>
  >([])

  useEffect(() => {
    // Fewer icons for dashboard (less distracting)
    // const icons = ["🧠", "🤖", "💬", "💻"]
    const icons = ["🤖"]

    // Generate floating AI icons (reduced count)
    const aiElements = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 16 + Math.random() * 16, // 16-32px (smaller)
      delay: Math.random() * 10,
      icon: icons[Math.floor(Math.random() * icons.length)],
    }))
    setAIIcons(aiElements)

    // Generate pulsing dots (reduced count)
    const dots = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 3 + Math.random() * 6, // 3-9px (smaller)
      delay: Math.random() * 6,
      color: ["#059669", "#10b981", "#34d399", "#6ee7b7"][Math.floor(Math.random() * 4)],
    }))
    setPulseDots(dots)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Floating AI Icons (more subtle) */}
      {aiIcons.map((icon) => (
        <div
          key={icon.id}
          className="absolute animate-float opacity-15"
          style={{
            left: `${icon.x}%`,
            top: `${icon.y}%`,
            animationDelay: `${icon.delay}s`,
            animationDuration: `${8 + Math.random() * 4}s`, // Slower animation
            fontSize: `${icon.size}px`,
          }}
        >
          {icon.icon}
        </div>
      ))}

      {/* Pulsing Dots (more subtle) */}
      {pulseDots.map((dot) => (
        <div
          key={dot.id}
          className="absolute rounded-full animate-ping opacity-30"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            backgroundColor: dot.color,
            animationDelay: `${dot.delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`, // Slower animation
          }}
        />
      ))}

      {/* Subtle gradient overlays */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-emerald-300/5 to-green-300/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-gradient-to-br from-teal-300/5 to-emerald-300/5 rounded-full blur-3xl animate-float-delayed"></div>

      {/* Matrix-style subtle lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-emerald-300/5 to-transparent"></div>
      <div className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-transparent via-emerald-300/5 to-transparent"></div>
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-emerald-300/5 to-transparent"></div>
    </div>
  )
}
