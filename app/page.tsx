'use client'

import { useState, useCallback, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { SplashScreen } from '@/components/screens/splash-screen'
import { PinScreen } from '@/components/screens/pin-screen'
import { DashboardScreen } from '@/components/screens/dashboard-screen'
import { TransfersMenuScreen } from '@/components/screens/transfers-menu-screen'
import { TransferScreen } from '@/components/screens/transfer-screen'
import { ProcessingScreen } from '@/components/screens/processing-screen'
import { ReceiptScreen } from '@/components/screens/receipt-screen'

// 1. FORÇAR RENDERIZAÇÃO DINÂMICA (ESSENCIAL PARA O BUILD NA VERCEL PASSAR)
export const dynamic = 'force-dynamic'

type Screen =
  | 'splash'
  | 'pin'
  | 'dashboard'
  | 'transfers-menu'
  | 'transfer'
  | 'processing'
  | 'receipt'

interface TransactionResult {
  id: string
  iban: string
  amount: number
  date: string
}

// 2. COMPONENTE INTERNO QUE USA A LÓGICA
function MulticaixaContent() {
  const searchParams = useSearchParams()
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash')
  const [transactionResult, setTransactionResult] =
    useState<TransactionResult | null>(null)

  const [autoData, setAutoData] = useState<{
    iban: string
    amount: number
  } | null>(null)

  useEffect(() => {
    const iban = searchParams.get('iban')
    const amount = searchParams.get('valor')

    if (iban && amount) {
      setAutoData({
        iban: iban,
        amount: Number(amount),
      })
      console.log('✅ Dados da plataforma recebidos:', { iban, amount })
    }
  }, [searchParams])

  const handleSplashComplete = useCallback(() => {
    setCurrentScreen('pin')
  }, [])

  const handlePinSuccess = useCallback(() => {
    if (autoData) {
      setCurrentScreen('transfer')
    } else {
      setCurrentScreen('dashboard')
    }
  }, [autoData])

  const handleTransferPress = useCallback(() => {
    setCurrentScreen('transfers-menu')
  }, [])

  const handleTransfersMenuBack = useCallback(() => {
    setCurrentScreen('dashboard')
  }, [])

  const handleTransferIban = useCallback(() => {
    setCurrentScreen('transfer')
  }, [])

  const handleTransferBack = useCallback(() => {
    if (autoData) {
      setCurrentScreen('pin')
    } else {
      setCurrentScreen('transfers-menu')
    }
  }, [autoData])

  const handleTransferSubmit = useCallback(
    async (data: { iban: string; amount: number }) => {
      setCurrentScreen('processing')

      try {
        const response = await fetch('/api/transferencia', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        })

        const result = await response.json()
        const referencia = searchParams.get('ref')

        if (response.ok && result.transaction) {
          setTransactionResult(result.transaction)

          if (referencia) {
            // NOTA: Em produção, mude 'localhost:3000' para a URL da Vercel do ClassCash
            await fetch('http://localhost:3000/pagamentos/confirmar-digital', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                referencia: referencia,
                idTransacao: result.transaction.id,
                data: result.transaction.date,
              }),
            }).catch(() => console.log('Classcash offline.'))
          }
        } else {
          setTransactionResult({
            id: `TXN${Math.floor(Math.random() * 1000000000)}`,
            iban: data.iban,
            amount: data.amount,
            date: new Date().toISOString(),
          })
        }
      } catch (error) {
        console.error('Erro na submissão:', error)
        setTransactionResult({
          id: `TXN${Date.now()}`,
          iban: data.iban,
          amount: data.amount,
          date: new Date().toISOString(),
        })
      }
    },
    [searchParams],
  )

  const handleProcessingComplete = useCallback(() => {
    setCurrentScreen('receipt')
  }, [])

  const handleGoHome = useCallback(() => {
    setTransactionResult(null)
    if (autoData) {
      setCurrentScreen('pin')
    } else {
      setCurrentScreen('dashboard')
    }
  }, [autoData])

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl overflow-hidden">
      {currentScreen === 'splash' && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}

      {currentScreen === 'pin' && <PinScreen onSuccess={handlePinSuccess} />}

      {currentScreen === 'dashboard' && (
        <DashboardScreen onTransferPress={handleTransferPress} />
      )}

      {currentScreen === 'transfers-menu' && (
        <TransfersMenuScreen
          onBack={handleTransfersMenuBack}
          onTransferIban={handleTransferIban}
        />
      )}

      {currentScreen === 'transfer' && (
        <TransferScreen
          onBack={handleTransferBack}
          onSubmit={handleTransferSubmit}
          initialData={autoData}
        />
      )}

      {currentScreen === 'processing' && (
        <ProcessingScreen onComplete={handleProcessingComplete} />
      )}

      {currentScreen === 'receipt' && transactionResult && (
        <ReceiptScreen
          transaction={transactionResult}
          onGoHome={handleGoHome}
        />
      )}
    </div>
  )
}

// 3. EXPORT PRINCIPAL ENVOLVIDO EM SUSPENSE
export default function MulticaixaApp() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center bg-white">
          A carregar...
        </div>
      }
    >
      <MulticaixaContent />
    </Suspense>
  )
}
