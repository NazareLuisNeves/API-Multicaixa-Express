"use client"

import { useEffect } from "react"
import { motion } from "framer-motion"

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 2500)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div 
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: '#F6921E' }}
    >
      <motion.div 
        className="flex items-center gap-3"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Multicaixa Flower Logo */}
        <svg width="70" height="70" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <g key={i} transform={`rotate(${angle} 50 50)`}>
              <ellipse
                cx="50"
                cy="24"
                rx="9"
                ry="18"
                fill={i % 2 === 0 ? "#C41E3A" : "white"}
                stroke={i % 2 === 0 ? "#A01830" : "#C41E3A"}
                strokeWidth="1"
              />
            </g>
          ))}
          {/* Center */}
          <circle cx="50" cy="50" r="14" fill="white" />
          <circle cx="50" cy="50" r="8" fill="#F6921E" />
        </svg>
        
        {/* Express text */}
        <span 
          className="font-bold"
          style={{ 
            color: '#8B1538',
            fontSize: '42px',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            letterSpacing: '0.01em'
          }}
        >
          express
        </span>
      </motion.div>
    </div>
  )
}
