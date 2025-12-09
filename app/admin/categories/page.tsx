'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Plus, Edit, Trash2, Save, X } from 'lucide-react'
import Link from 'next/link'
import type { Category, CreateCategoryInput } from '@/lib/types/post'

export default function CategoriesPage() {
    const router = useRouter()
    const [categories, setCategories] = useState<Category[]>([])
    const [loading, setLoading] = useState(true)
    const [editingId, setEditingId] = useState<string | null>(null)
    const [formData, setFormData] = useState<CreateCategoryInput>({
        name: '',
        slug: '',
        description: '',
        color: '#10b981',
        display_order: 0,
    })

    useEffect(() => {
        fetchCategories()
    }, [])

    const fetchCategories = async () => {
        try {
            const { data, error } = await supabase
                .from('categories')
                .select('*')
                .order('display_order', { ascending: true })

            if (error) throw error
            setCategories(data || [])
        } catch (err) {
            console.error('Error fetching categories:', err)
            alert('Failed to load categories')
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            if (editingId) {
                // Update existing category
                const { error } = await supabase
                    .from('categories')
                    .update(formData)
                    .eq('id', editingId)

                if (error) throw error
                alert('Category updated successfully!')
            } else {
                // Create new category
                const { error } = await supabase
                    .from('categories')
                    .insert([formData])

                if (error) throw error
                alert('Category created successfully!')
            }

            // Reset form and refresh
            setFormData({
                name: '',
                slug: '',
                description: '',
                color: '#10b981',
                display_order: 0,
            })
            setEditingId(null)
            fetchCategories()
        } catch (err: any) {
            console.error('Error saving category:', err)
            alert('Failed to save category: ' + err.message)
        }
    }

    const handleEdit = (category: Category) => {
        setEditingId(category.id)
        setFormData({
            name: category.name,
            slug: category.slug,
            description: category.description || '',
            color: category.color,
            display_order: category.display_order,
        })
    }

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete "${name}"? This cannot be undone.`)) {
            return
        }

        try {
            const { error } = await supabase
                .from('categories')
                .delete()
                .eq('id', id)

            if (error) throw error
            alert('Category deleted successfully!')
            fetchCategories()
        } catch (err: any) {
            console.error('Error deleting category:', err)
            alert('Failed to delete category: ' + err.message)
        }
    }

    const handleCancel = () => {
        setEditingId(null)
        setFormData({
            name: '',
            slug: '',
            description: '',
            color: '#10b981',
            display_order: 0,
        })
    }

    const generateSlug = (name: string) => {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-slate-400 font-mono">Loading categories...</p>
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
                                Category Management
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
                                    {editingId ? 'Edit Category' : 'Create New Category'}
                                </h2>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="text-sm font-mono text-slate-400 mb-2 block">
                                            Name *
                                        </label>
                                        <Input
                                            value={formData.name}
                                            onChange={(e) => {
                                                setFormData({
                                                    ...formData,
                                                    name: e.target.value,
                                                    slug: generateSlug(e.target.value),
                                                })
                                            }}
                                            placeholder="Data Engineering"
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
                                            placeholder="data-engineering"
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
                                            placeholder="Category description..."
                                            rows={3}
                                            className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono resize-none"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-sm font-mono text-slate-400 mb-2 block">
                                                Color
                                            </label>
                                            <div className="flex gap-2">
                                                <Input
                                                    type="color"
                                                    value={formData.color}
                                                    onChange={(e) =>
                                                        setFormData({ ...formData, color: e.target.value })
                                                    }
                                                    className="w-16 h-10 p-1 bg-slate-900/50 border-slate-700"
                                                />
                                                <Input
                                                    type="text"
                                                    value={formData.color}
                                                    onChange={(e) =>
                                                        setFormData({ ...formData, color: e.target.value })
                                                    }
                                                    placeholder="#10b981"
                                                    className="flex-1 bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                                                />
                                            </div>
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
                                    </div>

                                    <div className="flex gap-2 pt-4">
                                        <Button
                                            type="submit"
                                            className="bg-terminal-green text-slate-900 hover:bg-terminal-green/90 font-mono"
                                        >
                                            <Save className="w-4 h-4 mr-2" />
                                            {editingId ? 'Update' : 'Create'} Category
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

                        {/* Categories List */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold font-mono text-terminal-green">
                                All Categories ({categories.length})
                            </h2>

                            {categories.map((category) => (
                                <div
                                    key={category.id}
                                    className="border border-slate-800 rounded-lg p-4 bg-slate-900/50 hover:border-slate-700 transition-colors"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <div
                                                    className="w-4 h-4 rounded"
                                                    style={{ backgroundColor: category.color }}
                                                />
                                                <h3 className="font-mono font-bold text-lg">
                                                    {category.name}
                                                </h3>
                                            </div>
                                            <p className="text-sm text-slate-400 font-mono mb-1">
                                                Slug: {category.slug}
                                            </p>
                                            {category.description && (
                                                <p className="text-sm text-slate-500 mb-2">
                                                    {category.description}
                                                </p>
                                            )}
                                            <p className="text-xs text-slate-500 font-mono">
                                                Order: {category.display_order}
                                            </p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleEdit(category)}
                                                className="font-mono"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleDelete(category.id, category.name)}
                                                className="font-mono text-red-400 hover:text-red-300"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {categories.length === 0 && (
                                <div className="text-center py-12 border border-slate-800 rounded-lg">
                                    <p className="text-slate-400 font-mono">
                                        No categories yet. Create your first one!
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
