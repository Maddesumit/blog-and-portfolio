'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { BlogEditor } from '@/components/admin/blog-editor'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Database } from 'lucide-react'
import Link from 'next/link'
import type { Post, UpdatePostInput } from '@/lib/types/post'

export default function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter()
    const { id } = React.use(params)
    const [post, setPost] = useState<Post | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        fetchPost()
    }, [id])

    const fetchPost = async () => {
        try {
            const { data, error } = await supabase
                .from('posts')
                .select('*')
                .eq('id', id)
                .single()

            if (error) throw error
            setPost(data)
        } catch (err) {
            console.error('Error fetching post:', err)
            alert('Failed to load post')
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async (data: UpdatePostInput, isDraft: boolean) => {
        setSaving(true)
        try {
            const { error } = await supabase
                .from('posts')
                .update(data)
                .eq('id', id)

            if (error) throw error

            alert(isDraft ? 'Draft saved successfully!' : 'Post published successfully!')
            router.push('/admin')
            router.refresh()
        } catch (err: any) {
            console.error('Error updating post:', err)
            alert('Failed to update post: ' + err.message)
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-slate-400 font-mono">Loading post...</p>
            </div>
        )
    }

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-slate-400 font-mono">Post not found</p>
            </div>
        )
    }

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="border-b border-slate-800 bg-background/80 backdrop-blur-lg sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link href="/admin">
                                <Button variant="ghost" size="sm" className="font-mono">
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back
                                </Button>
                            </Link>
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded bg-gradient-to-br from-terminal-green to-etl-blue flex items-center justify-center">
                                    <Database className="w-5 h-5 text-slate-900" />
                                </div>
                                <span className="font-mono font-bold text-lg">
                                    Edit Post
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12">
                <div className="max-w-5xl mx-auto">
                    <BlogEditor
                        initialData={{
                            title: post.title,
                            slug: post.slug,
                            content: post.content,
                            excerpt: post.excerpt || undefined,
                            cover_image_url: post.cover_image_url || undefined,
                            tags: post.tags,
                            category_id: post.category_id,
                            series_id: post.series_id,
                            series_order: post.series_order,
                            is_featured: post.is_featured,
                            display_order: post.display_order,
                            is_published: post.is_published,
                        }}
                        onSave={handleSave}
                        saving={saving}
                    />
                </div>
            </main>
        </div>
    )
}
