import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

async function runMigration() {
  console.log('Creating transactions table...');
  
  await sql`
    CREATE TABLE IF NOT EXISTS transactions (
      id SERIAL PRIMARY KEY,
      type VARCHAR(50) NOT NULL,
      amount DECIMAL(15, 2) NOT NULL,
      description TEXT,
      recipient_name VARCHAR(255),
      recipient_phone VARCHAR(50),
      reference VARCHAR(100),
      status VARCHAR(20) DEFAULT 'completed',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  console.log('Creating account_balance table...');
  
  await sql`
    CREATE TABLE IF NOT EXISTS account_balance (
      id SERIAL PRIMARY KEY,
      balance DECIMAL(15, 2) NOT NULL DEFAULT 500000.00,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  // Check if balance exists
  const existing = await sql`SELECT id FROM account_balance LIMIT 1`;
  
  if (existing.length === 0) {
    console.log('Inserting initial balance...');
    await sql`INSERT INTO account_balance (balance) VALUES (500000.00)`;
  }
  
  console.log('Migration completed successfully!');
}

runMigration().catch(console.error);
