"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Menu } from "lucide-react"
import { BankCard } from "@/components/bank-card"

interface DashboardScreenProps {
  onTransferPress: () => void
}

export function DashboardScreen({ onTransferPress }: DashboardScreenProps) {
  const [activeCard] = useState(0)

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div 
        className="px-4 py-3 flex items-center"
        style={{ backgroundColor: '#F6921E' }}
      >
        <button className="p-2 mr-2">
          <Menu size={24} color="white" strokeWidth={2.5} />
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

      {/* Main Content */}
      <div className="flex-1 px-4 py-5">
        {/* Cards Section Title */}
        <h2 
          className="text-center text-xl font-bold mb-4 italic"
          style={{ color: '#F6921E' }}
        >
          CARTÕES
        </h2>

        {/* Bank Card */}
        <motion.div
          className="flex justify-center mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <BankCard />
        </motion.div>

        {/* Card Label */}
        <p className="text-center text-gray-400 text-lg mb-3 italic">Cartão 1</p>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mb-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`w-2.5 h-2.5 rounded-full ${i === activeCard ? 'bg-gray-500' : 'bg-gray-300'}`}
            />
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-3 gap-3">
          {/* CARREGAMENTOS */}
          <motion.button
            className="bg-white rounded-xl p-3 flex flex-col items-center justify-center shadow-sm border border-gray-100"
            style={{ aspectRatio: '1' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="44" height="44" viewBox="0 0 50 50" fill="none" className="mb-1">
              <rect x="12" y="8" width="20" height="34" rx="3" stroke="#F6921E" strokeWidth="2" fill="none"/>
              <rect x="18" y="35" width="8" height="2" rx="1" fill="#F6921E"/>
              <path d="M22 20 L28 20 M25 17 L25 23" stroke="#F6921E" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="36" cy="14" r="8" fill="#F6921E"/>
              <text x="36" y="17" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">Kz</text>
            </svg>
            <span className="text-[10px] text-gray-500 text-center leading-tight font-medium">CARREGAMENTOS</span>
          </motion.button>

          {/* TRANSFERÊNCIAS EXPRESS */}
          <motion.button
            onClick={onTransferPress}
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

          {/* LEVANTAMENTOS SEM CARTÃO */}
          <motion.button
            className="bg-white rounded-xl p-3 flex flex-col items-center justify-center shadow-sm border border-gray-100"
            style={{ aspectRatio: '1' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="44" height="44" viewBox="0 0 50 50" fill="none" className="mb-1">
              <rect x="8" y="14" width="28" height="18" rx="2" stroke="#F6921E" strokeWidth="2" fill="none"/>
              <rect x="8" y="19" width="28" height="4" fill="#F6921E"/>
              <circle cx="38" cy="14" r="8" fill="#F6921E"/>
              <text x="38" y="17" textAnchor="middle" fontSize="8" fill="white" fontWeight="bold">Kz</text>
            </svg>
            <span className="text-[10px] text-gray-500 text-center leading-tight font-medium">LEVANTAMENTOS<br/>SEM CARTÃO</span>
          </motion.button>

          {/* PAGAMENTOS */}
          <motion.button
            className="bg-white rounded-xl p-3 flex flex-col items-center justify-center shadow-sm border border-gray-100"
            style={{ aspectRatio: '1' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="44" height="44" viewBox="0 0 50 50" fill="none" className="mb-1">
              <circle cx="20" cy="32" r="6" fill="#F6921E"/>
              <circle cx="20" cy="24" r="6" fill="#F6921E"/>
              <circle cx="20" cy="16" r="6" fill="#F6921E"/>
              <path d="M30 20 L38 20 M30 28 L38 28" stroke="#F6921E" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M34 16 L38 20 L34 24" stroke="#F6921E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
            <span className="text-[10px] text-gray-500 text-center leading-tight font-medium">PAGAMENTOS</span>
          </motion.button>

          {/* TRANSFERÊNCIAS */}
          <motion.button
            onClick={onTransferPress}
            className="bg-white rounded-xl p-3 flex flex-col items-center justify-center shadow-sm border border-gray-100"
            style={{ aspectRatio: '1' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="44" height="44" viewBox="0 0 50 50" fill="none" className="mb-1">
              <path d="M10 20 L25 20 M20 15 L25 20 L20 25" stroke="#F6921E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M40 30 L25 30 M30 25 L25 30 L30 35" stroke="#F6921E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-[10px] text-gray-500 text-center leading-tight font-medium">TRANSFERÊNCIAS</span>
          </motion.button>

          {/* COMPRAS */}
          <motion.button
            className="bg-white rounded-xl p-3 flex flex-col items-center justify-center shadow-sm border border-gray-100"
            style={{ aspectRatio: '1' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="44" height="44" viewBox="0 0 50 50" fill="none" className="mb-1">
              <rect x="10" y="10" width="30" height="30" stroke="#F6921E" strokeWidth="2" fill="none"/>
              <rect x="14" y="14" width="6" height="6" fill="#F6921E"/>
              <rect x="22" y="14" width="6" height="6" fill="#F6921E"/>
              <rect x="30" y="14" width="6" height="6" fill="#F6921E"/>
              <rect x="14" y="22" width="6" height="6" fill="#F6921E"/>
              <rect x="30" y="22" width="6" height="6" fill="#F6921E"/>
              <rect x="14" y="30" width="6" height="6" fill="#F6921E"/>
              <rect x="22" y="30" width="6" height="6" fill="#F6921E"/>
              <rect x="30" y="30" width="6" height="6" fill="#F6921E"/>
            </svg>
            <span className="text-[10px] text-gray-500 text-center leading-tight font-medium">COMPRAS</span>
          </motion.button>
        </div>
      </div>
    </div>
  )
}
