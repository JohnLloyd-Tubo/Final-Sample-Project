-- CREATE DATABASE barangay_water_billing_db;
-- USE barangay_water_billing_db;

-- CREATE TABLE user (
--     user_id INT AUTO_INCREMENT PRIMARY KEY,
--     username VARCHAR(50) NOT NULL UNIQUE,
--     password VARCHAR(255) NOT NULL,
--     full_name VARCHAR(100) NOT NULL,
--     role ENUM('Admin','Staff') NOT NULL
-- );

-- CREATE TABLE resident (
--     resident_id INT AUTO_INCREMENT PRIMARY KEY,
--     full_name VARCHAR(100) NOT NULL,
--     address VARCHAR(150) NOT NULL,
--     contact_number VARCHAR(20),
--     meter_number INT
-- );

-- CREATE TABLE water_meter (
--     meter_id INT AUTO_INCREMENT PRIMARY KEY,
--     resident_id INT,
--     meter_number VARCHAR(50) UNIQUE,
--     status ENUM('Active','Inactive') DEFAULT 'Active',
--     
--     FOREIGN KEY (resident_id) 
--     REFERENCES resident(resident_id)
--     ON DELETE CASCADE
-- );

-- CREATE TABLE billing (
--     bill_id INT AUTO_INCREMENT PRIMARY KEY,
--     resident_id INT,
--     meter_id INT,
--     billing_month DATE,
--     water_consumption DECIMAL(10,2),
--     amount_due DECIMAL(10,2),
--     due_date DATE,
--     status ENUM('Paid','Unpaid') DEFAULT 'Unpaid',
--     
--     FOREIGN KEY (resident_id) 
--     REFERENCES resident(resident_id)
--     ON DELETE CASCADE,

--     FOREIGN KEY (meter_id) 
--     REFERENCES water_meter(meter_id)
--     ON DELETE CASCADE
-- );

-- CREATE TABLE payment (
--     payment_id INT AUTO_INCREMENT PRIMARY KEY,
--     bill_id INT,
--     payment_date DATE,
--     amount_paid DECIMAL(10,2),
--     payment_method VARCHAR(50),

--     FOREIGN KEY (bill_id)
--     REFERENCES billing(bill_id)
--     ON DELETE CASCADE
-- );

-- SELECT * FROM resident;
-- INSERT INTO resident (resident_id, full_name, address, contact_number, meter_number)
-- VALUES (1, 'Tubs, Johnny P', 'P-3 Diegas, Basilisa, DI', '09536677666', 12341234);

-- INSERT INTO resident VALUES 
-- (1, 'Tubs, Johnny P', 'P-3 Diegas, Basilisa, DI', '09536677666', 12341234);

-- Truncate resident;

-- DROP TABLE resident;
