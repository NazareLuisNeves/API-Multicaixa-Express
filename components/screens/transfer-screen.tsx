'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, Star, ChevronDown } from 'lucide-react'
import { BankCard } from '@/components/bank-card'

interface TransferScreenProps {
  onBack: () => void
  onSubmit: (data: { iban: string; amount: number }) => void
  initialData?: { iban: string; amount: number } | null // Nova prop para dados automáticos
}

export function TransferScreen({
  onBack,
  onSubmit,
  initialData,
}: TransferScreenProps) {
  const [iban, setIban] = useState('AO06')
  const [amount, setAmount] = useState('')

  // Formatador de moeda para Kwanza
  const formatAmount = (value: string) => {
    const cleaned = value.replace(/[^\d]/g, '')
    if (!cleaned) return ''
    const num = parseInt(cleaned, 10)
    return new Intl.NumberFormat('pt-AO', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num / 100)
  }

  // Efeito para preencher automaticamente se vierem dados da plataforma
  useEffect(() => {
    if (initialData) {
      if (initialData.iban) setIban(initialData.iban.toUpperCase())
      if (initialData.amount) {
        // Multiplicamos por 100 porque o formatAmount divide por 100 para as casas decimais
        const valueStr = (initialData.amount * 100).toString()
        setAmount(formatAmount(valueStr))
      }
    }
  }, [initialData])

  const handleSubmit = () => {
    const numericAmount =
      parseFloat(amount.replace(/[^\d.,]/g, '').replace(',', '.')) || 0
    if (iban.length >= 4 && numericAmount > 0) {
      onSubmit({ iban: iban.trim(), amount: numericAmount })
    }
  }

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
          <svg width="32" height="32" viewBox="0 0 100 100" fill="none">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <g key={i} transform={`rotate(${angle} 50 50)`}>
                <ellipse
                  cx="50"
                  cy="26"
                  rx="7"
                  ry="14"
                  fill={i % 2 === 0 ? '#C41E3A' : 'white'}
                />
              </g>
            ))}
            <circle cx="50" cy="50" r="11" fill="white" />
            <circle cx="50" cy="50" r="6" fill="#F6921E" />
          </svg>
          <span className="font-bold text-lg" style={{ color: '#8B1538' }}>
            express
          </span>
        </div>
      </div>

      <div className="py-4">
        <h2
          className="text-center text-xl font-bold italic"
          style={{ color: '#F6921E' }}
        >
          TRANSFERÊNCIA IBAN
        </h2>
      </div>

      <motion.div
        className="flex justify-center px-4 mb-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <BankCard />
      </motion.div>

      <p className="text-center text-gray-400 text-lg mb-4 italic">Cartão 1</p>

      <div className="flex-1 px-4">
        <div className="border-t border-gray-200 pt-4">
          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-2">IBAN</label>
            <input
              type="text"
              value={iban}
              onChange={(e) => setIban(e.target.value.toUpperCase())}
              placeholder="AO06"
              className="w-full h-12 px-4 bg-gray-100 rounded-lg text-gray-700 text-base focus:outline-none focus:ring-2 focus:ring-orange-400"
              readOnly={!!initialData} // Se for automático, o utilizador não deve mudar o IBAN
            />
            <div className="flex justify-end mt-2">
              <button className="text-sm text-gray-500 font-medium">
                +Favoritos
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm text-gray-600 mb-2">Valor</label>
            <div className="flex items-center">
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(formatAmount(e.target.value))}
                placeholder="0,00"
                className="flex-1 h-12 px-4 bg-gray-100 rounded-lg text-gray-700 text-base text-right focus:outline-none focus:ring-2 focus:ring-orange-400"
                readOnly={!!initialData} // Se for automático, evita erros de digitação
              />
              <span className="ml-3 text-gray-500 font-medium">Kz</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 py-4">
            <Star size={18} className="text-gray-400" />
            <span className="text-gray-400 text-sm">Adicionar Favorito</span>
            <ChevronDown size={18} className="text-gray-400" />
          </div>
        </div>
      </div>

      <div className="px-4 pb-6">
        <button
          onClick={handleSubmit}
          className="w-full h-14 rounded-lg font-semibold text-lg transition-all active:scale-95"
          style={{
            backgroundColor: 'white',
            color: '#F6921E',
            border: '2px solid #F6921E',
          }}
        >
          {initialData ? 'Confirmar Pagamento' : 'Enviar'}
        </button>
      </div>
    </div>
  )
}
