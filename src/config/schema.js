const db=require("./db");
module.exports=async function ensureSchema(){
 await db.query(`CREATE TABLE IF NOT EXISTS customers(
 id BIGSERIAL PRIMARY KEY,full_name VARCHAR(150) NOT NULL,email VARCHAR(255) UNIQUE NOT NULL,
 phone VARCHAR(30),shipping_address TEXT,password_hash TEXT,created_at TIMESTAMPTZ DEFAULT NOW())`);
 await db.query(`ALTER TABLE customers ADD COLUMN IF NOT EXISTS password_hash TEXT`);
 await db.query(`ALTER TABLE customers ADD COLUMN IF NOT EXISTS phone VARCHAR(30)`);
 await db.query(`ALTER TABLE customers ADD COLUMN IF NOT EXISTS shipping_address TEXT`);
 await db.query(`CREATE UNIQUE INDEX IF NOT EXISTS customers_email_lower_idx ON customers(LOWER(email))`);
 await db.query(`CREATE TABLE IF NOT EXISTS products(
 id BIGSERIAL PRIMARY KEY,name VARCHAR(200) NOT NULL,slug VARCHAR(240) UNIQUE,description TEXT DEFAULT '',
 price NUMERIC(12,2) NOT NULL,compare_at_price NUMERIC(12,2),stock INTEGER NOT NULL DEFAULT 0,
 category VARCHAR(100) DEFAULT 'Essentials',image_url TEXT,is_active BOOLEAN DEFAULT TRUE,
 created_at TIMESTAMPTZ DEFAULT NOW(),updated_at TIMESTAMPTZ DEFAULT NOW())`);
 await db.query(`CREATE TABLE IF NOT EXISTS orders(
 id BIGSERIAL PRIMARY KEY,customer_id BIGINT REFERENCES customers(id),total_amount NUMERIC(12,2) NOT NULL,
 status VARCHAR(40) DEFAULT 'pending',payment_status VARCHAR(40) DEFAULT 'pending',
 shipping_address TEXT NOT NULL,created_at TIMESTAMPTZ DEFAULT NOW())`);
 await db.query(`ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method VARCHAR(20) DEFAULT 'upi'`);
 await db.query(`ALTER TABLE orders ADD COLUMN IF NOT EXISTS subtotal_amount NUMERIC(12,2)`);
 await db.query(`ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_fee NUMERIC(12,2) NOT NULL DEFAULT 0`);
 await db.query(`CREATE TABLE IF NOT EXISTS order_items(
 id BIGSERIAL PRIMARY KEY,order_id BIGINT REFERENCES orders(id) ON DELETE CASCADE,
 product_id BIGINT REFERENCES products(id) ON DELETE SET NULL,product_name VARCHAR(200) NOT NULL,
 quantity INTEGER NOT NULL,unit_price NUMERIC(12,2) NOT NULL)`);
};
