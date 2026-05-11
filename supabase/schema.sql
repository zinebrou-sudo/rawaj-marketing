-- ============================================================
-- RAWAJ MARKETING OS — Database Schema
-- PostgreSQL / Supabase
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- PROFILES (extends auth.users)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name   TEXT,
  role        TEXT NOT NULL DEFAULT 'employee' CHECK (role IN ('admin', 'manager', 'employee')),
  avatar_url  TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all profiles"
  ON public.profiles FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins can manage all profiles"
  ON public.profiles FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    COALESCE(NEW.raw_user_meta_data->>'role', 'employee')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- PRODUCTS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.products (
  id              UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name            TEXT NOT NULL,
  image_url       TEXT,
  sku             TEXT UNIQUE,
  total_cost      NUMERIC(12, 2) NOT NULL DEFAULT 0,
  selling_price   NUMERIC(12, 2) NOT NULL DEFAULT 0,
  stock_quantity  INTEGER NOT NULL DEFAULT 0,
  status          TEXT NOT NULL DEFAULT 'idea'
                  CHECK (status IN ('idea', 'testing', 'winning', 'scaling', 'dead')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view products"
  ON public.products FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Managers and admins can manage products"
  ON public.products FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ============================================================
-- DAILY ORDERS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.daily_orders (
  id                  UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  date                DATE NOT NULL,
  orders_received     INTEGER NOT NULL DEFAULT 0,
  orders_confirmed    INTEGER NOT NULL DEFAULT 0,
  orders_delivered    INTEGER NOT NULL DEFAULT 0,
  orders_refused      INTEGER NOT NULL DEFAULT 0,
  orders_cancelled    INTEGER NOT NULL DEFAULT 0,
  product_id          UUID REFERENCES public.products(id) ON DELETE SET NULL,
  notes               TEXT,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(date, product_id)
);

ALTER TABLE public.daily_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view daily_orders"
  ON public.daily_orders FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Managers and admins can manage daily_orders"
  ON public.daily_orders FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

-- ============================================================
-- CAMPAIGNS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.campaigns (
  id                  UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name                TEXT NOT NULL,
  product_id          UUID REFERENCES public.products(id) ON DELETE SET NULL,
  platform            TEXT NOT NULL CHECK (platform IN ('facebook', 'tiktok', 'google', 'instagram', 'snapchat', 'other')),
  budget              NUMERIC(12, 2) NOT NULL DEFAULT 0,
  amount_spent        NUMERIC(12, 2) NOT NULL DEFAULT 0,
  revenue_generated   NUMERIC(12, 2) NOT NULL DEFAULT 0,
  orders_generated    INTEGER NOT NULL DEFAULT 0,
  start_date          DATE NOT NULL,
  end_date            DATE,
  status              TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'ended')),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view campaigns"
  ON public.campaigns FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Managers and admins can manage campaigns"
  ON public.campaigns FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

-- ============================================================
-- EXPENSES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.expenses (
  id                UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name              TEXT NOT NULL,
  category          TEXT NOT NULL CHECK (category IN ('fixed', 'variable')),
  type              TEXT NOT NULL CHECK (type IN (
                      'rent', 'internet', 'salaries', 'electricity', 'software',
                      'advertising', 'delivery', 'packaging', 'other'
                    )),
  amount            NUMERIC(12, 2) NOT NULL DEFAULT 0,
  date              DATE NOT NULL,
  recurring         BOOLEAN NOT NULL DEFAULT FALSE,
  recurring_period  TEXT CHECK (recurring_period IN ('monthly', 'weekly')),
  notes             TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins and managers can view expenses"
  ON public.expenses FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

CREATE POLICY "Admins and managers can manage expenses"
  ON public.expenses FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

-- ============================================================
-- EMPLOYEES
-- ============================================================
CREATE TABLE IF NOT EXISTS public.employees (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id     UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name   TEXT NOT NULL,
  role        TEXT NOT NULL CHECK (role IN ('admin', 'manager', 'employee')),
  salary      NUMERIC(12, 2) NOT NULL DEFAULT 0,
  start_date  DATE NOT NULL,
  status      TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage employees"
  ON public.employees FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Managers can view employees"
  ON public.employees FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

-- ============================================================
-- STOCK MOVEMENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.stock_movements (
  id          UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  product_id  UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  type        TEXT NOT NULL CHECK (type IN ('in', 'out', 'adjustment')),
  quantity    INTEGER NOT NULL,
  reason      TEXT,
  date        DATE NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.stock_movements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view stock_movements"
  ON public.stock_movements FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Managers and admins can manage stock_movements"
  ON public.stock_movements FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

-- Auto-update product stock on movement
CREATE OR REPLACE FUNCTION public.apply_stock_movement()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.type = 'in' THEN
    UPDATE public.products SET stock_quantity = stock_quantity + NEW.quantity WHERE id = NEW.product_id;
  ELSIF NEW.type = 'out' THEN
    UPDATE public.products SET stock_quantity = GREATEST(stock_quantity - NEW.quantity, 0) WHERE id = NEW.product_id;
  ELSIF NEW.type = 'adjustment' THEN
    UPDATE public.products SET stock_quantity = GREATEST(stock_quantity + NEW.quantity, 0) WHERE id = NEW.product_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_stock_movement_insert
  AFTER INSERT ON public.stock_movements
  FOR EACH ROW EXECUTE FUNCTION public.apply_stock_movement();

-- ============================================================
-- COMPUTED VIEWS
-- ============================================================

-- Product performance view
CREATE OR REPLACE VIEW public.product_metrics AS
SELECT
  p.id,
  p.name,
  p.sku,
  p.total_cost,
  p.selling_price,
  p.selling_price - p.total_cost AS unit_profit,
  CASE WHEN p.selling_price > 0
    THEN ROUND(((p.selling_price - p.total_cost) / p.selling_price) * 100, 1)
    ELSE 0
  END AS profit_margin_pct,
  p.stock_quantity,
  p.status,
  COALESCE(SUM(d.orders_delivered), 0) AS total_delivered,
  COALESCE(SUM(d.orders_delivered) * (p.selling_price - p.total_cost), 0) AS total_profit
FROM public.products p
LEFT JOIN public.daily_orders d ON d.product_id = p.id
GROUP BY p.id;

-- Campaign performance view
CREATE OR REPLACE VIEW public.campaign_metrics AS
SELECT
  c.*,
  CASE WHEN c.amount_spent > 0
    THEN ROUND(c.revenue_generated / c.amount_spent, 2)
    ELSE 0
  END AS roas,
  CASE WHEN c.orders_generated > 0
    THEN ROUND(c.amount_spent / c.orders_generated, 2)
    ELSE 0
  END AS cpa,
  c.revenue_generated - c.amount_spent AS profit,
  CASE WHEN c.revenue_generated > c.amount_spent * 1.5 THEN TRUE ELSE FALSE END AS is_profitable
FROM public.campaigns c;

-- Monthly summary view
CREATE OR REPLACE VIEW public.monthly_summary AS
SELECT
  DATE_TRUNC('month', d.date) AS month,
  SUM(d.orders_received) AS total_received,
  SUM(d.orders_delivered) AS total_delivered,
  SUM(d.orders_refused) AS total_refused,
  CASE WHEN SUM(d.orders_received) > 0
    THEN ROUND(SUM(d.orders_delivered)::NUMERIC / SUM(d.orders_received) * 100, 1)
    ELSE 0
  END AS delivery_rate
FROM public.daily_orders d
GROUP BY DATE_TRUNC('month', d.date)
ORDER BY month DESC;

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_daily_orders_date ON public.daily_orders(date DESC);
CREATE INDEX IF NOT EXISTS idx_daily_orders_product ON public.daily_orders(product_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_product ON public.campaigns(product_id);
CREATE INDEX IF NOT EXISTS idx_campaigns_status ON public.campaigns(status);
CREATE INDEX IF NOT EXISTS idx_expenses_date ON public.expenses(date DESC);
CREATE INDEX IF NOT EXISTS idx_expenses_category ON public.expenses(category);
CREATE INDEX IF NOT EXISTS idx_stock_movements_product ON public.stock_movements(product_id);
CREATE INDEX IF NOT EXISTS idx_stock_movements_date ON public.stock_movements(date DESC);

-- ============================================================
-- SEED DATA (for development — remove in production)
-- ============================================================

-- Sample products
INSERT INTO public.products (name, sku, total_cost, selling_price, stock_quantity, status) VALUES
  ('Sac Cuir Noir', 'SCN-001', 120, 380, 45, 'scaling'),
  ('Montre Sport Pro', 'MSP-002', 280, 750, 12, 'winning'),
  ('Ceinture Marron', 'CM-003', 45, 130, 88, 'testing'),
  ('Portefeuille Slim', 'PS-004', 60, 180, 4, 'winning'),
  ('Lunettes Aviator', 'LA-005', 35, 95, 0, 'dead'),
  ('Chapeau Fedora', 'CF-006', 80, 220, 30, 'idea')
ON CONFLICT DO NOTHING;
