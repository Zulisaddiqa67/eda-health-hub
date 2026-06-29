-- data.sql
-- Adopting Provided MySQL Dump Data

--
-- Dumping data for table `users`
--
INSERT IGNORE INTO `users` VALUES 
('1','admin@edahpharma.com','$2a$10$X7gev74BA8OkYhSS7atMoOh6vvAOGTRkGRUmhpo0ZCKndHskOoAzS','Super Admin','+22500000001','SUPER_ADMIN',NULL,NULL,'ACTIVE','2026-03-29 12:18:37','2026-04-15 06:37:55'),
('14','test_user@edah.com','$2a$10$X7gev74BA8OkYhSS7atMoOh6vvAOGTRkGRUmhpo0ZCKndHskOoAzS','Test User','+22501020304','CLIENT',NULL,NULL,'ACTIVE','2026-03-29 12:46:44','2026-04-15 06:37:55'),
('2','centrale@edahpharma.com','$2a$10$X7gev74BA8OkYhSS7atMoOh6vvAOGTRkGRUmhpo0ZCKndHskOoAzS','Centrale Branch Admin','+22507001122','BRANCH_ADMIN',NULL,NULL,'ACTIVE','2026-03-29 12:18:37','2026-04-15 06:37:55'),
('3','port@edahpharma.com','$2a$10$X7gev74BA8OkYhSS7atMoOh6vvAOGTRkGRUmhpo0ZCKndHskOoAzS','Port Branch Admin','+22501223344','BRANCH_ADMIN',NULL,NULL,'ACTIVE','2026-03-29 12:18:37','2026-04-15 06:37:55'),
('4','amara@example.com','$2a$10$X7gev74BA8OkYhSS7atMoOh6vvAOGTRkGRUmhpo0ZCKndHskOoAzS','Amara Koné','+22505556677','CLIENT',NULL,NULL,'ACTIVE','2026-03-29 12:18:37','2026-04-15 06:37:55'),
('50','new_user@example.com','$2a$10$X7gev74BA8OkYhSS7atMoOh6vvAOGTRkGRUmhpo0ZCKndHskOoAzS','New User','+22500000000','CLIENT',NULL,NULL,'ACTIVE','2026-03-29 14:05:25','2026-04-15 06:38:07'),
('62','fresh_user@example.com','$2a$10$X7gev74BA8OkYhSS7atMoOh6vvAOGTRkGRUmhpo0ZCKndHskOoAzS','Fresh User','+22500000000','CLIENT',NULL,NULL,'ACTIVE','2026-03-29 14:29:34','2026-03-29 14:29:34'),
('15','rider@edahpharma.com','$2a$10$X7gev74BA8OkYhSS7atMoOh6vvAOGTRkGRUmhpo0ZCKndHskOoAzS','Test Rider','+22509998877','RIDER',NULL,NULL,'ACTIVE','2026-03-29 12:46:44','2026-04-15 06:37:55');


--
-- Dumping data for table `categories`
--
INSERT IGNORE INTO `categories` VALUES 
('6613f79a-38a4-11f1-bf67-183d2d3b18f6','Medicines',NULL,'MEDICINE','All pharmaceutical drugs',1,'2026-04-15 13:23:47','2026-04-15 13:23:47'),
('661427be-38a4-11f1-bf67-183d2d3b18f6','Medical Devices',NULL,'DEVICE','Equipment used in healthcare',1,'2026-04-15 13:23:47','2026-04-15 13:23:47'),
('6614424d-38a4-11f1-bf67-183d2d3b18f6','Hospital Supplies',NULL,'SUPPLY','Consumables used in hospitals',1,'2026-04-15 13:23:47','2026-04-15 13:23:47'),
('66145dc6-38a4-11f1-bf67-183d2d3b18f6','Personal Care',NULL,'WELLNESS','Daily health and hygiene products',1,'2026-04-15 13:23:47','2026-04-15 13:23:47'),
('eda90618-38a4-11f1-bf67-183d2d3b18f6','Pain & Fever Relief','6613f79a-38a4-11f1-bf67-183d2d3b18f6','MEDICINE','Painkillers and fever reducers',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda90a19-38a4-11f1-bf67-183d2d3b18f6','Antibiotics','6613f79a-38a4-11f1-bf67-183d2d3b18f6','MEDICINE','Bacterial infection medicines',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda90ac8-38a4-11f1-bf67-183d2d3b18f6','Diabetes Care','6613f79a-38a4-11f1-bf67-183d2d3b18f6','MEDICINE','Blood sugar control medicines',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda90b05-38a4-11f1-bf67-183d2d3b18f6','Heart & Blood Pressure','6613f79a-38a4-11f1-bf67-183d2d3b18f6','MEDICINE','Cardiovascular medicines',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda90b40-38a4-11f1-bf67-183d2d3b18f6','Gastric & Digestion','6613f79a-38a4-11f1-bf67-183d2d3b18f6','MEDICINE','Stomach related medicines',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda90b72-38a4-11f1-bf67-183d2d3b18f6','Respiratory Care','6613f79a-38a4-11f1-bf67-183d2d3b18f6','MEDICINE','Asthma and breathing medicines',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda97bb8-38a4-11f1-bf67-183d2d3b18f6','Mobility Aids','661427be-38a4-11f1-bf67-183d2d3b18f6','DEVICE','Wheelchairs, walkers, crutches',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda97ce9-38a4-11f1-bf67-183d2d3b18f6','Diagnostic Devices','661427be-38a4-11f1-bf67-183d2d3b18f6','DEVICE','BP machines, glucometers',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda97d21-38a4-11f1-bf67-183d2d3b18f6','Respiratory Devices','661427be-38a4-11f1-bf67-183d2d3b18f6','DEVICE','Oxygen masks, nebulizers',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda97d45-38a4-11f1-bf67-183d2d3b18f6','Monitoring Devices','661427be-38a4-11f1-bf67-183d2d3b18f6','DEVICE','Pulse oximeters, ECG machines',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda9d4a5-38a4-11f1-bf67-183d2d3b18f6','Syringes & Needles','6614424d-38a4-11f1-bf67-183d2d3b18f6','SUPPLY','Injection equipment',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda9d7cb-38a4-11f1-bf67-183d2d3b18f6','IV Sets & Drips','6614424d-38a4-11f1-bf67-183d2d3b18f6','SUPPLY','Saline, dextrose sets',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda9d841-38a4-11f1-bf67-183d2d3b18f6','Bandages & Dressing','6614424d-38a4-11f1-bf67-183d2d3b18f6','SUPPLY','Wound care items',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('eda9d881-38a4-11f1-bf67-183d2d3b18f6','Gloves & PPE','6614424d-38a4-11f1-bf67-183d2d3b18f6','SUPPLY','Safety equipment',1,'2026-04-15 13:27:23','2026-04-15 13:27:23'),
('edaa1d93-38a4-11f1-bf67-183d2d3b18f6','Vitamins & Supplements','66145dc6-38a4-11f1-bf67-183d2d3b18f6','WELLNESS','Health supplements',1,'2026-04-15 13:23:47','2026-04-15 13:23:47'),
('edaa205e-38a4-11f1-bf67-183d2d3b18f6','Baby Care','66145dc6-38a4-11f1-bf67-183d2d3b18f6','WELLNESS','Baby products',1,'2026-04-15 13:23:47','2026-04-15 13:23:47'),
('edaa20cb-38a4-11f1-bf67-183d2d3b18f6','Hygiene Products','66145dc6-38a4-11f1-bf67-183d2d3b18f6','WELLNESS','Soaps, sanitizers',1,'2026-04-15 13:23:47','2026-04-15 13:23:47'),
('edaa210b-38a4-11f1-bf67-183d2d3b18f6','Sexual Wellness','66145dc6-38a4-11f1-bf67-183d2d3b18f6','WELLNESS','Condoms and related products',1,'2026-04-15 13:23:47','2026-04-15 13:23:47');
