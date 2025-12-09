import { MetadataRoute } from 'next'
import { supabase } from '@/lib/supabase/client'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sumit.dev'

    // Fetch all published posts
    const { data: posts } = await supabase
        .from('posts')
        .select('slug, updated_at')
        .eq('is_published', true)
        .order('updated_at', { ascending: false })

    // Fetch all series
    const { data: series } = await supabase
        .from('series')
        .select('slug, updated_at')
        .order('updated_at', { ascending: false })

    // Fetch all categories
    const { data: categories } = await supabase
        .from('categories')
        .select('slug, updated_at')
        .order('updated_at', { ascending: false })

    // Static pages
    const staticPages = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 1,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 0.9,
        },
    ]

    // Blog posts
    const postPages = (posts || []).map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updated_at),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }))

    // Series pages
    const seriesPages = (series || []).map((s) => ({
        url: `${baseUrl}/series/${s.slug}`,
        lastModified: new Date(s.updated_at),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }))

    // Category pages
    const categoryPages = (categories || []).map((cat) => ({
        url: `${baseUrl}/blog/category/${cat.slug}`,
        lastModified: new Date(cat.updated_at),
        changeFrequency: 'weekly' as const,
        priority: 0.6,
    }))

    return [...staticPages, ...postPages, ...seriesPages, ...categoryPages]
}
