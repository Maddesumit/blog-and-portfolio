# 🚀 Quick Supabase Database Setup

Your Supabase credentials are configured! Now you just need to create the database table.

## Step 1: Open Supabase SQL Editor

1. Go to your Supabase project: https://supabase.com/dashboard/project/hlhjdpwzzroxmauytfkt
2. Click **SQL Editor** in the left sidebar
3. Click **New Query**

## Step 2: Run the Schema

Copy the entire content from `lib/supabase/schema.sql` and paste it into the SQL Editor, then click **Run**.

Or copy this SQL directly:

```sql
-- Create posts table for blog content
CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  content TEXT NOT NULL,
  excerpt TEXT,
  cover_image_url TEXT,
  tags TEXT[] DEFAULT '{}',
  is_published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Create index on slug for faster lookups
CREATE INDEX IF NOT EXISTS idx_posts_slug ON posts(slug);

-- Create index on is_published for filtering
CREATE INDEX IF NOT EXISTS idx_posts_published ON posts(is_published);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);

-- Enable Row Level Security
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Policy: Allow public read access to published posts
CREATE POLICY "Public can view published posts"
  ON posts
  FOR SELECT
  USING (is_published = true);

-- Policy: Allow authenticated users to view all posts (for admin)
CREATE POLICY "Authenticated users can view all posts"
  ON posts
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Allow authenticated users to insert posts
CREATE POLICY "Authenticated users can insert posts"
  ON posts
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Policy: Allow authenticated users to update posts
CREATE POLICY "Authenticated users can update posts"
  ON posts
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy: Allow authenticated users to delete posts
CREATE POLICY "Authenticated users can delete posts"
  ON posts
  FOR DELETE
  TO authenticated
  USING (true);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc', NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to call the function before update
CREATE TRIGGER update_posts_updated_at
  BEFORE UPDATE ON posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

## Step 3: Verify Table Creation

1. Go to **Table Editor** in the left sidebar
2. You should see the `posts` table
3. Click on it to see the columns

## Step 4: Create Admin User

1. Go to **Authentication** → **Users** in the left sidebar
2. Click **Add User** → **Create new user**
3. Enter your email and password (e.g., `admin@example.com` / `your-secure-password`)
4. Click **Create User**

## Step 5: Test the Application

1. Visit http://localhost:3000/blog - should show "No blog posts yet"
2. Visit http://localhost:3000/admin - should redirect to login
3. Log in with your admin credentials
4. Click "Write New Blog" to create your first post!

---

**That's it!** Your portfolio platform is now fully functional. 🎉
