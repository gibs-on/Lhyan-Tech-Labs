-- ==========================================================
-- APPLICATIONS TABLE
-- ==========================================================

-- Create applications table
CREATE TABLE applications (
  id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id),
  service_id BIGINT NOT NULL REFERENCES services(id),
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_phone TEXT NOT NULL,
  attachments JSONB,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  notes TEXT
);

-- Comments
COMMENT ON COLUMN applications.id IS 'Unique identifier for each application';
COMMENT ON COLUMN applications.service_id IS 'Foreign key referencing the services table';
COMMENT ON COLUMN applications.client_name IS 'Name of the client';
COMMENT ON COLUMN applications.client_email IS 'Email of the client';
COMMENT ON COLUMN applications.client_phone IS 'Phone number of the client';
COMMENT ON COLUMN applications.attachments IS 'JSONB array of attachment objects, e.g., [{"name": "file.pdf", "url": "..."}]';
COMMENT ON COLUMN applications.status IS 'Status of the application, e.g., pending, approved, rejected';
COMMENT ON COLUMN applications.created_at IS 'Timestamp of creation';
COMMENT ON COLUMN applications.updated_at IS 'Timestamp of last update';
COMMENT ON COLUMN applications.notes IS 'Internal notes about the application';

-- ==========================================================
-- AUTO UPDATE updated_at TRIGGER
-- ==========================================================

CREATE OR REPLACE FUNCTION trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_timestamp
BEFORE UPDATE ON applications
FOR EACH ROW
EXECUTE PROCEDURE trigger_set_timestamp();
