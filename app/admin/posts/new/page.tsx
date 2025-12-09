'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { BlogEditor } from '@/components/admin/blog-editor'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Database } from 'lucide-react'
import Link from 'next/link'
import type { CreatePostInput } from '@/lib/types/post'

export default function NewPostPage() {
    const router = useRouter()
    const [saving, setSaving] = useState(false)

    const handleSave = async (data: CreatePostInput, isDraft: boolean) => {
        setSaving(true)
        try {
            const { error } = await supabase
                .from('posts')
                .insert([data])

            if (error) throw error

            alert(isDraft ? 'Draft saved successfully!' : 'Post published successfully!')
            router.push('/admin')
            router.refresh()
        } catch (err: any) {
            console.error('Error saving post:', err)
            alert('Failed to save post: ' + err.message)
        } finally {
            setSaving(false)
        }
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
                                    Write New Blog
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12">
                <div className="max-w-5xl mx-auto">
                    <BlogEditor onSave={handleSave} saving={saving} />
                </div>
            </main>
        </div>
    )
}
