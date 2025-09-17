-- Insert demo users for testing
-- Note: These will be created automatically when users sign up via the trigger
-- This script is for reference and can be used to manually create test users

-- Demo Admin User
-- Email: admin@smarthealth.demo
-- Password: admin123
-- Role: admin

-- Demo Health Worker
-- Email: worker@smarthealth.demo  
-- Password: worker123
-- Role: health_worker

-- Demo Regular User
-- Email: user@smarthealth.demo
-- Password: user123
-- Role: user

-- The actual user creation will happen through the auth.users table
-- when users sign up through the application
-- The trigger will automatically create corresponding entries in public.users
