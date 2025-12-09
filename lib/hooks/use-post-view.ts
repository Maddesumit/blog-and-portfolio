'use client'

import { useEffect, useRef } from 'react'

export function usePostView(slug: string) {
    const hasTracked = useRef(false)

    useEffect(() => {
        // Only track once per page load
        if (hasTracked.current) return

        // Wait 5 seconds before tracking to ensure genuine read
        const timer = setTimeout(async () => {
            try {
                await fetch(`/api/posts/${slug}/view`, {
                    method: 'POST',
                })
                hasTracked.current = true
            } catch (error) {
                console.error('Failed to track view:', error)
            }
        }, 5000)

        return () => clearTimeout(timer)
    }, [slug])
}
