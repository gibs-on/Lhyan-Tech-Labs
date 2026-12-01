-- =======================================================
-- ENABLE RLS (only once per table)
-- =======================================================
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- =======================================================
-- SERVICES
-- =======================================================

-- Public can view all services
CREATE POLICY "Public read services"
ON services FOR SELECT
USING (TRUE);

-- Admin full access
CREATE POLICY "Admin full access services"
ON services FOR ALL TO authenticated
USING (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()))
WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()));


-- =======================================================
-- APPLICATIONS
-- (requires: applications.user_id UUID)
-- =======================================================

-- Client can create their own application
CREATE POLICY "Clients create applications"
ON applications FOR INSERT TO authenticated
WITH CHECK (id = auth.uid());

-- Client can read only their applications
CREATE POLICY "Clients read own applications"
ON applications FOR SELECT TO authenticated
USING (id = auth.uid());

-- Admin full access
CREATE POLICY "Admin full access applications"
ON applications FOR ALL TO authenticated
USING (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()))
WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()));


-- =======================================================
-- PAYMENTS
-- (requires payments.application_id links to applications.user_id)
-- =======================================================

-- Clients create payments only for their applications
CREATE POLICY "Clients create payments"
ON payments FOR INSERT TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM applications
    WHERE applications.id = payments.application_id
    AND applications.id = auth.uid()
  )
);

-- Clients read payments linked to their applications
CREATE POLICY "Clients read own payments"
ON payments FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM applications
    WHERE applications.id = payments.application_id
    AND applications.id = auth.uid()
  )
);

-- Admin full access
CREATE POLICY "Admin full access payments"
ON payments FOR ALL TO authenticated
USING (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()))
WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()));


-- =======================================================
-- ADMINS
-- =======================================================

-- Admins can view their own record
CREATE POLICY "Admin read self"
ON admins FOR SELECT TO authenticated
USING (id = auth.uid());

-- Super admin manage admins table
CREATE POLICY "Super admin full access admins"
ON admins FOR ALL TO authenticated
USING (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()))
WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()));


-- =======================================================
-- ORDERS
-- requires: orders.client_id UUID
-- =======================================================

-- Client can read only their own orders
CREATE POLICY "Clients read own orders"
ON orders FOR SELECT TO authenticated
USING (client_id = auth.uid());

-- Client can create orders for themselves only
CREATE POLICY "Clients create orders"
ON orders FOR INSERT TO authenticated
WITH CHECK (client_id = auth.uid());

-- Admin full access
CREATE POLICY "Admin full access orders"
ON orders FOR ALL TO authenticated
USING (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()))
WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()));


-- =======================================================
-- CONTRACTS
-- =======================================================

-- Clients view contracts from orders belonging to them
CREATE POLICY "Clients read own contracts"
ON contracts FOR SELECT TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM orders
    WHERE orders.id = contracts.order_id
    AND orders.client_id = auth.uid()
  )
);

-- Clients create contracts only for their orders
CREATE POLICY "Clients create contracts"
ON contracts FOR INSERT TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM orders
    WHERE orders.id = contracts.order_id
    AND orders.client_id = auth.uid()
  )
);

-- Admin full access
CREATE POLICY "Admin full access contracts"
ON contracts FOR ALL TO authenticated
USING (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()))
WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()));


-- =======================================================
-- WAITLIST
-- requires waitlist.client_id UUID
-- =======================================================

CREATE POLICY "Client join waitlist"
ON waitlist FOR INSERT TO authenticated
WITH CHECK (client_id = auth.uid());

CREATE POLICY "Admin full access waitlist"
ON waitlist FOR ALL TO authenticated
USING (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()))
WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE id = auth.uid()));


-- =======================================================
-- INDEXES
-- =======================================================
CREATE INDEX IF NOT EXISTS orders_service_id_idx ON orders (service_id);
CREATE INDEX IF NOT EXISTS orders_client_id_idx ON orders (client_id);
CREATE INDEX IF NOT EXISTS contracts_order_id_idx ON contracts (order_id);
CREATE INDEX IF NOT EXISTS waitlist_service_id_idx ON waitlist (service_id);
