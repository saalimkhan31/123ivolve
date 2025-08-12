"use client"

import { useEffect, useState } from "react"

export function AIBackground() {
  const [botIcons, setBotIcons] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([])
  const [pulseDots, setPulseDots] = useState<
    Array<{ id: number; x: number; y: number; size: number; delay: number; color: string }>
  >([])
  const [neuralNodes, setNeuralNodes] = useState<Array<{ id: number; x: number; y: number; connections: number[] }>>([])

  useEffect(() => {
    // Generate floating bot icons
    const bots = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 20 + Math.random() * 20, // 20-40px
      delay: Math.random() * 8,
    }))
    setBotIcons(bots)

    // Generate pulsing dots
    const dots = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 4 + Math.random() * 8, // 4-12px
      delay: Math.random() * 5,
      color: ["#059669", "#10b981", "#34d399", "#6ee7b7"][Math.floor(Math.random() * 4)],
    }))
    setPulseDots(dots)

    // Generate neural network nodes (simpler version)
    const nodes = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      connections: Array.from({ length: Math.floor(Math.random() * 2) + 1 }, () => Math.floor(Math.random() * 8)),
    }))
    setNeuralNodes(nodes)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Simple Neural Network */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-10">
          <defs>
            <linearGradient id="neuralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#059669" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          {neuralNodes.map((node) =>
            node.connections.map((connectionId, index) => {
              const targetNode = neuralNodes[connectionId]
              if (!targetNode) return null
              return (
                <line
                  key={`${node.id}-${connectionId}-${index}`}
                  x1={`${node.x}%`}
                  y1={`${node.y}%`}
                  x2={`${targetNode.x}%`}
                  y2={`${targetNode.y}%`}
                  stroke="url(#neuralGradient)"
                  strokeWidth="1"
                  className="animate-pulse"
                  style={{ animationDelay: `${index * 0.5}s` }}
                />
              )
            }),
          )}
          {neuralNodes.map((node) => (
            <circle
              key={node.id}
              cx={`${node.x}%`}
              cy={`${node.y}%`}
              r="2"
              fill="#059669"
              className="animate-pulse opacity-40"
              style={{ animationDelay: `${node.id * 0.3}s` }}
            />
          ))}
        </svg>
      </div>

      {/* Floating Bot Icons */}
      {botIcons.map((bot) => (
        <div
          key={bot.id}
          className="absolute animate-float opacity-30"
          style={{
            left: `${bot.x}%`,
            top: `${bot.y}%`,
            animationDelay: `${bot.delay}s`,
            animationDuration: `${6 + Math.random() * 4}s`,
          }}
        >
          <div
            className="bg-gradient-to-br from-emerald-500 to-green-500 rounded-full flex items-center justify-center text-white animate-pulse"
            style={{ width: `${bot.size}px`, height: `${bot.size}px` }}
          >
            🤖
          </div>
        </div>
      ))}

      {/* Pulsing Dots */}
      {pulseDots.map((dot) => (
        <div
          key={dot.id}
          className="absolute rounded-full animate-ping opacity-60"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            backgroundColor: dot.color,
            animationDelay: `${dot.delay}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        />
      ))}

      {/* Large Bot Avatars */}
      <div className="absolute top-20 right-20 w-16 h-16 opacity-20">
        <div className="relative w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-green-500 rounded-full animate-pulse"></div>
          <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
            <div className="text-emerald-600 text-2xl">🤖</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-32 left-16 w-12 h-12 opacity-25">
        <div className="relative w-full h-full">
          <div
            className="absolute inset-0 bg-gradient-to-br from-green-500 to-teal-500 rounded-full animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
          <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center">
            <div className="text-green-600 text-lg">🤖</div>
          </div>
        </div>
      </div>

      <div className="absolute top-1/3 left-10 w-14 h-14 opacity-30">
        <div className="relative w-full h-full">
          <div
            className="absolute inset-0 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
          <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center">
            <div className="text-teal-600 text-xl">🤖</div>
          </div>
        </div>
      </div>

      {/* Floating Simple Icons */}
      <div className="absolute top-24 left-1/3 text-3xl opacity-15 animate-float">🤖</div>
      <div className="absolute bottom-24 right-1/3 text-2xl opacity-20 animate-float" style={{ animationDelay: "1s" }}>
        🤖
      </div>
      <div className="absolute top-1/2 left-16 text-2xl opacity-25 animate-bounce-slow">🤖</div>
      <div className="absolute bottom-1/3 right-20 text-3xl opacity-15 animate-pulse-slow">🤖</div>
      <div className="absolute top-1/4 right-1/3 text-2xl opacity-20 animate-float" style={{ animationDelay: "2s" }}>
        🤖
      </div>

      {/* Additional Pulsing Dots in Clusters */}
      <div className="absolute top-1/4 left-1/2">
        <div className="relative">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping opacity-40"></div>
          <div
            className="absolute top-4 left-2 w-2 h-2 bg-green-500 rounded-full animate-ping opacity-50"
            style={{ animationDelay: "0.5s" }}
          ></div>
          <div
            className="absolute -top-2 left-4 w-2 h-2 bg-teal-500 rounded-full animate-ping opacity-60"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>
      </div>

      <div className="absolute bottom-1/3 left-1/4">
        <div className="relative">
          <div className="w-4 h-4 bg-green-500 rounded-full animate-ping opacity-30"></div>
          <div
            className="absolute top-3 left-3 w-2 h-2 bg-emerald-500 rounded-full animate-ping opacity-40"
            style={{ animationDelay: "0.7s" }}
          ></div>
          <div
            className="absolute -top-1 left-5 w-3 h-3 bg-teal-500 rounded-full animate-ping opacity-50"
            style={{ animationDelay: "1.2s" }}
          ></div>
        </div>
      </div>

      {/* Matrix-style dot streams */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-emerald-300/10 to-transparent">
        <div className="absolute top-1/4 -left-1 w-2 h-2 bg-emerald-500 rounded-full animate-ping opacity-40"></div>
        <div
          className="absolute top-1/2 -left-1 w-2 h-2 bg-emerald-500 rounded-full animate-ping opacity-40"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-3/4 -left-1 w-2 h-2 bg-emerald-500 rounded-full animate-ping opacity-40"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-transparent via-green-300/10 to-transparent">
        <div
          className="absolute top-1/3 -left-1 w-2 h-2 bg-green-500 rounded-full animate-ping opacity-40"
          style={{ animationDelay: "0.5s" }}
        ></div>
        <div
          className="absolute top-2/3 -left-1 w-2 h-2 bg-green-500 rounded-full animate-ping opacity-40"
          style={{ animationDelay: "1.5s" }}
        ></div>
      </div>

      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-teal-300/10 to-transparent">
        <div
          className="absolute top-1/5 -left-1 w-2 h-2 bg-teal-500 rounded-full animate-ping opacity-40"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-3/5 -left-1 w-2 h-2 bg-teal-500 rounded-full animate-ping opacity-40"
          style={{ animationDelay: "3s" }}
        ></div>
      </div>
    </div>
  )
}
