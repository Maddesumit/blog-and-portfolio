'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Database, Plus, Edit, Trash2, LogOut, FileText } from 'lucide-react'
import type { Post } from '@/lib/types/post'

export default function AdminDashboard() {
    const router = useRouter()
    const [posts, setPosts] = useState<Post[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchPosts()
    }, [])

    const fetchPosts = async () => {
        try {
            const { data, error } = await supabase
                .from('posts')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            setPosts(data || [])
        } catch (err) {
            console.error('Error fetching posts:', err)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this post?')) return

        try {
            const { error } = await supabase
                .from('posts')
                .delete()
                .eq('id', id)

            if (error) throw error
            fetchPosts()
        } catch (err) {
            console.error('Error deleting post:', err)
            alert('Failed to delete post')
        }
    }

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.push('/admin/login')
        router.refresh()
    }

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="border-b border-slate-800 bg-background/80 backdrop-blur-lg">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded bg-gradient-to-br from-terminal-green to-etl-blue flex items-center justify-center">
                                    <Database className="w-5 h-5 text-slate-900" />
                                </div>
                                <span className="font-mono font-bold text-lg">
                                    Admin Dashboard
                                </span>
                            </div>

                            {/* Navigation Links */}
                            <nav className="hidden md:flex items-center gap-4">
                                <Link href="/admin/categories">
                                    <Button variant="ghost" size="sm" className="font-mono">
                                        Categories
                                    </Button>
                                </Link>
                                <Link href="/admin/series">
                                    <Button variant="ghost" size="sm" className="font-mono">
                                        Series
                                    </Button>
                                </Link>
                            </nav>
                        </div>

                        <div className="flex items-center gap-4">
                            <Link href="/">
                                <Button variant="outline" size="sm" className="font-mono">
                                    View Site
                                </Button>
                            </Link>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleLogout}
                                className="font-mono"
                            >
                                <LogOut className="w-4 h-4 mr-2" />
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12">
                <div className="max-w-6xl mx-auto">
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <Card>
                            <CardHeader className="pb-3">
                                <CardDescription className="font-mono">Total Posts</CardDescription>
                                <CardTitle className="text-3xl font-mono">{posts.length}</CardTitle>
                            </CardHeader>
                        </Card>
                        <Card>
                            <CardHeader className="pb-3">
                                <CardDescription className="font-mono">Published</CardDescription>
                                <CardTitle className="text-3xl font-mono text-terminal-green">
                                    {posts.filter(p => p.is_published).length}
                                </CardTitle>
                            </CardHeader>
                        </Card>
                        <Card>
                            <CardHeader className="pb-3">
                                <CardDescription className="font-mono">Drafts</CardDescription>
                                <CardTitle className="text-3xl font-mono text-slate-400">
                                    {posts.filter(p => !p.is_published).length}
                                </CardTitle>
                            </CardHeader>
                        </Card>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold font-mono">
                            <span className="text-terminal-green">{'>'}</span> All Posts
                        </h2>
                        <Link href="/admin/posts/new">
                            <Button className="bg-terminal-green text-slate-900 hover:bg-terminal-green/90 font-mono">
                                <Plus className="w-4 h-4 mr-2" />
                                Write New Blog
                            </Button>
                        </Link>
                    </div>

                    {/* Posts Table */}
                    {loading ? (
                        <Card>
                            <CardContent className="p-12 text-center">
                                <p className="text-slate-400 font-mono">Loading posts...</p>
                            </CardContent>
                        </Card>
                    ) : posts.length === 0 ? (
                        <Card>
                            <CardContent className="p-12 text-center">
                                <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                                <p className="text-slate-400 font-mono mb-4">No posts yet</p>
                                <Link href="/admin/posts/new">
                                    <Button className="bg-terminal-green text-slate-900 hover:bg-terminal-green/90 font-mono">
                                        <Plus className="w-4 h-4 mr-2" />
                                        Create Your First Post
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ) : (
                        <Card>
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="border-b border-slate-800">
                                            <tr className="text-left">
                                                <th className="p-4 font-mono text-sm text-slate-400">Title</th>
                                                <th className="p-4 font-mono text-sm text-slate-400">Status</th>
                                                <th className="p-4 font-mono text-sm text-slate-400">Date</th>
                                                <th className="p-4 font-mono text-sm text-slate-400">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {posts.map((post) => (
                                                <tr key={post.id} className="border-b border-slate-800 last:border-0 hover:bg-slate-900/30">
                                                    <td className="p-4">
                                                        <div className="font-mono">{post.title}</div>
                                                        <div className="text-sm text-slate-400 font-mono">/{post.slug}</div>
                                                    </td>
                                                    <td className="p-4">
                                                        <Badge
                                                            variant={post.is_published ? 'default' : 'secondary'}
                                                            className={`font-mono ${post.is_published
                                                                ? 'bg-terminal-green/20 text-terminal-green'
                                                                : 'bg-slate-800 text-slate-400'
                                                                }`}
                                                        >
                                                            {post.is_published ? 'Published' : 'Draft'}
                                                        </Badge>
                                                    </td>
                                                    <td className="p-4 font-mono text-sm text-slate-400">
                                                        {new Date(post.created_at).toLocaleDateString()}
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center gap-2">
                                                            <Link href={`/admin/posts/${post.id}/edit`}>
                                                                <Button variant="outline" size="sm" className="font-mono">
                                                                    <Edit className="w-4 h-4" />
                                                                </Button>
                                                            </Link>
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => handleDelete(post.id)}
                                                                className="font-mono hover:border-red-500 hover:text-red-500"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </main>
        </div>
    )
}
