CREATE TABLE config (
    code VARCHAR(100) NOT NULL,
    value TEXT,
    UNIQUE KEY uk_config_code (code)
);
 
 
INSERT INTO config (
    code,
    value
)
VALUES (
    'PHARMA_RADIUS_CIRCLE',
    '25'
);



ALTER TABLE categories

ADD COLUMN icon VARCHAR(255) NULL AFTER description,

ADD COLUMN background VARCHAR(255) NULL AFTER icon;
 


CREATE TABLE recent_searches (
    user_id VARCHAR(36) NOT NULL,
    product_id VARCHAR(36) NOT NULL,
    searched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_user_id (user_id),
    INDEX idx_product_id (product_id),
    INDEX idx_searched_at (searched_at)
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


CREATE TABLE IF NOT EXISTS `client_addresses` (
  `id` VARCHAR(36) NOT NULL,
  `client_id` VARCHAR(36) NOT NULL,
  `type` VARCHAR(50) NOT NULL,
  `label` VARCHAR(255) DEFAULT NULL,
  `street` VARCHAR(255) NOT NULL,
  `building` VARCHAR(100) DEFAULT NULL,
  `floor` VARCHAR(50) DEFAULT NULL,
  `apt` VARCHAR(50) DEFAULT NULL,
  `area` VARCHAR(255) NOT NULL,
  `city` VARCHAR(255) DEFAULT NULL,
  `latitude` VARCHAR(45) DEFAULT NULL,
  `longitude` VARCHAR(45) DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `fk_client_addresses_client` FOREIGN KEY (`client_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


CREATE TABLE carts (
    user_id VARCHAR(36) NOT NULL,
    product_id VARCHAR(36) NOT NULL,
    pharmacy_id VARCHAR(36) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    UNIQUE KEY uk_cart_product_pharmacy (
        user_id,
        product_id,
        pharmacy_id
    ),
    
    INDEX idx_product_id (product_id),
    INDEX idx_pharmacy_id (pharmacy_id)
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
