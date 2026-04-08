'use client'

import { useState, useCallback, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { SplashScreen } from '@/components/screens/splash-screen'
import { PinScreen } from '@/components/screens/pin-screen'
import { DashboardScreen } from '@/components/screens/dashboard-screen'
import { TransfersMenuScreen } from '@/components/screens/transfers-menu-screen'
import { TransferScreen } from '@/components/screens/transfer-screen'
import { ProcessingScreen } from '@/components/screens/processing-screen'
import { ReceiptScreen } from '@/components/screens/receipt-screen'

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

export default function MulticaixaApp() {
  const searchParams = useSearchParams()
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash')
  const [transactionResult, setTransactionResult] =
    useState<TransactionResult | null>(null)

  // ESTADO PARA DADOS AUTOMÁTICOS DA PLATAFORMA
  const [autoData, setAutoData] = useState<{
    iban: string
    amount: number
  } | null>(null)

  // 1. Capturar dados da URL (IBAN e Valor)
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

  // 2. Navegação entre ecrãs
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

  // 3. Submissão da Transferência (Lógica corrigida para evitar ecrã branco)
  const handleTransferSubmit = useCallback(
    async (data: { iban: string; amount: number }) => {
      setCurrentScreen('processing')

      try {
        // 1. Envia para a API local do Multicaixa (Next.js)
        const response = await fetch('/api/transferencia', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        })

        const result = await response.json()
        const referencia = searchParams.get('ref') // Pega a referência da URL

        // 2. Se a transferência correu bem, avisa o Backend do Classcash
        if (response.ok && result.transaction) {
          setTransactionResult(result.transaction)

          // AQUI ESTÁ O AVISO PARA O CLASSCASH "COLAR" O COMPROVATIVO
          if (referencia) {
            await fetch('http://localhost:3000/pagamentos/confirmar-digital', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                referencia: referencia,
                idTransacao: result.transaction.id,
                data: result.transaction.date,
              }),
            }).catch((err) =>
              console.log(
                'Classcash offline, mas pagamento processado na API.',
              ),
            )
          }
        } else {
          // Fallback caso a API falhe mas queiras mostrar o recibo no TCC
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
    [searchParams], // Adiciona searchParams aqui para ele conseguir ler a referência
  )

  const handleProcessingComplete = useCallback(() => {
    setCurrentScreen('receipt')
  }, [])

  const handleGoHome = useCallback(() => {
    setTransactionResult(null)
    if (autoData) {
      // Opcional: Redirecionar de volta para o Classcash se quiseres
      // window.location.href = "http://localhost:3001/pagamentos"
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
