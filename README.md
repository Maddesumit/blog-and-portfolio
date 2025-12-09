# Sumit's Data Engineering Portfolio

A modern, full-stack portfolio and blogging platform built with Next.js 14, featuring a custom CMS with dual-mode editing capabilities.

## 🚀 Features

### Public-Facing
- **Portfolio Homepage**: Terminal-style hero with typing animation, tech stack ticker, and project case studies
- **Blog Section**: Grid layout with search, tag filtering, and individual post pages
- **Markdown Support**: Full markdown rendering with syntax highlighting for SQL and Python
- **Data Engineering Theme**: Dark mode with slate greys, terminal green, and ETL blue accents

### Admin Dashboard (CMS)
- **Secure Authentication**: Email/password login via Supabase Auth
- **Posts Management**: View all posts with status (Draft/Published), edit, and delete
- **Dual-Mode Editor**:
  - **Visual Mode**: WYSIWYG editor with Tiptap (formatting toolbar, headings, lists, code blocks)
  - **Markdown Mode**: Raw markdown text area for direct editing
  - Real-time mode switching with content sync
- **Metadata Management**: Title, slug auto-generation, cover image, tags, excerpt
- **Draft/Publish Workflow**: Save as draft or publish live

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + Shadcn UI
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Editor**: Tiptap (WYSIWYG) + Markdown
- **Markdown Rendering**: react-markdown with rehype-highlight
- **Icons**: Lucide React
- **Fonts**: JetBrains Mono (code/headers), Inter (body)

## 📦 Installation

1. **Clone the repository**
   ```bash
   cd blog_website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Copy your project URL and API keys
   - Run the SQL schema from `lib/supabase/schema.sql` in the Supabase SQL Editor

4. **Configure environment variables**
   - Copy `env.example` to `.env.local`
   - Fill in your Supabase credentials:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
     ```

5. **Create admin user**
   - Go to Supabase Dashboard → Authentication → Users
   - Click "Add User" and create an admin account with email/password

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open the application**
   - Public site: [http://localhost:3000](http://localhost:3000)
   - Admin dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

## 📁 Project Structure

```
blog_website/
├── app/
│   ├── page.tsx                    # Portfolio homepage
│   ├── blog/
│   │   ├── page.tsx                # Blog listing
│   │   └── [slug]/page.tsx         # Individual blog post
│   └── admin/
│       ├── page.tsx                # Admin dashboard
│       ├── login/page.tsx          # Admin login
│       └── posts/
│           ├── new/page.tsx        # Create new post
│           └── [id]/edit/page.tsx  # Edit post
├── components/
│   ├── ui/                         # Shadcn UI components
│   ├── admin/
│   │   └── blog-editor.tsx         # Dual-mode editor
│   ├── hero-terminal.tsx           # Terminal animation
│   ├── tech-stack-ticker.tsx       # Tech stack carousel
│   ├── project-card.tsx            # Project case study card
│   ├── blog-card.tsx               # Blog post card
│   ├── markdown-renderer.tsx       # Markdown rendering
│   ├── table-of-contents.tsx       # Sticky TOC
│   ├── pipeline-bg.tsx             # Animated background
│   ├── navbar.tsx                  # Navigation
│   └── footer.tsx                  # Footer
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # Supabase client
│   │   ├── server.ts               # Supabase server
│   │   └── schema.sql              # Database schema
│   ├── types/
│   │   └── post.ts                 # TypeScript types
│   └── utils/
│       └── slug-generator.ts       # Slug generation
└── middleware.ts                   # Auth middleware
```

## 🎨 Design System

### Colors
- **Background**: `#0f172a` (Slate 900)
- **Terminal Green**: `#10b981` (Emerald 500)
- **ETL Blue**: `#3b82f6` (Blue 500)
- **Pipeline Accent**: `#06b6d4` (Cyan 500)

### Typography
- **Monospace**: JetBrains Mono (headers, code)
- **Sans-serif**: Inter (body text)

## 🔐 Authentication

The admin dashboard is protected by Supabase Auth. Only authenticated users can:
- Access `/admin` routes
- Create, edit, or delete blog posts
- View draft posts

## 📝 Using the CMS

### Creating a New Post
1. Log in to `/admin`
2. Click "Write New Blog"
3. Choose between Visual or Markdown mode
4. Fill in metadata (title, excerpt, tags, cover image)
5. Write your content
6. Save as Draft or Publish Live

### Editing a Post
1. Go to Admin Dashboard
2. Click Edit icon on any post
3. Make your changes
4. Save or Publish

### Dual-Mode Editor
- **Visual Mode**: Use the formatting toolbar for WYSIWYG editing
- **Markdown Mode**: Write raw markdown directly
- Switch between modes anytime - content syncs automatically

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms
- Ensure Node.js 18+ is available
- Set environment variables
- Run `npm run build && npm start`

## 📄 License

MIT

## 👤 Author

**Sumit Madde**
- Portfolio: [sumit.dev](https://sumit.dev)
- GitHub: [@sumitmadde](https://github.com/sumitmadde)

---

Built with ❤️ using Next.js and Supabase
