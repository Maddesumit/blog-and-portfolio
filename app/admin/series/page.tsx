'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Plus, Edit, Trash2, Save, X, BookOpen } from 'lucide-react'
import Link from 'next/link'
import type { Series, CreateSeriesInput } from '@/lib/types/post'

export default function SeriesPage() {
    const router = useRouter()
    const [series, setSeries] = useState<Series[]>([])
    const [loading, setLoading] = useState(true)
    const [editingId, setEditingId] = useState<string | null>(null)
    const [formData, setFormData] = useState<CreateSeriesInput>({
        title: '',
        slug: '',
        description: '',
        cover_image_url: '',
        display_order: 0,
    })

    useEffect(() => {
        fetchSeries()
    }, [])

    const fetchSeries = async () => {
        try {
            const { data, error } = await supabase
                .from('series')
                .select('*')
                .order('display_order', { ascending: true })

            if (error) throw error
            setSeries(data || [])
        } catch (err) {
            console.error('Error fetching series:', err)
            alert('Failed to load series')
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            if (editingId) {
                // Update existing series
                const { error } = await supabase
                    .from('series')
                    .update(formData)
                    .eq('id', editingId)

                if (error) throw error
                alert('Series updated successfully!')
            } else {
                // Create new series
                const { error } = await supabase
                    .from('series')
                    .insert([formData])

                if (error) throw error
                alert('Series created successfully!')
            }

            // Reset form and refresh
            setFormData({
                title: '',
                slug: '',
                description: '',
                cover_image_url: '',
                display_order: 0,
            })
            setEditingId(null)
            fetchSeries()
        } catch (err: any) {
            console.error('Error saving series:', err)
            alert('Failed to save series: ' + err.message)
        }
    }

    const handleEdit = (s: Series) => {
        setEditingId(s.id)
        setFormData({
            title: s.title,
            slug: s.slug,
            description: s.description || '',
            cover_image_url: s.cover_image_url || '',
            display_order: s.display_order,
        })
    }

    const handleDelete = async (id: string, title: string) => {
        if (!confirm(`Are you sure you want to delete "${title}"? This cannot be undone.`)) {
            return
        }

        try {
            const { error } = await supabase
                .from('series')
                .delete()
                .eq('id', id)

            if (error) throw error
            alert('Series deleted successfully!')
            fetchSeries()
        } catch (err: any) {
            console.error('Error deleting series:', err)
            alert('Failed to delete series: ' + err.message)
        }
    }

    const handleCancel = () => {
        setEditingId(null)
        setFormData({
            title: '',
            slug: '',
            description: '',
            cover_image_url: '',
            display_order: 0,
        })
    }

    const generateSlug = (title: string) => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-slate-400 font-mono">Loading series...</p>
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
                                    Back to Dashboard
                                </Button>
                            </Link>
                            <h1 className="font-mono font-bold text-2xl gradient-text">
                                Series Management
                            </h1>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Form */}
                        <div className="space-y-6">
                            <div className="border border-slate-800 rounded-lg p-6 bg-slate-900/50">
                                <h2 className="text-xl font-bold font-mono mb-6 text-terminal-green">
                                    {editingId ? 'Edit Series' : 'Create New Series'}
                                </h2>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="text-sm font-mono text-slate-400 mb-2 block">
                                            Title *
                                        </label>
                                        <Input
                                            value={formData.title}
                                            onChange={(e) => {
                                                setFormData({
                                                    ...formData,
                                                    title: e.target.value,
                                                    slug: generateSlug(e.target.value),
                                                })
                                            }}
                                            placeholder="Getting Started with Data Engineering"
                                            className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-mono text-slate-400 mb-2 block">
                                            Slug *
                                        </label>
                                        <Input
                                            value={formData.slug}
                                            onChange={(e) =>
                                                setFormData({ ...formData, slug: e.target.value })
                                            }
                                            placeholder="getting-started-data-engineering"
                                            className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-mono text-slate-400 mb-2 block">
                                            Description
                                        </label>
                                        <Textarea
                                            value={formData.description}
                                            onChange={(e) =>
                                                setFormData({ ...formData, description: e.target.value })
                                            }
                                            placeholder="A comprehensive guide to..."
                                            rows={4}
                                            className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono resize-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-mono text-slate-400 mb-2 block">
                                            Cover Image URL
                                        </label>
                                        <Input
                                            value={formData.cover_image_url}
                                            onChange={(e) =>
                                                setFormData({ ...formData, cover_image_url: e.target.value })
                                            }
                                            placeholder="https://example.com/image.jpg"
                                            className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-sm font-mono text-slate-400 mb-2 block">
                                            Display Order
                                        </label>
                                        <Input
                                            type="number"
                                            value={formData.display_order}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    display_order: parseInt(e.target.value) || 0,
                                                })
                                            }
                                            className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                                        />
                                    </div>

                                    <div className="flex gap-2 pt-4">
                                        <Button
                                            type="submit"
                                            className="bg-terminal-green text-slate-900 hover:bg-terminal-green/90 font-mono"
                                        >
                                            <Save className="w-4 h-4 mr-2" />
                                            {editingId ? 'Update' : 'Create'} Series
                                        </Button>
                                        {editingId && (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={handleCancel}
                                                className="font-mono"
                                            >
                                                <X className="w-4 h-4 mr-2" />
                                                Cancel
                                            </Button>
                                        )}
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Series List */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold font-mono text-terminal-green">
                                All Series ({series.length})
                            </h2>

                            {series.map((s) => (
                                <div
                                    key={s.id}
                                    className="border border-slate-800 rounded-lg p-4 bg-slate-900/50 hover:border-slate-700 transition-colors"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <BookOpen className="w-5 h-5 text-terminal-green" />
                                                <h3 className="font-mono font-bold text-lg">
                                                    {s.title}
                                                </h3>
                                            </div>
                                            <p className="text-sm text-slate-400 font-mono mb-1">
                                                Slug: {s.slug}
                                            </p>
                                            {s.description && (
                                                <p className="text-sm text-slate-500 mb-2">
                                                    {s.description}
                                                </p>
                                            )}
                                            <p className="text-xs text-slate-500 font-mono">
                                                Order: {s.display_order}
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleEdit(s)}
                                                className="font-mono"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleDelete(s.id, s.title)}
                                                className="font-mono text-red-400 hover:text-red-300"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {series.length === 0 && (
                                <div className="text-center py-12 border border-slate-800 rounded-lg">
                                    <p className="text-slate-400 font-mono">
                                        No series yet. Create your first one!
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
