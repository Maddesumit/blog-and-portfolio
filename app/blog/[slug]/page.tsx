import { notFound } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { MarkdownRenderer } from '@/components/markdown-renderer'
import { TableOfContents } from '@/components/table-of-contents'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { PostViewTracker } from '@/components/post-view-tracker'
import { Calendar, Clock, ArrowLeft, Eye } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import type { Post } from '@/lib/types/post'
import { generatePostMetadata } from '@/lib/utils/seo'

async function getPost(slug: string): Promise<Post | null> {
    const { data, error } = await supabase
        .from('posts')
        .select(`
            *,
            category:categories(*),
            series:series(*)
        `)
        .eq('slug', slug)
        .eq('is_published', true)
        .single()

    if (error) {
        console.error('Error fetching post:', error)
        return null
    }

    return data
}

async function getSeriesPosts(seriesId: string, currentPostId: string) {
    const { data } = await supabase
        .from('posts')
        .select('id, title, slug, series_order')
        .eq('series_id', seriesId)
        .eq('is_published', true)
        .order('series_order', { ascending: true })

    return data || []
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const post = await getPost(slug)

    if (!post) {
        return {
            title: 'Post Not Found',
        }
    }

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sumit.dev'
    const url = `${baseUrl}/blog/${slug}`

    return generatePostMetadata(post, url)
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const post = await getPost(slug)

    if (!post) {
        notFound()
    }

    const formattedDate = new Date(post.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })

    const wordCount = post.content.split(/\s+/).length
    const readingTime = Math.ceil(wordCount / 200)

    // Get series posts if this post is part of a series
    const seriesPosts = post.series_id ? await getSeriesPosts(post.series_id, post.id) : []
    const currentPostIndex = seriesPosts.findIndex(p => p.id === post.id)
    const previousPost = currentPostIndex > 0 ? seriesPosts[currentPostIndex - 1] : null
    const nextPost = currentPostIndex < seriesPosts.length - 1 ? seriesPosts[currentPostIndex + 1] : null

    return (
        <>
            <Navbar />
            <PostViewTracker slug={slug} />

            <main className="container mx-auto px-4 py-12">
                <div className="max-w-7xl mx-auto">
                    {/* Back button */}
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-slate-400 hover:text-terminal-green transition-colors font-mono mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Blog
                    </Link>

                    {/* Series Navigation (if part of series) */}
                    {post.series && (
                        <div className="mb-8 p-4 border border-terminal-green/30 rounded-lg bg-terminal-green/5">
                            <div className="flex items-center justify-between flex-wrap gap-4">
                                <div>
                                    <p className="text-sm text-slate-400 font-mono mb-1">Part of Series:</p>
                                    <Link
                                        href={`/series/${post.series.slug}`}
                                        className="text-lg font-bold font-mono text-terminal-green hover:underline"
                                    >
                                        {post.series.title}
                                    </Link>
                                    <p className="text-sm text-slate-400 font-mono mt-1">
                                        Part {currentPostIndex + 1} of {seriesPosts.length}
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    {previousPost && (
                                        <Link
                                            href={`/blog/${previousPost.slug}`}
                                            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded font-mono text-sm transition-colors"
                                        >
                                            ← Previous
                                        </Link>
                                    )}
                                    {nextPost && (
                                        <Link
                                            href={`/blog/${nextPost.slug}`}
                                            className="px-4 py-2 bg-terminal-green text-slate-900 hover:bg-terminal-green/90 rounded font-mono text-sm font-semibold transition-colors"
                                        >
                                            Next →
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-12">
                        {/* Main content */}
                        <article>
                            {/* Cover image */}
                            {post.cover_image_url && (
                                <div className="aspect-video overflow-hidden rounded-lg mb-8">
                                    <img
                                        src={post.cover_image_url}
                                        alt={post.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )}

                            {/* Header */}
                            <header className="mb-8">
                                {/* Category Badge */}
                                {post.category && (
                                    <Link href={`/blog/category/${post.category.slug}`}>
                                        <Badge
                                            className="mb-4 border font-mono"
                                            style={{
                                                backgroundColor: `${post.category.color}20`,
                                                color: post.category.color,
                                                borderColor: `${post.category.color}30`
                                            }}
                                        >
                                            {post.category.name}
                                        </Badge>
                                    </Link>
                                )}

                                <h1 className="text-5xl font-bold font-mono mb-4 gradient-text">
                                    {post.title}
                                </h1>

                                <div className="flex items-center gap-4 text-sm text-slate-400 font-mono mb-4 flex-wrap">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        <span>{formattedDate}</span>
                                    </div>
                                    <span>•</span>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4" />
                                        <span>{readingTime} min read</span>
                                    </div>
                                    {process.env.NEXT_PUBLIC_ENABLE_VIEW_TRACKING !== 'false' && (
                                        <>
                                            <span>•</span>
                                            <div className="flex items-center gap-2">
                                                <Eye className="w-4 h-4" />
                                                <span>{post.view_count || 0} views</span>
                                            </div>
                                        </>
                                    )}
                                </div>

                                {post.tags && post.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {post.tags.map((tag) => (
                                            <Badge
                                                key={tag}
                                                variant="secondary"
                                                className="font-mono bg-slate-800"
                                            >
                                                #{tag}
                                            </Badge>
                                        ))}
                                    </div>
                                )}
                            </header>

                            {/* Content */}
                            <div className="border-t border-slate-800 pt-8">
                                <MarkdownRenderer content={post.content} />
                            </div>

                            {/* Series Navigation Bottom */}
                            {post.series && (previousPost || nextPost) && (
                                <div className="mt-12 pt-8 border-t border-slate-800">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {previousPost && (
                                            <Link
                                                href={`/blog/${previousPost.slug}`}
                                                className="p-4 border border-slate-700 rounded-lg hover:border-terminal-green/50 transition-colors"
                                            >
                                                <p className="text-xs text-slate-400 font-mono mb-2">← Previous in Series</p>
                                                <p className="font-mono text-terminal-green">{previousPost.title}</p>
                                            </Link>
                                        )}
                                        {nextPost && (
                                            <Link
                                                href={`/blog/${nextPost.slug}`}
                                                className="p-4 border border-slate-700 rounded-lg hover:border-terminal-green/50 transition-colors md:ml-auto"
                                            >
                                                <p className="text-xs text-slate-400 font-mono mb-2 text-right">Next in Series →</p>
                                                <p className="font-mono text-terminal-green text-right">{nextPost.title}</p>
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            )}
                        </article>

                        {/* Sidebar - Table of Contents */}
                        <aside className="hidden lg:block">
                            <TableOfContents content={post.content} />
                        </aside>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    )
}
