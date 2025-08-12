"use client"

import { useEffect, useState } from "react"

export function DigitalBackground() {
  const [binaryStrings, setBinaryStrings] = useState<Array<{ id: number; x: number; delay: number; content: string }>>(
    [],
  )
  const [codeElements, setCodeElements] = useState<
    Array<{ id: number; x: number; y: number; code: string; rotation: number }>
  >([])

  useEffect(() => {
    // Generate binary rain
    const binary = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 8,
      content: Array.from({ length: 20 }, () => (Math.random() > 0.5 ? "1" : "0")).join(""),
    }))
    setBinaryStrings(binary)

    // Generate floating code elements
    const codes = [
      "function AI() {}",
      "<ChatBot />",
      "const train = () => {}",
      'import { GPT } from "ai"',
      "export default Bot",
      "async/await",
      "machine.learn()",
      "neural.network()",
      "deep.learning",
      "AI.process(data)",
    ]

    const codeElems = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      code: codes[Math.floor(Math.random() * codes.length)],
      rotation: Math.random() * 360,
    }))
    setCodeElements(codeElems)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Digital Grid Background */}
      <div className="absolute inset-0 digital-grid opacity-30" />

      {/* Binary Rain */}
      {binaryStrings.map((binary) => (
        <div
          key={binary.id}
          className="absolute top-0 binary-rain text-green-500"
          style={{
            left: `${binary.x}%`,
            animationDelay: `${binary.delay}s`,
            writingMode: "vertical-rl",
          }}
        >
          {binary.content}
        </div>
      ))}

      {/* Floating Code Elements */}
      {codeElements.map((code) => (
        <div
          key={code.id}
          className="absolute floating-code text-xs opacity-60 text-teal-500"
          style={{
            left: `${code.x}%`,
            top: `${code.y}%`,
            transform: `rotate(${code.rotation}deg)`,
            animationDelay: `${code.id * 0.5}s`,
          }}
        >
          {code.code}
        </div>
      ))}

      {/* Digital Particles */}
      <div className="absolute top-20 left-10 w-8 h-8 digital-particle opacity-40 bg-gradient-to-br from-green-500 to-teal-500" />
      <div className="absolute top-40 right-20 w-12 h-12 hex-particle opacity-30 bg-gradient-to-br from-green-500 to-teal-500" />
      <div
        className="absolute bottom-32 left-1/4 w-6 h-6 digital-particle opacity-50 bg-gradient-to-br from-green-500 to-teal-500"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute bottom-20 right-1/3 w-10 h-10 hex-particle opacity-40 bg-gradient-to-br from-green-500 to-teal-500"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 w-4 h-4 digital-particle opacity-60 bg-gradient-to-br from-green-500 to-teal-500"
        style={{ animationDelay: "1s" }}
      />

      {/* Glitch Boxes */}
      <div className="absolute top-16 right-16 w-32 h-20 glitch-box opacity-20 rounded-lg bg-gradient-to-br from-green-500/10 to-teal-500/10" />
      <div
        className="absolute bottom-40 left-20 w-24 h-16 glitch-box opacity-15 rounded-lg bg-gradient-to-br from-green-500/10 to-teal-500/10"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-20 h-12 glitch-box opacity-25 rounded-lg bg-gradient-to-br from-green-500/10 to-teal-500/10"
        style={{ animationDelay: "4s" }}
      />

      {/* Matrix-style vertical lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-emerald-300/30 to-transparent animate-pulse" />
      <div
        className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-transparent via-emerald-300/30 to-transparent animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-emerald-300/30 to-transparent animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      {/* Floating Tech Icons */}
      <div className="absolute top-24 left-1/3 text-2xl opacity-20 animate-float">⚡</div>
      <div className="absolute bottom-24 right-1/3 text-xl opacity-25 animate-float-delayed">🤖</div>
      <div className="absolute top-1/2 left-16 text-lg opacity-30 animate-bounce-slow">💻</div>
      <div className="absolute bottom-1/3 right-20 text-2xl opacity-20 animate-pulse-slow">🧠</div>
    </div>
  )
}
