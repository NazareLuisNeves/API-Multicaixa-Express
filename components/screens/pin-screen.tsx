"use client"

import { useState, useCallback } from "react"
import { motion } from "framer-motion"
import { Phone, Mail, Info } from "lucide-react"

interface PinScreenProps {
  onSuccess: () => void
}

export function PinScreen({ onSuccess }: PinScreenProps) {
  const [pin, setPin] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)

  const handleNumberPress = useCallback((num: string) => {
    if (pin.length < 6 && !isLoading) {
      const newPin = pin + num
      setPin(newPin)
      
      if (newPin.length === 6) {
        setIsLoading(true)
        setTimeout(() => {
          onSuccess()
        }, 1500)
      }
    }
  }, [pin, isLoading, onSuccess])

  const handleDelete = useCallback(() => {
    if (!isLoading) {
      setPin(prev => prev.slice(0, -1))
    }
  }, [isLoading])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header with gradient */}
      <div 
        className="pt-10 pb-14 px-6"
        style={{
          background: 'linear-gradient(135deg, #F6921E 0%, #F6921E 70%, #FFAA40 100%)'
        }}
      >
        <div className="flex items-center gap-3">
          {/* Multicaixa Flower Logo */}
          <svg width="50" height="50" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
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
            <circle cx="50" cy="50" r="14" fill="white" />
            <circle cx="50" cy="50" r="8" fill="#F6921E" />
          </svg>
          
          <span 
            className="font-bold"
            style={{ 
              color: '#8B1538',
              fontSize: '32px',
              fontFamily: 'system-ui, -apple-system, sans-serif',
            }}
          >
            express
          </span>
        </div>
      </div>

      {/* PIN Section */}
      <div className="flex-1 flex flex-col items-center px-6 pt-10">
        {/* PIN Dots */}
        <div className="flex gap-4 mb-4">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="w-5 h-5 rounded-full"
              style={{
                backgroundColor: i < pin.length ? '#1a1a1a' : '#9ca3af'
              }}
              animate={i < pin.length ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.15 }}
            />
          ))}
        </div>

        <p className="text-gray-500 text-sm mb-10">PIN do serviço MULTICAIXA</p>

        {/* Numpad */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handleNumberPress(num.toString())}
              disabled={isLoading}
              className="w-20 h-16 rounded-lg border border-gray-300 flex items-center justify-center text-2xl font-light text-gray-600 hover:bg-gray-50 active:bg-gray-100 transition-colors disabled:opacity-50"
            >
              {isLoading && num === 5 ? (
                <motion.div
                  className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              ) : (
                num
              )}
            </button>
          ))}
          <button
            onClick={handleDelete}
            disabled={isLoading}
            className="w-20 h-16 rounded-lg border border-gray-300 flex items-center justify-center text-base font-medium text-gray-500 hover:bg-gray-50 active:bg-gray-100 transition-colors disabled:opacity-50"
          >
            DEL
          </button>
          <button
            onClick={() => handleNumberPress("0")}
            disabled={isLoading}
            className="w-20 h-16 rounded-lg border border-gray-300 flex items-center justify-center text-2xl font-light text-gray-600 hover:bg-gray-50 active:bg-gray-100 transition-colors disabled:opacity-50"
          >
            0
          </button>
          <div className="w-20 h-16" />
        </div>
      </div>

      {/* Support Section */}
      <div className="border-t border-gray-200 px-6 py-5">
        <h3 
          className="text-center font-semibold mb-2 text-sm tracking-wide"
          style={{ color: '#F6921E' }}
        >
          APOIO AO CLIENTE
        </h3>
        <p className="text-center text-sm font-semibold text-gray-800 mb-3">
          Linha de Atendimento 24H
        </p>
        
        <div className="flex flex-col items-center gap-2 text-sm">
          <div className="flex items-center gap-2">
            <Phone size={14} style={{ color: '#F6921E' }} />
            <a href="tel:+244222641840" className="text-gray-500 underline">(+244) 222 641 840</a>
            <span className="text-gray-300">|</span>
            <a href="tel:923168840" className="text-gray-500 underline">923 168 840</a>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={14} style={{ color: '#F6921E' }} />
            <a href="mailto:suporte.mcxexpress@emis.co.ao" className="text-gray-500 underline">
              suporte.mcxexpress@emis.co.ao
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
          <Info size={14} />
          <span>Precisa de ajuda?</span>
        </div>
      </div>
    </div>
  )
}
