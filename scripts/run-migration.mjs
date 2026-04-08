import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

async function runMigration() {
  try {
    // Create transactions table
    await sql`
      CREATE TABLE IF NOT EXISTS transactions (
        id SERIAL PRIMARY KEY,
        iban VARCHAR(34) NOT NULL,
        amount DECIMAL(15, 2) NOT NULL,
        date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        status VARCHAR(20) DEFAULT 'completed'
      )
    `;
    console.log('Created transactions table');

    // Create account_balance table
    await sql`
      CREATE TABLE IF NOT EXISTS account_balance (
        id SERIAL PRIMARY KEY,
        balance DECIMAL(15, 2) NOT NULL DEFAULT 500000.00,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;
    console.log('Created account_balance table');

    // Check if initial balance exists
    const existing = await sql`SELECT COUNT(*) as count FROM account_balance`;
    if (parseInt(existing[0].count) === 0) {
      await sql`INSERT INTO account_balance (balance) VALUES (500000.00)`;
      console.log('Inserted initial balance of 500,000 Kz');
    } else {
      console.log('Initial balance already exists');
    }

    console.log('Migration completed successfully!');
  } catch (error) {
    console.error('Migration error:', error);
    process.exit(1);
  }
}

runMigration();
