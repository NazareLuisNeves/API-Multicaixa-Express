"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"

interface ProcessingScreenProps {
  onComplete: () => void
}

export function ProcessingScreen({ onComplete }: ProcessingScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 3000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div 
        className="px-4 py-3 flex items-center justify-center"
        style={{ backgroundColor: '#F6921E' }}
      >
        <div className="flex items-center gap-2">
          {/* Logo */}
          <svg width="32" height="32" viewBox="0 0 100 100" fill="none">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <g key={i} transform={`rotate(${angle} 50 50)`}>
                <ellipse cx="50" cy="26" rx="7" ry="14" fill={i % 2 === 0 ? "#C41E3A" : "white"} />
              </g>
            ))}
            <circle cx="50" cy="50" r="11" fill="white" />
            <circle cx="50" cy="50" r="6" fill="#F6921E" />
          </svg>
          <span className="font-bold text-lg" style={{ color: '#8B1538' }}>express</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center"
        >
          {/* Animated loader */}
          <div className="relative w-20 h-20 mb-8">
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-gray-200"
            />
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-transparent"
              style={{ borderTopColor: '#F6921E' }}
              animate={{ rotate: 360 }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <svg width="36" height="36" viewBox="0 0 100 100" fill="none">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                  <g key={i} transform={`rotate(${angle} 50 50)`}>
                    <ellipse cx="50" cy="28" rx="6" ry="12" fill={i % 2 === 0 ? "#C41E3A" : "#F6921E"} />
                  </g>
                ))}
                <circle cx="50" cy="50" r="10" fill="white" />
                <circle cx="50" cy="50" r="6" fill="#F6921E" />
              </svg>
            </div>
          </div>

          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Processando transferência...
          </h2>
          <p className="text-gray-500 text-center text-sm">
            Por favor, aguarde enquanto processamos a sua transação
          </p>

          {/* Progress dots */}
          <div className="flex gap-2 mt-8">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: '#F6921E' }}
                animate={{
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
