'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { BlogCard } from '@/components/blog-card'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Search, Star } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import type { Post } from '@/lib/types/post'
import { CATEGORIES, getCategoryColor } from '@/lib/utils/categories'

export default function BlogPage() {
    const [posts, setPosts] = useState<Post[]>([])
    const [featuredPosts, setFeaturedPosts] = useState<Post[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

    useEffect(() => {
        fetchPosts()
    }, [])

    const fetchPosts = async () => {
        try {
            // Fetch all published posts with category relationship
            const { data, error } = await supabase
                .from('posts')
                .select(`
                    *,
                    category:categories(*)
                `)
                .eq('is_published', true)
                .order('created_at', { ascending: false })

            if (error) throw error

            // Separate featured and regular posts
            const featured = (data || [])
                .filter(post => post.is_featured)
                .sort((a, b) => (a.display_order || 0) - (b.display_order || 0))

            setFeaturedPosts(featured)
            setPosts(data || [])
        } catch (err) {
            console.error('Error fetching posts:', err)
        } finally {
            setLoading(false)
        }
    }

    // Filter posts based on search and category
    const filteredPosts = posts.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesCategory = !selectedCategory || post.category?.name === selectedCategory
        return matchesSearch && matchesCategory
    })

    // Sort: featured first (by display_order), then regular posts (by date)
    const sortedPosts = [...filteredPosts].sort((a, b) => {
        if (a.is_featured && !b.is_featured) return -1
        if (!a.is_featured && b.is_featured) return 1
        if (a.is_featured && b.is_featured) {
            return (a.display_order || 0) - (b.display_order || 0)
        }
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })

    if (loading) {
        return (
            <>
                <Navbar />
                <main className="container mx-auto px-4 py-12">
                    <p className="text-center text-slate-400 font-mono">Loading posts...</p>
                </main>
                <Footer />
            </>
        )
    }

    return (
        <>
            <Navbar />

            <main className="container mx-auto px-4 py-12">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-12">
                        <h1 className="text-5xl font-bold font-mono mb-4 gradient-text">
                            Blog
                        </h1>
                        <p className="text-slate-400 text-lg">
                            Insights on Data Engineering, Analytics, and Cloud Infrastructure
                        </p>
                    </div>

                    {/* Featured Posts Section */}
                    {featuredPosts.length > 0 && !selectedCategory && !searchQuery && (
                        <div className="mb-12">
                            <div className="flex items-center gap-2 mb-6">
                                <Star className="w-5 h-5 text-terminal-green fill-terminal-green" />
                                <h2 className="text-2xl font-bold font-mono text-terminal-green">
                                    Featured Posts
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {featuredPosts.map((post) => (
                                    <BlogCard key={post.id} post={post} />
                                ))}
                            </div>
                            <div className="border-t border-slate-800 mt-12 mb-8" />
                        </div>
                    )}

                    {/* Search and Category Filter */}
                    <div className="mb-8 space-y-4">
                        {/* Search Bar */}
                        <div className="relative max-w-md">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <Input
                                type="text"
                                placeholder="Search posts..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10 bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => setSelectedCategory(null)}
                                className={`px-4 py-2 rounded-lg font-mono text-sm transition-all ${selectedCategory === null
                                    ? 'bg-terminal-green text-slate-900 font-semibold'
                                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                                    }`}
                            >
                                All Posts
                            </button>
                            {CATEGORIES.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-2 rounded-lg font-mono text-sm transition-all border ${selectedCategory === category
                                        ? getCategoryColor(category) + ' font-semibold'
                                        : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Posts Grid */}
                    {sortedPosts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {sortedPosts.map((post) => (
                                <BlogCard key={post.id} post={post} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-slate-400 font-mono text-lg">
                                {searchQuery || selectedCategory
                                    ? 'No posts found matching your filters.'
                                    : 'No blog posts yet. Check back soon!'}
                            </p>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </>
    )
}
