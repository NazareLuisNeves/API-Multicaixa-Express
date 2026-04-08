import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function GET() {
  try {
    const result = await sql`
      SELECT balance, updated_at 
      FROM account_balance 
      LIMIT 1
    `

    if (result.length === 0) {
      return NextResponse.json({
        balance: 500000,
        updated_at: new Date().toISOString(),
      })
    }

    return NextResponse.json({
      balance: Number(result[0].balance),
      updated_at: result[0].updated_at,
    })
  } catch (error) {
    console.error("Balance fetch error:", error)
    // Return default balance on error
    return NextResponse.json({
      balance: 500000,
      updated_at: new Date().toISOString(),
    })
  }
}
