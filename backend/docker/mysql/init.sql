-- Create database if not exists
CREATE DATABASE IF NOT EXISTS ski_reservation;
USE ski_reservation;

-- Create admin user
INSERT INTO users (id, firstName, lastName, email, password, phone, role, isActive, createdAt, updatedAt)
VALUES (
    UUID(),
    'Admin',
    'User',
    'admin@skireserve.com',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4tbQJQhK8i', -- password: admin123
    '+1234567890',
    'admin',
    1,
    NOW(),
    NOW()
) ON DUPLICATE KEY UPDATE updatedAt = NOW();

-- Create sample equipment
INSERT INTO equipment (id, name, type, brand, model, size, status, dailyRate, description, createdAt, updatedAt)
VALUES
    (UUID(), 'Alpine Skis', 'skis', 'Salomon', 'QST 92', '170cm', 'available', 45.00, 'All-mountain skis for intermediate to advanced skiers', NOW(), NOW()),
    (UUID(), 'Ski Boots', 'boots', 'Lange', 'XT3 110', '26.5', 'available', 25.00, 'Comfortable ski boots with good flex', NOW(), NOW()),
    (UUID(), 'Ski Poles', 'poles', 'Leki', 'World Cup Racing', '120cm', 'available', 10.00, 'Lightweight racing poles', NOW(), NOW()),
    (UUID(), 'Ski Helmet', 'helmet', 'POC', 'Obex SPIN', 'M', 'available', 15.00, 'Safety helmet with MIPS technology', NOW(), NOW());

-- Create sample instructors
INSERT INTO instructors (id, firstName, lastName, email, phone, level, status, hourlyRate, bio, createdAt, updatedAt)
VALUES
    (UUID(), 'John', 'Smith', 'john.smith@skireserve.com', '+1234567891', 'expert', 'active', 75.00, 'Certified ski instructor with 10+ years of experience', NOW(), NOW()),
    (UUID(), 'Sarah', 'Johnson', 'sarah.johnson@skireserve.com', '+1234567892', 'advanced', 'active', 65.00, 'Specialized in teaching beginners and children', NOW(), NOW()),
    (UUID(), 'Mike', 'Davis', 'mike.davis@skireserve.com', '+1234567893', 'intermediate', 'active', 55.00, 'Patient instructor with great communication skills', NOW(), NOW()); 