-- Create transactions table for Multicaixa Express
CREATE TABLE IF NOT EXISTS transactions (
  id SERIAL PRIMARY KEY,
  iban VARCHAR(34) NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  status VARCHAR(20) DEFAULT 'completed'
);

-- Create account_balance table for simulated balance
CREATE TABLE IF NOT EXISTS account_balance (
  id SERIAL PRIMARY KEY,
  balance DECIMAL(15, 2) NOT NULL DEFAULT 500000.00,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert initial balance (500,000 Kz)
INSERT INTO account_balance (balance) VALUES (500000.00)
ON CONFLICT DO NOTHING;
