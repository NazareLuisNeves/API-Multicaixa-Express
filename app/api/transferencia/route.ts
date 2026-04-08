import { NextResponse } from 'next/server'
// Comenta estas linhas se o erro do Neon persistir no topo do arquivo
// import { sql } from "@/lib/db"
import { randomUUID } from 'crypto'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    console.log('🚀 SINAL RECEBIDO DO CLASSCASH:', body)

    const iban = body.iban || body.iban_destino
    const amount = body.valor_total || body.amount || body.valor

    // Simulação de Sucesso sem precisar do Banco de Dados por enquanto
    const transactionId = `TXN${randomUUID().slice(0, 8).toUpperCase()}`

    return NextResponse.json({
      success: true,
      message: 'Conexão estabelecida! O Next.js recebeu os dados.',
      debug: { iban, amount, transactionId },
    })
  } catch (error) {
    console.error('Erro na rota:', error)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
