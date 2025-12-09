-- Migration: Add categories and featured posts support
-- Run this in Supabase SQL Editor

-- Add new columns to posts table
ALTER TABLE posts ADD COLUMN IF NOT EXISTS category TEXT;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT FALSE;
ALTER TABLE posts ADD COLUMN IF NOT EXISTS display_order INTEGER DEFAULT 0;

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_posts_category ON posts(category);
CREATE INDEX IF NOT EXISTS idx_posts_featured ON posts(is_featured);
CREATE INDEX IF NOT EXISTS idx_posts_display_order ON posts(display_order);

-- Update existing posts to have default values
UPDATE posts SET category = 'Data Engineering' WHERE category IS NULL;
UPDATE posts SET is_featured = FALSE WHERE is_featured IS NULL;
UPDATE posts SET display_order = 0 WHERE display_order IS NULL;
