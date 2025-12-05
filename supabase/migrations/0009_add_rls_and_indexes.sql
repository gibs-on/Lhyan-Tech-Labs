-- Add indexes to foreign keys
CREATE INDEX ON orders (service_id);
CREATE INDEX ON orders (client_id);
CREATE INDEX ON contracts (order_id);
CREATE INDEX ON waitlist (service_id);

-- RLS Policies for orders
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated clients can view their own orders"
ON orders FOR SELECT
TO authenticated
USING (auth.uid() = client_id);

CREATE POLICY "Admins can view all orders"
ON orders FOR SELECT
TO authenticated
USING (
  (SELECT role FROM public.admins WHERE user_id = auth.uid()) = 'admin'
);

-- RLS Policies for contracts
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated clients can view their own contracts"
ON contracts FOR SELECT
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM orders
    WHERE orders.id = contracts.order_id AND orders.client_id = auth.uid()
  )
);

CREATE POLICY "Admins can view all contracts"
ON contracts FOR SELECT
TO authenticated
USING (
  (SELECT role FROM public.admins WHERE user_id = auth.uid()) = 'admin'
);

-- RLS Policies for services
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Services are publicly viewable"
ON services FOR SELECT
TO public
USING (TRUE);

-- RLS Policies for waitlist
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view all waitlist entries"
ON waitlist FOR SELECT
TO authenticated
USING (
  (SELECT role FROM public.admins WHERE user_id = auth.uid()) = 'admin'
);
