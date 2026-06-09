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
 