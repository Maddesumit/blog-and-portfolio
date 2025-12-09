'use client'

import { useEffect, useState } from 'react'

interface TOCItem {
    id: string
    text: string
    level: number
}

interface TableOfContentsProps {
    content: string
}

export function TableOfContents({ content }: TableOfContentsProps) {
    const [headings, setHeadings] = useState<TOCItem[]>([])
    const [activeId, setActiveId] = useState<string>('')

    useEffect(() => {
        // Extract headings from markdown
        const headingRegex = /^(#{1,3})\s+(.+)$/gm
        const matches = Array.from(content.matchAll(headingRegex))

        const tocItems: TOCItem[] = matches.map((match) => {
            const level = match[1].length
            const text = match[2]
            const id = text
                .toLowerCase()
                .replace(/[^\w\s-]/g, '')
                .replace(/\s+/g, '-')

            return { id, text, level }
        })

        setHeadings(tocItems)
    }, [content])

    useEffect(() => {
        // Intersection observer for active heading
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id)
                    }
                })
            },
            { rootMargin: '-100px 0px -80% 0px' }
        )

        headings.forEach(({ id }) => {
            const element = document.getElementById(id)
            if (element) observer.observe(element)
        })

        return () => observer.disconnect()
    }, [headings])

    if (headings.length === 0) return null

    return (
        <div className="sticky top-24">
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 backdrop-blur-sm">
                <h3 className="font-mono font-semibold text-sm mb-3 text-terminal-green">
                    Table of Contents
                </h3>
                <nav>
                    <ul className="space-y-2 text-sm">
                        {headings.map(({ id, text, level }) => (
                            <li
                                key={id}
                                style={{ paddingLeft: `${(level - 1) * 12}px` }}
                            >
                                <a
                                    href={`#${id}`}
                                    className={`block py-1 transition-colors font-mono ${activeId === id
                                            ? 'text-terminal-green font-semibold'
                                            : 'text-slate-400 hover:text-slate-300'
                                        }`}
                                >
                                    {text}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </div>
    )
}
