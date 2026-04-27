-- Update categories table for approval flow
ALTER TABLE categories ADD COLUMN approval_status enum('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'APPROVED';
ALTER TABLE categories ADD COLUMN created_by_role varchar(50) DEFAULT 'SUPER_ADMIN';
ALTER TABLE categories ADD COLUMN created_by_id varchar(36) DEFAULT NULL;

-- For existing records
UPDATE categories SET approval_status = 'APPROVED';
