import { neon } from '@neondatabase/serverless'

export const sql = neon(process.env.DATABASE_URL!)

export interface Transaction {
  id: string
  iban: string
  amount: number
  date: string
  description?: string
}

export interface AccountBalance {
  balance: number
  updated_at: string
}
