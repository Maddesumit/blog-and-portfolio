'use client'

import Giscus from '@giscus/react'

interface GiscusCommentsProps {
    postSlug: string
}

export function GiscusComments({ postSlug }: GiscusCommentsProps) {
    return (
        <div className="mt-12 pt-12 border-t border-slate-800">
            <h2 className="text-2xl font-bold font-mono mb-6 text-terminal-green">
                💬 Comments
            </h2>
            <Giscus
                repo={process.env.NEXT_PUBLIC_GISCUS_REPO || 'username/repo'}
                repoId={process.env.NEXT_PUBLIC_GISCUS_REPO_ID || ''}
                category="Announcements"
                categoryId={process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID || ''}
                mapping="pathname"
                term={postSlug}
                reactionsEnabled="1"
                emitMetadata="0"
                inputPosition="top"
                theme="dark"
                lang="en"
                loading="lazy"
            />
        </div>
    )
}
