"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

interface ReceiptScreenProps {
  transaction: {
    id: string
    iban: string
    amount: number
    date: string
  }
  onGoHome: () => void
}

export function ReceiptScreen({ transaction, onGoHome }: ReceiptScreenProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-AO", {
      style: "decimal",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("pt-AO", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div 
        className="pt-8 pb-16 px-5 flex flex-col items-center"
        style={{ backgroundColor: '#F6921E' }}
      >
        <div className="flex items-center gap-2 mb-6">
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

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4"
        >
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-white text-xl font-bold"
        >
          Transferência Realizada!
        </motion.h1>
      </div>

      {/* Receipt Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex-1 px-5 -mt-8"
      >
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          {/* Amount */}
          <div className="p-5 border-b border-gray-100 text-center">
            <p className="text-gray-500 text-sm mb-1">Valor Transferido</p>
            <p className="text-2xl font-bold text-gray-800">
              {formatCurrency(transaction.amount)} <span className="text-lg">Kz</span>
            </p>
          </div>

          {/* Details */}
          <div className="p-5 space-y-4">
            <div className="flex justify-between items-start">
              <span className="text-gray-500 text-sm">IBAN de Destino</span>
              <span className="text-gray-800 font-mono text-sm text-right max-w-[60%] break-all">
                {transaction.iban}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500 text-sm">Data e Hora</span>
              <span className="text-gray-800 text-sm">{formatDate(transaction.date)}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500 text-sm">ID da Transação</span>
              <span className="text-gray-800 font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                {transaction.id}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500 text-sm">Estado</span>
              <span className="flex items-center gap-1.5 text-green-600 text-sm font-medium">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                Concluída
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="relative py-3">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-gray-50 rounded-r-full" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-8 bg-gray-50 rounded-l-full" />
            <div className="border-t border-dashed border-gray-300 mx-6" />
          </div>

          {/* Footer */}
          <div className="p-5 text-center">
            <p className="text-gray-400 text-xs">
              Multicaixa Express - Comprovativo de Transferência
            </p>
          </div>
        </div>
      </motion.div>

      {/* Button */}
      <div className="px-5 py-6">
        <button
          onClick={onGoHome}
          className="w-full h-14 rounded-lg font-semibold text-lg"
          style={{ 
            backgroundColor: '#F6921E',
            color: 'white'
          }}
        >
          Voltar ao Início
        </button>
      </div>
    </div>
  )
}
