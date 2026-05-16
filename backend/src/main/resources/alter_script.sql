ALTER TABLE products
ADD COLUMN product_sku VARCHAR(100) AFTER product_name,
ADD COLUMN active_salt VARCHAR(255) AFTER manufacturer,
ADD COLUMN salt_strength VARCHAR(255) AFTER active_salt,
ADD COLUMN dosage_form VARCHAR(100) AFTER salt_strength,
ADD COLUMN pack_size VARCHAR(100) AFTER dosage_form,
DROP COLUMN barcode,
DROP COLUMN price,
DROP COLUMN discount_price,
DROP COLUMN stock_quantity;


CREATE TABLE product_images (
    product_id VARCHAR(36) NOT NULL,
    file_id VARCHAR(36) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


CREATE TABLE product_variants (
    product_variant_id VARCHAR(36) PRIMARY KEY,
    product_id VARCHAR(36) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

