"use client"

import { motion } from "framer-motion"
import { ChevronLeft, Star } from "lucide-react"
import { BankCard } from "@/components/bank-card"

interface TransfersMenuScreenProps {
  onBack: () => void
  onTransferIban: () => void
}

export function TransfersMenuScreen({ onBack, onTransferIban }: TransfersMenuScreenProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div 
        className="px-4 py-3 flex items-center"
        style={{ backgroundColor: '#F6921E' }}
      >
        <button onClick={onBack} className="p-2 mr-2">
          <ChevronLeft size={28} color="white" strokeWidth={2.5} />
        </button>
        
        <div className="flex items-center gap-2 flex-1 justify-center mr-10">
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

      {/* Title */}
      <div className="py-4">
        <h2 
          className="text-center text-xl font-bold italic"
          style={{ color: '#F6921E' }}
        >
          TRANSFERÊNCIAS
        </h2>
      </div>

      {/* Bank Card */}
      <motion.div
        className="flex justify-center px-4 mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <BankCard />
      </motion.div>

      {/* Card Label */}
      <p className="text-center text-gray-400 text-lg mb-4 italic">Cartão 1</p>

      {/* Options */}
      <div className="flex-1 px-4 border-t border-gray-200 pt-4">
        <div className="grid grid-cols-3 gap-3">
          {/* TRANSFERÊNCIAS IBAN */}
          <motion.button
            onClick={onTransferIban}
            className="bg-white rounded-xl p-3 flex flex-col items-center justify-center shadow-sm border border-gray-100"
            style={{ aspectRatio: '1' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="44" height="44" viewBox="0 0 50 50" fill="none" className="mb-1">
              <path d="M12 18 L24 18 M19 13 L24 18 L19 23" stroke="#F6921E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M38 32 L26 32 M31 27 L26 32 L31 37" stroke="#F6921E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[10px] text-gray-500 text-center leading-tight font-medium">TRANSFERÊNCIAS<br/>IBAN</span>
          </motion.button>

          {/* TRANSFERÊNCIAS EXPRESS */}
          <motion.button
            onClick={onTransferIban}
            className="bg-white rounded-xl p-3 flex flex-col items-center justify-center shadow-sm border border-gray-100"
            style={{ aspectRatio: '1' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="44" height="44" viewBox="0 0 50 50" fill="none" className="mb-1">
              <path d="M8 18 L24 18" stroke="#F6921E" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M8 25 L20 25" stroke="#F6921E" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M20 14 L28 21 L20 28" stroke="#F6921E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <circle cx="38" cy="18" r="10" stroke="#F6921E" strokeWidth="2" fill="none"/>
              <text x="38" y="21" textAnchor="middle" fontSize="9" fill="#F6921E" fontWeight="bold">Kz</text>
            </svg>
            <span className="text-[10px] text-gray-500 text-center leading-tight font-medium">TRANSFERÊNCIAS<br/>EXPRESS</span>
          </motion.button>

          {/* TRANSFERÊNCIA ENTRE CARTÕES */}
          <motion.button
            className="bg-white rounded-xl p-3 flex flex-col items-center justify-center shadow-sm border border-gray-100"
            style={{ aspectRatio: '1' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="44" height="44" viewBox="0 0 50 50" fill="none" className="mb-1">
              <rect x="8" y="14" width="22" height="14" rx="2" stroke="#F6921E" strokeWidth="2" fill="none"/>
              <rect x="8" y="18" width="22" height="3" fill="#F6921E"/>
              <path d="M34 24 L40 24 M37 20 L40 24 L37 28" stroke="#F6921E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="38" cy="14" r="6" fill="#F6921E"/>
              <text x="38" y="16" textAnchor="middle" fontSize="6" fill="white" fontWeight="bold">Kz</text>
            </svg>
            <span className="text-[10px] text-gray-500 text-center leading-tight font-medium">TRANSFERÊNCIA<br/>ENTRE CARTÕES</span>
          </motion.button>

          {/* FAVORITOS */}
          <motion.button
            className="bg-white rounded-xl p-3 flex flex-col items-center justify-center shadow-sm border border-gray-100"
            style={{ aspectRatio: '1' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileTap={{ scale: 0.95 }}
          >
            <Star size={40} className="mb-1" fill="#F6921E" color="#F6921E" />
            <span className="text-[10px] text-gray-500 text-center leading-tight font-medium">FAVORITOS</span>
          </motion.button>
        </div>
      </div>
    </div>
  )
}
