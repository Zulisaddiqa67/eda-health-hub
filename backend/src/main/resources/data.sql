-- data.sql
-- Sample data for EDAH-PHARMA

-- Users (password is 'password' BCrypt hashed: $2a$10$r9bID1lTj5u.H9p7S.7K9.E9mU9hU4u2e5k8k2V0U1sW9a5S6J7uG)
-- Admin
INSERT IGNORE INTO users (email, password_hash, phone, role, status) 
VALUES ('admin@edahpharma.com', '$2a$10$r9bID1lTj5u.H9p7S.7K9.E9mU9hU4u2e5k8k2V0U1sW9a5S6J7uG', '+22500000001', 'ADMIN', 'ACTIVE');

-- Pharmacies
INSERT IGNORE INTO users (email, password_hash, phone, role, status) 
VALUES ('centrale@edahpharma.com', '$2a$10$r9bID1lTj5u.H9p7S.7K9.E9mU9hU4u2e5k8k2V0U1sW9a5S6J7uG', '+22507001122', 'PHARMACY', 'ACTIVE');
INSERT IGNORE INTO users (email, password_hash, phone, role, status) 
VALUES ('port@edahpharma.com', '$2a$10$r9bID1lTj5u.H9p7S.7K9.E9mU9hU4u2e5k8k2V0U1sW9a5S6J7uG', '+22501223344', 'PHARMACY', 'ACTIVE');

-- Client
INSERT IGNORE INTO users (email, password_hash, phone, role, status) 
VALUES ('amara@example.com', '$2a$10$r9bID1lTj5u.H9p7S.7K9.E9mU9hU4u2e5k8k2V0U1sW9a5S6J7uG', '+22505556677', 'CLIENT', 'ACTIVE');

-- Newly added test user (Email: test_user@edah.com, Password: password)
INSERT IGNORE INTO users (email, password_hash, phone, role, status) 
VALUES ('test_user@edah.com', '$2a$10$r9bID1lTj5u.H9p7S.7K9.E9mU9hU4u2e5k8k2V0U1sW9a5S6J7uG', '+22501020304', 'CLIENT', 'ACTIVE');

-- Medicines
INSERT IGNORE INTO medicines (name, price, stock_quantity, is_prescription_required) 
VALUES ('Paracetamol 500mg', 750.00, 100, 0);
INSERT IGNORE INTO medicines (name, price, stock_quantity, is_prescription_required) 
VALUES ('Amoxicilline 1g', 2500.00, 50, 1);
INSERT IGNORE INTO medicines (name, price, stock_quantity, is_prescription_required) 
VALUES ('Ibuprofène 400mg', 1200.00, 80, 0);
INSERT IGNORE INTO medicines (name, price, stock_quantity, is_prescription_required) 
VALUES ('Oméprazole 20mg', 3500.00, 30, 1);
INSERT IGNORE INTO medicines (name, price, stock_quantity, is_prescription_required) 
VALUES ('Vitamine C 500mg', 900.00, 200, 0);
INSERT IGNORE INTO medicines (name, price, stock_quantity, is_prescription_required) 
VALUES ('Doliprane 1000mg', 1100.00, 120, 0);
