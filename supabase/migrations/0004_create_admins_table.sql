
-- Create the admins table
CREATE TABLE admins (
  id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id),
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'admin'
);

-- Add comments to the columns
COMMENT ON COLUMN admins.id IS 'Foreign key referencing the auth.users table';
COMMENT ON COLUMN admins.email IS 'Email of the admin';
COMMENT ON COLUMN admins.role IS 'Role of the admin';
