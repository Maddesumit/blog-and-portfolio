'use client'

import { useState, useEffect } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Typography from '@tiptap/extension-typography'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import { Color } from '@tiptap/extension-color'
import Highlight from '@tiptap/extension-highlight'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Image from '@tiptap/extension-image'
import { Markdown } from 'tiptap-markdown'
import { createLowlight } from 'lowlight'
import python from 'highlight.js/lib/languages/python'
import sql from 'highlight.js/lib/languages/sql'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { generateSlug } from '@/lib/utils/slug-generator'
import { supabase } from '@/lib/supabase/client'
import {
    Bold,
    Italic,
    Code,
    List,
    ListOrdered,
    Quote,
    Heading1,
    Heading2,
    Heading3,
    Undo,
    Redo,
    Eye,
    FileCode,
    X,
    Underline as UnderlineIcon,
    AlignLeft,
    AlignCenter,
    AlignRight,
    AlignJustify,
    Highlighter,
    Table as TableIcon,
    CheckSquare,
    ImageIcon,
    Subscript as SubscriptIcon,
    Superscript as SuperscriptIcon,
    Palette,
} from 'lucide-react'
import type { CreatePostInput, UpdatePostInput, Category, Series } from '@/lib/types/post'

// Create lowlight instance and register languages
const lowlight = createLowlight()
lowlight.register('python', python)
lowlight.register('sql', sql)
lowlight.register('javascript', javascript)
lowlight.register('typescript', typescript)

interface BlogEditorProps {
    initialData?: {
        title: string
        slug: string
        content: string
        excerpt?: string
        cover_image_url?: string
        tags?: string[]
        category_id?: string
        series_id?: string
        series_order?: number
        is_featured?: boolean
        display_order?: number
        is_published?: boolean
    }
    onSave: (data: CreatePostInput | UpdatePostInput, isDraft: boolean) => Promise<void>
    saving?: boolean
}

export function BlogEditor({ initialData, onSave, saving = false }: BlogEditorProps) {
    const [mode, setMode] = useState<'visual' | 'markdown'>('visual')
    const [title, setTitle] = useState(initialData?.title || '')
    const [slug, setSlug] = useState(initialData?.slug || '')
    const [excerpt, setExcerpt] = useState(initialData?.excerpt || '')
    const [coverImageUrl, setCoverImageUrl] = useState(initialData?.cover_image_url || '')
    const [tags, setTags] = useState<string[]>(initialData?.tags || [])
    const [categoryId, setCategoryId] = useState(initialData?.category_id || '')
    const [seriesId, setSeriesId] = useState(initialData?.series_id || '')
    const [seriesOrder, setSeriesOrder] = useState(initialData?.series_order || 1)
    const [isFeatured, setIsFeatured] = useState(initialData?.is_featured || false)
    const [displayOrder, setDisplayOrder] = useState(initialData?.display_order || 0)
    const [tagInput, setTagInput] = useState('')
    const [markdownContent, setMarkdownContent] = useState(initialData?.content || '')

    // Fetch categories and series
    const [categories, setCategories] = useState<Category[]>([])
    const [seriesList, setSeriesList] = useState<Series[]>([])

    useEffect(() => {
        fetchCategories()
        fetchSeries()
    }, [])

    const fetchCategories = async () => {
        const { data } = await supabase
            .from('categories')
            .select('*')
            .order('display_order', { ascending: true })
        setCategories(data || [])
        if (!categoryId && data && data.length > 0) {
            setCategoryId(data[0].id)
        }
    }

    const fetchSeries = async () => {
        const { data } = await supabase
            .from('series')
            .select('*')
            .order('display_order', { ascending: true })
        setSeriesList(data || [])
    }

    // Enhanced Tiptap editor with all features
    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit.configure({
                heading: {
                    levels: [1, 2, 3],
                },
            }),
            Typography,
            Markdown,
            Underline,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Subscript,
            Superscript,
            Color,
            Highlight.configure({
                multicolor: true,
            }),
            Table.configure({
                resizable: true,
            }),
            TableRow,
            TableCell,
            TableHeader,
            TaskList,
            TaskItem.configure({
                nested: true,
            }),
            Image.configure({
                inline: true,
                allowBase64: true,
            }),
            CodeBlockLowlight.configure({
                lowlight,
            }),
        ],
        content: initialData?.content || '',
        editorProps: {
            attributes: {
                class: 'prose prose-invert prose-slate max-w-none focus:outline-none min-h-[500px] p-6 border border-slate-700 rounded-lg bg-slate-900/30',
            },
        },
        onUpdate: ({ editor }) => {
            const markdown = (editor.storage.markdown as any)?.getMarkdown?.() || editor.getText()
            setMarkdownContent(markdown)
        },
    })

    useEffect(() => {
        if (!initialData && title) {
            setSlug(generateSlug(title))
        }
    }, [title, initialData])

    const handleModeSwitch = (newMode: 'visual' | 'markdown') => {
        if (newMode === 'markdown' && editor) {
            const markdown = (editor.storage.markdown as any)?.getMarkdown?.() || editor.getText()
            setMarkdownContent(markdown)
        } else if (newMode === 'visual' && editor) {
            editor.commands.setContent(markdownContent)
        }
        setMode(newMode)
    }

    const handleAddTag = () => {
        if (tagInput.trim() && !tags.includes(tagInput.trim())) {
            setTags([...tags, tagInput.trim()])
            setTagInput('')
        }
    }

    const handleRemoveTag = (tagToRemove: string) => {
        setTags(tags.filter(tag => tag !== tagToRemove))
    }

    const handleSave = async (isDraft: boolean) => {
        const content = mode === 'visual' && editor
            ? ((editor.storage.markdown as any)?.getMarkdown?.() || editor.getText())
            : markdownContent

        const postData: CreatePostInput | UpdatePostInput = {
            title,
            slug,
            content,
            excerpt: excerpt || undefined,
            cover_image_url: coverImageUrl || undefined,
            tags,
            category_id: categoryId || undefined,
            series_id: seriesId || undefined,
            series_order: seriesId ? seriesOrder : undefined,
            is_featured: isFeatured,
            display_order: displayOrder,
            is_published: !isDraft,
        }

        await onSave(postData, isDraft)
    }

    const addImage = () => {
        const url = window.prompt('Enter image URL:')
        if (url && editor) {
            editor.chain().focus().setImage({ src: url }).run()
        }
    }

    const addTable = () => {
        if (editor) {
            editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
        }
    }

    if (!editor) {
        return <div className="text-center py-12 text-slate-400 font-mono">Loading editor...</div>
    }

    return (
        <div className="space-y-6">
            {/* Mode Toggle */}
            <div className="flex items-center gap-2 p-1 bg-slate-900/50 rounded-lg border border-slate-800 w-fit">
                <Button
                    variant={mode === 'visual' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => handleModeSwitch('visual')}
                    className={`font-mono ${mode === 'visual' ? 'bg-terminal-green text-slate-900' : ''}`}
                >
                    <Eye className="w-4 h-4 mr-2" />
                    Visual Editor
                </Button>
                <Button
                    variant={mode === 'markdown' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => handleModeSwitch('markdown')}
                    className={`font-mono ${mode === 'markdown' ? 'bg-terminal-green text-slate-900' : ''}`}
                >
                    <FileCode className="w-4 h-4 mr-2" />
                    Markdown
                </Button>
            </div>

            {/* Metadata Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-mono text-slate-400">Title *</label>
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter post title..."
                        className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-mono text-slate-400">Slug *</label>
                    <Input
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                        placeholder="url-friendly-slug"
                        className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                        required
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-mono text-slate-400">Cover Image URL</label>
                <Input
                    value={coverImageUrl}
                    onChange={(e) => setCoverImageUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                />
            </div>

            <div className="space-y-2">
                <label className="text-sm font-mono text-slate-400">Excerpt</label>
                <Textarea
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Brief description of the post..."
                    rows={3}
                    className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono resize-none"
                />
            </div>

            {/* Category, Featured, Display Order */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-mono text-slate-400">Category *</label>
                    <select
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 focus:border-terminal-green rounded-md px-3 py-2 font-mono text-sm"
                    >
                        <option value="">Select category...</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-mono text-slate-400">Featured Post</label>
                    <div className="flex items-center gap-2 h-10">
                        <input
                            type="checkbox"
                            checked={isFeatured}
                            onChange={(e) => setIsFeatured(e.target.checked)}
                            className="w-4 h-4 rounded border-slate-700 bg-slate-900/50 text-terminal-green focus:ring-terminal-green"
                        />
                        <span className="text-sm text-slate-400 font-mono">Mark as featured</span>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-mono text-slate-400">Display Order</label>
                    <Input
                        type="number"
                        value={displayOrder}
                        onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 0)}
                        placeholder="0"
                        className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                    />
                </div>
            </div>

            {/* Series Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border border-slate-800 rounded-lg bg-slate-900/30">
                <div className="space-y-2">
                    <label className="text-sm font-mono text-slate-400">Series (Optional)</label>
                    <select
                        value={seriesId}
                        onChange={(e) => setSeriesId(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 focus:border-terminal-green rounded-md px-3 py-2 font-mono text-sm"
                    >
                        <option value="">No series</option>
                        {seriesList.map((s) => (
                            <option key={s.id} value={s.id}>
                                {s.title}
                            </option>
                        ))}
                    </select>
                </div>

                {seriesId && (
                    <div className="space-y-2">
                        <label className="text-sm font-mono text-slate-400">Part Number</label>
                        <Input
                            type="number"
                            value={seriesOrder}
                            onChange={(e) => setSeriesOrder(parseInt(e.target.value) || 1)}
                            placeholder="1"
                            min="1"
                            className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                        />
                    </div>
                )}
            </div>

            {/* Tags */}
            <div className="space-y-2">
                <label className="text-sm font-mono text-slate-400">Tags</label>
                <div className="flex gap-2">
                    <Input
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                        placeholder="Add a tag..."
                        className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                    />
                    <Button
                        type="button"
                        onClick={handleAddTag}
                        variant="outline"
                        className="font-mono"
                    >
                        Add
                    </Button>
                </div>
                {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                        {tags.map((tag) => (
                            <Badge
                                key={tag}
                                variant="secondary"
                                className="font-mono bg-slate-800 flex items-center gap-1"
                            >
                                #{tag}
                                <X
                                    className="w-3 h-3 cursor-pointer hover:text-red-400"
                                    onClick={() => handleRemoveTag(tag)}
                                />
                            </Badge>
                        ))}
                    </div>
                )}
            </div>

            {/* Editor Content */}
            {mode === 'visual' ? (
                <div className="space-y-4">
                    {/* Enhanced Toolbar */}
                    <div className="border border-slate-800 rounded-lg p-3 bg-slate-900/50 space-y-3">
                        {/* Row 1: Text Formatting */}
                        <div className="flex flex-wrap items-center gap-1">
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleBold().run()}
                                className={editor.isActive('bold') ? 'bg-slate-700' : ''}
                            >
                                <Bold className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleItalic().run()}
                                className={editor.isActive('italic') ? 'bg-slate-700' : ''}
                            >
                                <Italic className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleUnderline().run()}
                                className={editor.isActive('underline') ? 'bg-slate-700' : ''}
                            >
                                <UnderlineIcon className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleCode().run()}
                                className={editor.isActive('code') ? 'bg-slate-700' : ''}
                            >
                                <Code className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleHighlight().run()}
                                className={editor.isActive('highlight') ? 'bg-slate-700' : ''}
                            >
                                <Highlighter className="w-4 h-4" />
                            </Button>

                            <div className="w-px h-6 bg-slate-700 mx-1" />

                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleSubscript().run()}
                                className={editor.isActive('subscript') ? 'bg-slate-700' : ''}
                            >
                                <SubscriptIcon className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleSuperscript().run()}
                                className={editor.isActive('superscript') ? 'bg-slate-700' : ''}
                            >
                                <SuperscriptIcon className="w-4 h-4" />
                            </Button>
                        </div>

                        {/* Row 2: Headings & Lists */}
                        <div className="flex flex-wrap items-center gap-1">
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                                className={editor.isActive('heading', { level: 1 }) ? 'bg-slate-700' : ''}
                            >
                                <Heading1 className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                                className={editor.isActive('heading', { level: 2 }) ? 'bg-slate-700' : ''}
                            >
                                <Heading2 className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                                className={editor.isActive('heading', { level: 3 }) ? 'bg-slate-700' : ''}
                            >
                                <Heading3 className="w-4 h-4" />
                            </Button>

                            <div className="w-px h-6 bg-slate-700 mx-1" />

                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleBulletList().run()}
                                className={editor.isActive('bulletList') ? 'bg-slate-700' : ''}
                            >
                                <List className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                                className={editor.isActive('orderedList') ? 'bg-slate-700' : ''}
                            >
                                <ListOrdered className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleTaskList().run()}
                                className={editor.isActive('taskList') ? 'bg-slate-700' : ''}
                            >
                                <CheckSquare className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                                className={editor.isActive('blockquote') ? 'bg-slate-700' : ''}
                            >
                                <Quote className="w-4 h-4" />
                            </Button>
                        </div>

                        {/* Row 3: Alignment & Advanced */}
                        <div className="flex flex-wrap items-center gap-1">
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().setTextAlign('left').run()}
                                className={editor.isActive({ textAlign: 'left' }) ? 'bg-slate-700' : ''}
                            >
                                <AlignLeft className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().setTextAlign('center').run()}
                                className={editor.isActive({ textAlign: 'center' }) ? 'bg-slate-700' : ''}
                            >
                                <AlignCenter className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().setTextAlign('right').run()}
                                className={editor.isActive({ textAlign: 'right' }) ? 'bg-slate-700' : ''}
                            >
                                <AlignRight className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().setTextAlign('justify').run()}
                                className={editor.isActive({ textAlign: 'justify' }) ? 'bg-slate-700' : ''}
                            >
                                <AlignJustify className="w-4 h-4" />
                            </Button>

                            <div className="w-px h-6 bg-slate-700 mx-1" />

                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={addTable}
                            >
                                <TableIcon className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={addImage}
                            >
                                <ImageIcon className="w-4 h-4" />
                            </Button>

                            <div className="w-px h-6 bg-slate-700 mx-1" />

                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().undo().run()}
                                disabled={!editor.can().undo()}
                            >
                                <Undo className="w-4 h-4" />
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => editor.chain().focus().redo().run()}
                                disabled={!editor.can().redo()}
                            >
                                <Redo className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>

                    {/* Editor */}
                    <EditorContent editor={editor} />
                </div>
            ) : (
                <Textarea
                    value={markdownContent}
                    onChange={(e) => setMarkdownContent(e.target.value)}
                    placeholder="Write your markdown here..."
                    rows={20}
                    className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono resize-none"
                />
            )}

            {/* Save Buttons */}
            <div className="flex gap-4 pt-6 border-t border-slate-800">
                <Button
                    onClick={() => handleSave(true)}
                    disabled={saving || !title || !slug}
                    variant="outline"
                    className="font-mono"
                >
                    {saving ? 'Saving...' : 'Save as Draft'}
                </Button>
                <Button
                    onClick={() => handleSave(false)}
                    disabled={saving || !title || !slug}
                    className="bg-terminal-green text-slate-900 hover:bg-terminal-green/90 font-mono"
                >
                    {saving ? 'Publishing...' : 'Publish Live'}
                </Button>
            </div>
        </div>
    )
}
