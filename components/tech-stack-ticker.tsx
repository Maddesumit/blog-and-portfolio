'use client'

import { useEffect, useRef } from 'react'
import {
    Database,
    Code2,
    Workflow,
    Zap,
    Cloud,
    BarChart3,
    GitBranch,
    Server
} from 'lucide-react'

const techStack = [
    { name: 'Python', Icon: Code2 },
    { name: 'SQL', Icon: Database },
    { name: 'Apache Airflow', Icon: Workflow },
    { name: 'Apache Spark', Icon: Zap },
    { name: 'AWS', Icon: Cloud },
    { name: 'dbt', Icon: GitBranch },
    { name: 'Snowflake', Icon: Server },
    { name: 'Analytics', Icon: BarChart3 },
]

export function TechStackTicker() {
    const scrollRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const scrollContainer = scrollRef.current
        if (!scrollContainer) return

        let animationId: number
        let scrollPosition = 0

        const animate = () => {
            scrollPosition += 0.5
            if (scrollPosition >= scrollContainer.scrollWidth / 2) {
                scrollPosition = 0
            }
            scrollContainer.scrollLeft = scrollPosition
            animationId = requestAnimationFrame(animate)
        }

        animationId = requestAnimationFrame(animate)

        return () => cancelAnimationFrame(animationId)
    }, [])

    return (
        <div className="relative overflow-hidden py-8 border-y border-slate-800">
            {/* Gradient overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

            <div
                ref={scrollRef}
                className="flex gap-12 overflow-x-hidden"
                style={{ scrollBehavior: 'auto' }}
            >
                {/* Duplicate the items for seamless loop */}
                {[...techStack, ...techStack].map((tech, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center gap-3 min-w-[120px] group cursor-default"
                    >
                        <div className="relative">
                            <div className="w-16 h-16 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-center group-hover:border-terminal-green transition-colors">
                                <tech.Icon className="w-8 h-8 text-slate-400 group-hover:text-terminal-green transition-colors" />
                            </div>
                            {/* Glow on hover */}
                            <div className="absolute inset-0 rounded-lg bg-terminal-green/0 group-hover:bg-terminal-green/10 blur-xl transition-all" />
                        </div>
                        <span className="text-sm text-slate-400 font-mono group-hover:text-terminal-green transition-colors">
                            {tech.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}
