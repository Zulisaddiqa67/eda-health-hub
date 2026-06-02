
alter table products
add column parent_id varchar(36);

-- Create chain_product_details table to store chain-specific product inventory and pricing
CREATE TABLE chain_product_details (
    chain_id VARCHAR(36) NOT NULL,
    product_id VARCHAR(36) NOT NULL,
    available_stocks INT NOT NULL DEFAULT 0,
    min_stocks INT NOT NULL DEFAULT 0,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    status ENUM('ACTIVE', 'INACTIVE', 'OUT_OF_STOCK') NOT NULL DEFAULT 'INACTIVE',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_by VARCHAR(36),
    PRIMARY KEY (chain_id, product_id),
    INDEX idx_chain_id (chain_id),
    INDEX idx_product_id (product_id),
    INDEX idx_status (status)
);

ALTER TABLE branches_stock_price
ADD COLUMN IF NOT EXISTS status ENUM('ACTIVE', 'INACTIVE', 'OUT_OF_STOCK') NOT NULL DEFAULT 'ACTIVE';



CREATE TABLE stock_ledger (
    ledger_id VARCHAR(36) NOT NULL PRIMARY KEY,

    product_id VARCHAR(36) NOT NULL,
    product_variant_id VARCHAR(36) DEFAULT NULL,
    branch_id VARCHAR(36) NOT NULL,
    operation_type ENUM(
        'ADD',
        'SUBTRACT',
        'SALE',
        'PURCHASE',
        'RETURN',
        'TRANSFER_IN',
        'TRANSFER_OUT',
        'ADJUSTMENT',
        'DAMAGED',
        'EXPIRED'
    ) NOT NULL,

    quantity_changed DECIMAL(10,2) NOT NULL,

    stock_before DECIMAL(10,2) NOT NULL,
    stock_after DECIMAL(10,2) NOT NULL,
    remarks TEXT DEFAULT NULL,

    created_by VARCHAR(36) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);