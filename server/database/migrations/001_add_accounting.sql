-- Add product cost and order delivery fee for accounting
ALTER TABLE products
  ADD COLUMN cost DECIMAL(10,2) NULL AFTER price;

ALTER TABLE orders
  ADD COLUMN delivery_fee DECIMAL(10,2) NOT NULL DEFAULT 0 AFTER total_amount;

-- Backfill cost with a default assumption (optional)
UPDATE products SET cost = CASE
  WHEN cost IS NULL THEN ROUND(price * 0.6, 2)
  ELSE cost
END;
