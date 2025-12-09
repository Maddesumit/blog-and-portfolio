'use client'

import { useEffect, useState } from 'react'

const lines = [
    '> Initializing ETL pipeline...',
    '> Connecting to data sources...',
    '> Loading profile: Sumit Madde',
    '> Role: Aspiring Data Engineer',
    '> Specialization: Data Infrastructure & Analytics',
]

export function HeroTerminal() {
    const [displayedLines, setDisplayedLines] = useState<string[]>([])
    const [currentLineIndex, setCurrentLineIndex] = useState(0)
    const [currentText, setCurrentText] = useState('')
    const [charIndex, setCharIndex] = useState(0)

    useEffect(() => {
        if (currentLineIndex >= lines.length) return

        const currentLine = lines[currentLineIndex]

        if (charIndex < currentLine.length) {
            const timeout = setTimeout(() => {
                setCurrentText((prev) => prev + currentLine[charIndex])
                setCharIndex((prev) => prev + 1)
            }, 50)
            return () => clearTimeout(timeout)
        } else {
            const timeout = setTimeout(() => {
                setDisplayedLines((prev) => [...prev, currentText])
                setCurrentText('')
                setCharIndex(0)
                setCurrentLineIndex((prev) => prev + 1)
            }, 500)
            return () => clearTimeout(timeout)
        }
    }, [charIndex, currentLineIndex, currentText])

    return (
        <div className="relative">
            <div className="bg-slate-900/90 border border-slate-700 rounded-lg p-6 font-mono text-sm backdrop-blur-sm shadow-2xl">
                {/* Terminal header */}
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-700">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <span className="text-slate-400 text-xs ml-2">data-pipeline.sh</span>
                </div>

                {/* Terminal content */}
                <div className="space-y-2">
                    {displayedLines.map((line, i) => (
                        <div key={i} className="text-terminal-green">
                            {line}
                        </div>
                    ))}
                    {currentText && (
                        <div className="text-terminal-green">
                            {currentText}
                            <span className="inline-block w-2 h-4 bg-terminal-green ml-1 animate-pulse" />
                        </div>
                    )}
                </div>
            </div>

            {/* Glow effect */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-terminal-green/20 to-etl-blue/20 blur-3xl" />
        </div>
    )
}
