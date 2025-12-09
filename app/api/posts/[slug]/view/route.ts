import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase/client'
import { createHash } from 'crypto'

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params

        // Get IP address for deduplication
        const forwarded = request.headers.get('x-forwarded-for')
        const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown'

        // Hash IP for privacy
        const ipHash = createHash('sha256').update(ip).digest('hex')

        // Get user agent
        const userAgent = request.headers.get('user-agent') || 'unknown'

        // Get post by slug
        const { data: post, error: postError } = await supabase
            .from('posts')
            .select('id')
            .eq('slug', slug)
            .eq('is_published', true)
            .single()

        if (postError || !post) {
            return NextResponse.json({ error: 'Post not found' }, { status: 404 })
        }

        // Check if this IP viewed this post in the last 24 hours
        const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()

        const { data: recentView } = await supabase
            .from('post_views')
            .select('id')
            .eq('post_id', post.id)
            .eq('ip_hash', ipHash)
            .gte('viewed_at', twentyFourHoursAgo)
            .limit(1)
            .single()

        // If already viewed recently, don't count again
        if (recentView) {
            return NextResponse.json({ message: 'View already counted' }, { status: 200 })
        }

        // Record the view
        const { error: viewError } = await supabase
            .from('post_views')
            .insert({
                post_id: post.id,
                ip_hash: ipHash,
                user_agent: userAgent
            })

        if (viewError) {
            console.error('Error recording view:', viewError)
            return NextResponse.json({ error: 'Failed to record view' }, { status: 500 })
        }

        // Increment view count on post
        const { error: updateError } = await supabase
            .from('posts')
            .update({ view_count: (post as any).view_count + 1 })
            .eq('id', post.id)

        if (updateError) {
            console.error('Error updating view count:', updateError)
        }

        return NextResponse.json({ message: 'View recorded' }, { status: 200 })

    } catch (error) {
        console.error('Error in view tracking:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
