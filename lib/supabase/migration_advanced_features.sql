-- =====================================================
-- COMPREHENSIVE DATABASE MIGRATION
-- Features: Categories, SEO, Views, Series
-- =====================================================

-- 1. CATEGORIES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  color TEXT DEFAULT '#10b981',
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default categories
INSERT INTO categories (name, slug, color, display_order) VALUES
  ('Data Engineering', 'data-engineering', '#10b981', 1),
  ('Data Analytics', 'data-analytics', '#3b82f6', 2),
  ('Machine Learning', 'machine-learning', '#a855f7', 3),
  ('Cloud & Infrastructure', 'cloud-infrastructure', '#06b6d4', 4),
  ('Career & Learning', 'career-learning', '#f97316', 5),
  ('Tutorials', 'tutorials', '#ec4899', 6)
ON CONFLICT (name) DO NOTHING;

-- 2. SERIES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS series (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  cover_image_url TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. POST VIEWS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS post_views (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  ip_hash TEXT,
  user_agent TEXT
);

CREATE INDEX IF NOT EXISTS idx_post_views_post_id ON post_views(post_id);
CREATE INDEX IF NOT EXISTS idx_post_views_viewed_at ON post_views(viewed_at);

-- 4. UPDATE POSTS TABLE
-- =====================================================

-- Add SEO fields
ALTER TABLE posts ADD COLUMN IF NOT EXISTS meta_title TEXT;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS meta_description TEXT;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS og_image TEXT;

-- Add view counter
ALTER TABLE posts ADD COLUMN IF NOT EXISTS view_count INTEGER DEFAULT 0;

-- Add category relationship
ALTER TABLE posts ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES categories(id);

-- Add series relationship
ALTER TABLE posts ADD COLUMN IF NOT EXISTS series_id UUID REFERENCES series(id);
ALTER TABLE posts ADD COLUMN IF NOT EXISTS series_order INTEGER;

-- 5. MIGRATE EXISTING DATA
-- =====================================================

-- Migrate existing category strings to category_id
UPDATE posts p
SET category_id = c.id
FROM categories c
WHERE p.category = c.name
AND p.category_id IS NULL;

-- Set default category for posts without one
UPDATE posts
SET category_id = (SELECT id FROM categories WHERE name = 'Data Engineering' LIMIT 1)
WHERE category_id IS NULL;

-- 6. CREATE INDEXES
-- =====================================================

CREATE INDEX IF NOT EXISTS idx_posts_category_id ON posts(category_id);
CREATE INDEX IF NOT EXISTS idx_posts_series ON posts(series_id, series_order);
CREATE INDEX IF NOT EXISTS idx_posts_view_count ON posts(view_count DESC);
CREATE INDEX IF NOT EXISTS idx_categories_display_order ON categories(display_order);
CREATE INDEX IF NOT EXISTS idx_series_display_order ON series(display_order);

-- 7. UPDATE TRIGGERS
-- =====================================================

-- Trigger for categories updated_at
CREATE OR REPLACE FUNCTION update_categories_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_categories_updated_at
  BEFORE UPDATE ON categories
  FOR EACH ROW
  EXECUTE FUNCTION update_categories_updated_at();

-- Trigger for series updated_at
CREATE OR REPLACE FUNCTION update_series_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_series_updated_at
  BEFORE UPDATE ON series
  FOR EACH ROW
  EXECUTE FUNCTION update_series_updated_at();

-- 8. ROW LEVEL SECURITY
-- =====================================================

-- Categories (public read, authenticated write)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view categories"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage categories"
  ON categories FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Series (public read, authenticated write)
ALTER TABLE series ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view series"
  ON series FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can manage series"
  ON series FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Post views (public insert, authenticated read)
ALTER TABLE post_views ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can record views"
  ON post_views FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view analytics"
  ON post_views FOR SELECT
  TO authenticated
  USING (true);

-- =====================================================
-- MIGRATION COMPLETE
-- =====================================================
-- Run this entire script in Supabase SQL Editor
-- Then restart your Next.js dev server
-- =====================================================
