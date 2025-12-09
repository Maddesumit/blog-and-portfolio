'use client'

import { usePostView } from '@/lib/hooks/use-post-view'

interface PostViewTrackerProps {
    slug: string
}

export function PostViewTracker({ slug }: PostViewTrackerProps) {
    // Check if view tracking is enabled via environment variable
    const isEnabled = process.env.NEXT_PUBLIC_ENABLE_VIEW_TRACKING !== 'false'

    if (isEnabled) {
        usePostView(slug)
    }

    return null
}
