-- Product catalog enhancements: optional pricing, specifications and galleries.
ALTER TABLE products ADD COLUMN specs TEXT;
ALTER TABLE products ADD COLUMN price_on_request INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS product_images (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL,
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE INDEX IF NOT EXISTS idx_product_images_product ON product_images(product_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_product_images_url ON product_images(image_url);

-- Preserve the existing single product image as the first gallery image.
INSERT INTO product_images (id, product_id, image_url, sort_order)
SELECT lower(hex(randomblob(16))), id, image_url, 0
FROM products
WHERE image_url IS NOT NULL
  AND trim(image_url) <> ''
  AND NOT EXISTS (
    SELECT 1 FROM product_images existing WHERE existing.product_id = products.id
  );

-- Visitors who request pricing / contact details for a specific product.
-- One row per product + phone keeps repeat requests tidy while retaining a count.
CREATE TABLE IF NOT EXISTS product_enquiries (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT,
  contact_count INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (product_id, phone),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

CREATE INDEX IF NOT EXISTS idx_product_enquiries_created ON product_enquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_product_enquiries_product ON product_enquiries(product_id);

-- Repair service intake, managed from the admin panel.
CREATE TABLE IF NOT EXISTS repair_jobs (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  equipment_type TEXT NOT NULL,
  brand_model TEXT,
  issue TEXT NOT NULL,
  location TEXT,
  preferred_contact TEXT NOT NULL DEFAULT 'whatsapp',
  status TEXT NOT NULL DEFAULT 'new',
  admin_notes TEXT,
  admin_notified_at TEXT,
  customer_notified_at TEXT,
  notification_status TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_repair_jobs_created ON repair_jobs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_repair_jobs_status ON repair_jobs(status);
