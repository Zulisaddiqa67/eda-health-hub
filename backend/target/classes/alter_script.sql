-- Consolidated Alter Script for EDA Health Hub
-- Run these scripts manually to update your database schema

-- 1. Update users table with hierarchy linkage and role naming
ALTER TABLE `users` 
  ADD COLUMN `pharmacy_id` varchar(36) DEFAULT NULL AFTER `role`,
  ADD COLUMN `pharmacy_chain_id` varchar(36) DEFAULT NULL AFTER `pharmacy_id`,
  MODIFY COLUMN `role` varchar(50) NOT NULL COMMENT 'SUPER_ADMIN, CHAIN_ADMIN, PHARMACY_ADMIN, PHARMACY_STAFF, CLIENT, DRIVER',
  ADD INDEX `idx_user_pharmacy` (`pharmacy_id`),
  ADD INDEX `idx_user_chain` (`pharmacy_chain_id`);

-- 2. Migrate existing role data to new naming convention
UPDATE `users` SET `role` = 'SUPER_ADMIN' WHERE `role` = 'ADMIN';
UPDATE `users` SET `role` = 'PHARMACY_ADMIN' WHERE `role` = 'PHARMACY';

-- 4. Centralized File Management System
DROP TABLE IF EXISTS `files`;
CREATE TABLE `files` (
  `file_id` varchar(36) NOT NULL,
  `file_name` varchar(255) NOT NULL,
  `original_name` varchar(255) NOT NULL,
  `file_path` varchar(500) NOT NULL,
  `file_type` varchar(100) DEFAULT NULL,
  `file_size` bigint(20) DEFAULT NULL,
  `is_public` tinyint(1) DEFAULT '0',
  `uploaded_by` varchar(36) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`file_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

ALTER TABLE `medicines` ADD COLUMN `file_id` varchar(36) DEFAULT NULL AFTER `image_url`;
ALTER TABLE `products` ADD COLUMN `file_id` varchar(36) DEFAULT NULL AFTER `image_url`;

-- 5. Fix type mismatch for product category_id
ALTER TABLE `products` MODIFY COLUMN `category_id` varchar(36) DEFAULT NULL;

-- 6. Category Approval Flow
ALTER TABLE `categories` 
  ADD COLUMN `approval_status` enum('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'APPROVED',
  ADD COLUMN `created_by_role` varchar(50) DEFAULT 'SUPER_ADMIN',
  ADD COLUMN `created_by_id` varchar(36) DEFAULT NULL;

ALTER TABLE `categories` MODIFY COLUMN `category_type` varchar(50) DEFAULT 'PRODUCT';

UPDATE `categories` SET `approval_status` = 'APPROVED' WHERE `approval_status` IS NULL;

-- 7. Unified Schedule System
DROP TABLE IF EXISTS `schedules`;
CREATE TABLE `schedules` (
  `id` varchar(36) NOT NULL,
  `entity_id` varchar(36) NOT NULL,
  `entity_type` enum('PHARMACY', 'DOCTOR') NOT NULL,
  `day_of_week` enum('MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY') NOT NULL,
  `open_time` varchar(10) DEFAULT '09:00',
  `close_time` varchar(10) DEFAULT '21:00',
  `is_closed` tinyint(1) DEFAULT '0',
  `is_24_hours` tinyint(1) DEFAULT '0',
  `is_on_call` tinyint(1) DEFAULT '0',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_schedule_entity` (`entity_id`, `entity_type`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

ALTER TABLE `pharmacies` 
  ADD COLUMN `tags` varchar(500) DEFAULT 'Pharmacy, Medical Store',
  ADD COLUMN `tax_id` varchar(100) DEFAULT NULL,
  ADD COLUMN `license_expiry_date` date DEFAULT NULL,
  ADD COLUMN `pharmacist_name` varchar(255) DEFAULT NULL,
  ADD COLUMN `pharmacist_license_number` varchar(100) DEFAULT NULL,
  ADD COLUMN `established_year` int DEFAULT NULL,
  ADD COLUMN `verification_notes` text DEFAULT NULL;

-- Link pharmacy_document to the central file management system
ALTER TABLE `pharmacy_document`
  ADD COLUMN `file_id` varchar(36) DEFAULT NULL,
  ADD COLUMN `document_type` varchar(100) DEFAULT 'LICENSE' COMMENT 'LICENSE, TAX_CERT, OWNER_ID, STORE_PHOTO';
