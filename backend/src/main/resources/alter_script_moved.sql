ALTER TABLE pharmacies RENAME TO branches;

ALTER TABLE branches 
CHANGE pharmacy_id branch_id VARCHAR(36) NOT NULL,
CHANGE pharmacy_name branch_name VARCHAR(255) NOT NULL,
CHANGE pharmacy_chain_id chain_id VARCHAR(36);


ALTER TABLE branches 
DROP INDEX idx_pharmacy_name,
ADD INDEX idx_branch_name (branch_name);



ALTER TABLE pharmacies_stock_price RENAME TO branches_stock_price;

ALTER TABLE branches_stock_price 
CHANGE pharmacy_id branch_id VARCHAR(36) NOT NULL;



ALTER TABLE pharmacy_chain RENAME TO branch_chain;

ALTER TABLE branch_chain
CHANGE pharmacy_chain_id branch_chain_id VARCHAR(36) NOT NULL,
CHANGE pharmacy_brand_name branch_brand_name VARCHAR(255),
CHANGE main_pharmacy_id main_branch_id VARCHAR(45);



ALTER TABLE pharmacy_document RENAME TO branch_document;

ALTER TABLE branch_document 
CHANGE pharmacy_id branch_id VARCHAR(36) NOT NULL;


ALTER TABLE users CHANGE pharmacy_id branch_id VARCHAR(36);
ALTER TABLE users CHANGE pharmacy_chain_id branch_chain_id VARCHAR(36);
ALTER TABLE orders CHANGE pharmacy_id branch_id VARCHAR(36);

UPDATE users SET role = 'BRANCH_ADMIN' WHERE role = 'PHARMACY_ADMIN';



CREATE TABLE `user_otp` (
  `phone` varchar(50) NOT NULL,
  `otp` varchar(10) NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `expiry_at` datetime NOT NULL,
  `is_used` tinyint(1) DEFAULT 0,
  KEY `idx_user_id` (`phone`),
  KEY `idx_otp` (`otp`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;


ALTER TABLE users
ADD COLUMN created_by VARCHAR(36);














ALTER TABLE branch_chain RENAME TO chain;



ALTER TABLE chain 
CHANGE COLUMN branch_chain_id chain_id varchar(36);

ALTER TABLE chain 
CHANGE COLUMN branch_brand_name chain_name varchar(255);



ALTER TABLE users DROP COLUMN branch_id;





CREATE TABLE user_branches (
    user_id VARCHAR(36) NOT NULL,
    branch_id VARCHAR(36) NOT NULL,
    created_by VARCHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, branch_id)
);

-- Create indexes for better query performance
CREATE INDEX idx_user_branches_user_id ON user_branches(user_id);
CREATE INDEX idx_user_branches_branch_id ON user_branches(branch_id);




ALTER TABLE products
MODIFY COLUMN product_type VARCHAR(50);


ALTER TABLE branches_stock_price
ADD COLUMN min_stock INT DEFAULT 0,
ADD COLUMN status ENUM('ACTIVE','INACTIVE') NOT NULL DEFAULT 'ACTIVE',
ADD COLUMN is_deleted BOOLEAN NOT NULL DEFAULT FALSE;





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