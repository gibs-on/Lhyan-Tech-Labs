
-- Enable RLS for all tables
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

-- RLS policies for the services table
CREATE POLICY "Allow public read access to services" ON services
  FOR SELECT USING (true);

-- RLS policies for the applications table
CREATE POLICY "Allow clients to create their own applications" ON applications
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Allow clients to read their own applications" ON applications
  FOR SELECT USING (auth.uid() = (SELECT user_id FROM applications WHERE id = applications.id));

CREATE POLICY "Allow admins to read all applications" ON applications
  FOR SELECT USING (EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid()));

CREATE POLICY "Allow admins to update all applications" ON applications
  FOR UPDATE USING (EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid()));

-- RLS policies for the payments table
CREATE POLICY "Allow clients to create their own payments" ON payments
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Allow clients to read their own payments" ON payments
  FOR SELECT USING (auth.uid() = (SELECT user_id FROM applications WHERE id = payments.application_id));

CREATE POLICY "Allow admins to read all payments" ON payments
  FOR SELECT USING (EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid()));

CREATE POLICY "Allow admins to update all payments" ON payments
  FOR UPDATE USING (EXISTS (SELECT 1 FROM admins WHERE admins.id = auth.uid()));

-- RLS policies for the admins table
CREATE POLICY "Allow admins to read their own admin record" ON admins
  FOR SELECT USING (auth.uid() = id);

-- Function to get user_id from application
CREATE OR REPLACE FUNCTION get_user_id_from_application(application_id BIGINT)
RETURNS UUID AS $$
DECLARE
  user_id UUID;
BEGIN
  SELECT auth.uid() INTO user_id FROM applications WHERE id = application_id;
  RETURN user_id;
END;
$$ LANGUAGE plpgsql;

-- Add user_id column to applications table
ALTER TABLE applications ADD COLUMN user_id UUID REFERENCES auth.users(id) DEFAULT auth.uid();
COMMENT ON COLUMN applications.user_id IS 'Foreign key referencing the auth.users table';

-- Update RLS policies to use the user_id column
DROP POLICY "Allow clients to read their own applications" ON applications;
CREATE POLICY "Allow clients to read their own applications" ON applications
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY "Allow clients to read their own payments" ON payments;
CREATE POLICY "Allow clients to read their own payments" ON payments
  FOR SELECT USING (auth.uid() = (SELECT user_id FROM applications WHERE id = payments.application_id));
