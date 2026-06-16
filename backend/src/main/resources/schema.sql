-- schema.sql
-- Adopting Provided MySQL Dump Schema

SET FOREIGN_KEY_CHECKS=0;

--
-- Table structure for table `categories`
--
DROP TABLE IF EXISTS `categories`;
CREATE TABLE `categories` (
  `category_id` varchar(36) NOT NULL,
  `category_name` varchar(255) NOT NULL,
  `parent_id` varchar(36) DEFAULT NULL,
  `category_type` varchar(50) DEFAULT 'PRODUCT',
  `description` text,
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`category_id`),
  KEY `idx_parent_id` (`parent_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `consultations`
--
DROP TABLE IF EXISTS `consultations`;
CREATE TABLE `consultations` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT,
  `client_id` bigint(20) NOT NULL,
  `doctor_id` bigint(20) NOT NULL,
  `triage_summary` text,
  `consultation_type` varchar(50) DEFAULT NULL COMMENT 'CHAT, VOICE, VIDEO',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `delievery_address`
--
DROP TABLE IF EXISTS `delievery_address`;
CREATE TABLE `delievery_address` (
  `delievery_id` varchar(36) NOT NULL,
  `address` text,
  `longitude` varchar(45) DEFAULT NULL,
  `latitude` varchar(45) DEFAULT NULL,
  `delievery_type` enum('pickup','destination') DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`delievery_id`),
  KEY `idx_delievery_pickup_id` (`delievery_id`,`delievery_type`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `delievery_rider_order`
--
DROP TABLE IF EXISTS `delievery_rider_order`;
CREATE TABLE `delievery_rider_order` (
  `delievery_rider_order_id` int(11) NOT NULL AUTO_INCREMENT,
  `order_ref` varchar(36) NOT NULL,
  `rider_id` varchar(36) NOT NULL,
  `delievery_statuses` enum('accepted','on_way_to_pick_up','arrived_for_pick_up','order_picked_up','on_way_to_destination','arrived_at_destination','delievered') DEFAULT 'accepted',
  `delievery_ordercol` varchar(45) DEFAULT NULL,
  `payment_type` enum('cod','online') DEFAULT NULL,
  `cod_payment_status` enum('pending','recieved','rejected') DEFAULT NULL,
  `cod_otp_verification` enum('pending','completed','client_not_recieved') DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `updated_by` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`delievery_rider_order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `medicines`
--
DROP TABLE IF EXISTS `medicines`;
CREATE TABLE `medicines` (
  `id` varchar(36) NOT NULL,
  `name` varchar(255) NOT NULL,
  `generic_name` varchar(255) DEFAULT NULL,
  `brand_name` varchar(255) DEFAULT NULL,
  `active_salt` varchar(255) DEFAULT NULL,
  `salt_strength` varchar(100) DEFAULT NULL,
  `salt_form` varchar(255) DEFAULT NULL,
  `combination_salts` text,
  `dosage_form` varchar(100) DEFAULT NULL,
  `pack_size` varchar(100) DEFAULT NULL,
  `barcode` varchar(100) DEFAULT NULL,
  `sku` varchar(100) DEFAULT NULL,
  `category_id` varchar(36) DEFAULT NULL,
  `manufacturer_id` varchar(36) DEFAULT NULL,
  `prescription_required` tinyint(1) DEFAULT '0',
  `storage_condition` varchar(255) DEFAULT NULL,
  `side_effects` text,
  `usage_instructions` text,
  `indications` text,
  `contraindications` text,
  `avoid_drug_usage` text,
  `price` decimal(10,2) DEFAULT NULL,
  `stock_quantity` int(11) DEFAULT '0',
  `batch_number` varchar(100) DEFAULT NULL,
  `expiry_date` date DEFAULT NULL,
  `image_url` text,
  `status` tinyint(1) DEFAULT '1',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `barcode` (`barcode`),
  UNIQUE KEY `sku` (`sku`),
  KEY `idx_name_generic_name` (`name`,`generic_name`),
  KEY `idx_active_sale` (`active_salt`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `order_items`
--
DROP TABLE IF EXISTS `order_items`;
CREATE TABLE `order_items` (
  `order_item_id` varchar(36) NOT NULL,
  `order_id` varchar(36) NOT NULL,
  `order_item_type` enum('medcine','product') DEFAULT NULL,
  `item_id` varchar(36) DEFAULT NULL,
  `quantity` int(11) NOT NULL DEFAULT '1',
  `tax` decimal(10,2) NOT NULL DEFAULT '0.00',
  `unit_price` decimal(10,2) NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`order_item_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `order_prescription`
--
DROP TABLE IF EXISTS `order_prescription`;
CREATE TABLE `order_prescription` (
  `document_id` varchar(36) NOT NULL,
  `order_id` varchar(36) NOT NULL,
  `created_by` varchar(36) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `uploaded_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`order_id`,`document_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `orders`
--
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders` (
  `order_id` varchar(36) NOT NULL,
  `user_id` varchar(36) DEFAULT NULL,
  `branch_id` varchar(36) DEFAULT NULL,
  `pickup_delivery_address_id` varchar(36) DEFAULT NULL,
  `destination_delivery_address_id` varchar(36) DEFAULT NULL,
  `delivery_rider_id` varchar(36) DEFAULT NULL,
  `order_type` enum('doctor_consultancy','products') NOT NULL,
  `price` decimal(10,2) NOT NULL DEFAULT '0.00',
  `tax` decimal(10,2) NOT NULL DEFAULT '0.00',
  `delivery_fee` decimal(10,2) NOT NULL DEFAULT '0.00',
  `platform_fee` decimal(10,2) NOT NULL DEFAULT '0.00',
  `discount` decimal(10,2) NOT NULL DEFAULT '0.00',
  `total_order_amount` decimal(10,2) NOT NULL,
  `order_status` enum('pending','confirmed','processing','out_for_delivery','delivered','cancelled','refunded') DEFAULT 'pending',
  `payment_status` enum('pending','paid','failed','refunded') DEFAULT 'pending',
  `payment_method` enum('cash','card','online') DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `branches`
--
DROP TABLE IF EXISTS `branches`;
CREATE TABLE `branches` (
  `branch_id` varchar(36) NOT NULL,
  `branch_name` varchar(255) NOT NULL,
  `license_number` varchar(100) NOT NULL,
  `owner_name` varchar(255) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `address` text,
  `city` varchar(100) DEFAULT NULL,
  `province` varchar(100) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `is_24_hours` tinyint(1) DEFAULT '0',
  `status` enum('active','inactive') DEFAULT 'active',
  `branch_chain_id` varchar(36) DEFAULT NULL,
  `created_by` varchar(36) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `branchescol` varchar(45) DEFAULT NULL,
  `document_approval` enum('pending','verified','suspended') DEFAULT NULL,
  PRIMARY KEY (`branch_id`),
  UNIQUE KEY `license_number` (`license_number`),
  KEY `idx_branch_chain` (`branch_chain_id`),
  KEY `idx_branch_name` (`branch_name`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `branches_stock_price`
--
DROP TABLE IF EXISTS `branches_stock_price`;
CREATE TABLE `branches_stock_price` (
  `branch_id` varchar(36) NOT NULL,
  `medicine_id` varchar(36) NOT NULL,
  `stocks` int(11) DEFAULT '0',
  `price` decimal(10,2) DEFAULT '0.00',
  `created_by` varchar(36) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`branch_id`,`medicine_id`),
  KEY `idx_stock_medicine` (`medicine_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `branch_chain`
--
DROP TABLE IF EXISTS `branch_chain`;
CREATE TABLE `branch_chain` (
  `branch_chain_id` varchar(36) NOT NULL,
  `branch_brand_name` varchar(255) DEFAULT NULL,
  `description` text,
  `main_branch_id` varchar(45) DEFAULT NULL,
  `location` text,
  `latitude` decimal(10,8) DEFAULT NULL,
  `longitude` decimal(11,8) DEFAULT NULL,
  `address` varchar(45) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `country` varchar(100) DEFAULT NULL,
  `province` varchar(100) DEFAULT NULL,
  `created_by` varchar(36) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`branch_chain_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `branch_document`
--
DROP TABLE IF EXISTS `branch_document`;
CREATE TABLE `branch_document` (
  `branch_id` varchar(36) NOT NULL,
  `document_id` varchar(36) NOT NULL,
  `status` enum('pending','approved','rejected') DEFAULT NULL,
  `reason` text,
  `created_by` varchar(36) DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `uploaded_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`branch_id`,`document_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `prescriptions`
--
DROP TABLE IF EXISTS `prescriptions`;
CREATE TABLE `prescriptions` (
  `id` varchar(36) NOT NULL,
  `order_id` varchar(36) NOT NULL,
  `image_path` varchar(500) NOT NULL,
  `is_approved` tinyint(1) NOT NULL DEFAULT '0',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `products`
--
DROP TABLE IF EXISTS `products`;
CREATE TABLE `products` (
  `product_id` varchar(36) NOT NULL,
  `product_name` varchar(255) NOT NULL,
  `product_type` enum('MEDICINE','DEVICE','SUPPLY','WELLNESS') NOT NULL,
  `category_id` int(11) NOT NULL,
  `brand_name` varchar(255) DEFAULT NULL,
  `manufacturer` varchar(255) DEFAULT NULL,
  `description` text,
  `price` decimal(10,2) NOT NULL DEFAULT '0.00',
  `discount_price` decimal(10,2) DEFAULT NULL,
  `stock_quantity` int(11) NOT NULL DEFAULT '0',
  `image_url` text,
  `barcode` varchar(100) DEFAULT NULL,
  `is_prescription_required` tinyint(1) DEFAULT '0',
  `status` enum('ACTIVE','INACTIVE','OUT_OF_STOCK') DEFAULT 'ACTIVE',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`product_id`),
  UNIQUE KEY `barcode` (`barcode`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `schedules`
--
DROP TABLE IF EXISTS `schedules`;
CREATE TABLE `schedules` (
  `schedule_id` varchar(36) NOT NULL,
  `entity_type` enum('BRANCH','DOCTOR','CLINIC','LAB') NOT NULL,
  `entity_id` int(11) NOT NULL,
  `day_of_week` enum('MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY','SUNDAY') NOT NULL,
  `is_open` tinyint(1) DEFAULT '1',
  `opening_time` time DEFAULT NULL,
  `closing_time` time DEFAULT NULL,
  `break_start` time DEFAULT NULL,
  `break_end` time DEFAULT NULL,
  `notes` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`schedule_id`),
  UNIQUE KEY `uniq_entity_day` (`entity_type`,`entity_id`,`day_of_week`),
  KEY `idx_entity` (`entity_type`,`entity_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `users`
--
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` varchar(36) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `full_name` varchar(255) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `role` varchar(50) NOT NULL COMMENT 'SUPER_ADMIN, CHAIN_ADMIN, BRANCH_ADMIN, BRANCH_STAFF, CLIENT, DRIVER',
  `branch_id` varchar(36) DEFAULT NULL,
  `branch_chain_id` varchar(36) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'ACTIVE',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  KEY `idx_user_branch` (`branch_id`),
  KEY `idx_user_chain` (`branch_chain_id`)
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Table structure for table `client_addresses`
--
DROP TABLE IF EXISTS `client_addresses`;
CREATE TABLE `client_addresses` (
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
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

SET FOREIGN_KEY_CHECKS=1;
