-- This script helps you create an admin account
-- Run this after registering a user account

-- Method 1: Update existing user to admin (replace email with your registered email)
UPDATE users SET role = 'admin' WHERE email = 'your_email@example.com';

-- Method 2: Create a new admin user directly (optional - not recommended as password won't be hashed)
-- Better to register normally, then update role

-- Check current users and their roles
SELECT id, name, email, role FROM users;

-- Make the first user admin (if you just registered)
UPDATE users SET role = 'admin' WHERE id = 1;

