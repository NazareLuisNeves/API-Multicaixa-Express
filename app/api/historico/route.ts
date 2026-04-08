import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function GET() {
  try {
    const transactions = await sql`
      SELECT id, iban, amount, date, description 
      FROM transactions 
      ORDER BY date DESC 
      LIMIT 50
    `

    return NextResponse.json({
      transactions: transactions.map((t) => ({
        id: t.id,
        iban: t.iban,
        amount: Number(t.amount),
        date: t.date,
        description: t.description,
      })),
    })
  } catch (error) {
    console.error("History fetch error:", error)
    return NextResponse.json({
      transactions: [],
    })
  }
}
