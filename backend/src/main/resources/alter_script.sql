CREATE TABLE config (
    code VARCHAR(100) NOT NULL,
    value TEXT,
    UNIQUE KEY uk_config_code (code)
);
 
 
INSERT INTO config (
    config_code,
    config_value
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